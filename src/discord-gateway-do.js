// Vendored from discord-gateway-cloudflare-do@0.1.2 (MIT).
// Source: https://github.com/dcartertwo/discord-gateway-cloudflare-do
// Patches:
// - connect() renamed to start() to avoid the DurableObjectStub.connect collision.
// - reconnect alarm delays rounded to integers.
// - connectInternal errors logged with a stack.
// src/durable-object.ts
import { DurableObject } from "cloudflare:workers";

// src/types.ts
var GatewayOpcode = {
  /** Server → Client: Dispatched event */
  Dispatch: 0,
  /** Bidirectional: Heartbeat */
  Heartbeat: 1,
  /** Client → Server: Identify */
  Identify: 2,
  /** Client → Server: Resume */
  Resume: 6,
  /** Server → Client: Reconnect requested */
  Reconnect: 7,
  /** Server → Client: Invalid session */
  InvalidSession: 9,
  /** Server → Client: Hello (heartbeat interval) */
  Hello: 10,
  /** Server → Client: Heartbeat acknowledged */
  HeartbeatAck: 11
};
var FORWARDED_EVENT_TYPES = [
  "MESSAGE_CREATE",
  "MESSAGE_REACTION_ADD",
  "MESSAGE_REACTION_REMOVE"
];

// src/durable-object.ts
var STATE_KEY = "gateway_state";
var CREDENTIALS_KEY = "credentials";
var GATEWAY_VERSION = 10;
var GATEWAY_BOT_URL = "https://discord.com/api/v10/gateway/bot";
var MAX_BACKOFF_MS = 3e5;
var RECONNECT_RATE_LIMIT = 5;
var RECONNECT_RATE_WINDOW_MS = 6e4;
var ALARM_FALLBACK_DELAY_MS = 3e4;
var WEBHOOK_MAX_ATTEMPTS = 2;
var WEBHOOK_RETRY_DELAY_MS = 1e3;
var INTERNAL_RECONNECT_CLOSE_CODE = 3001;
var NON_RECONNECTABLE_CLOSE_CODES = /* @__PURE__ */ new Set([4004, 4010, 4011, 4012, 4013, 4014]);
var NON_RESUMABLE_CLOSE_CODES = /* @__PURE__ */ new Set([4003, 4007, 4009]);
var GATEWAY_INTENTS = 1 << 0 | 1 << 9 | 1 << 10 | 1 << 12 | 1 << 13 | 1 << 15;
var DiscordGatewayDO = class extends DurableObject {
  /** In-memory WebSocket reference (lost on DO eviction, recovered via alarm) */
  upstream = null;
  /** True when a close was intentionally initiated by disconnect() */
  suppressReconnect = false;
  /** True when we already scheduled reconnect before a close event arrives */
  reconnectPlanned = false;
  /** In-memory fast flag for terminal (non-reconnectable) gateway state */
  reconnectDisabled = false;
  /** Sliding-window timestamps for reconnect rate limiting (in-memory only) */
  reconnectTimestamps = [];
  /** Cached credentials (avoids storage reads on every message) */
  cachedCredentials = null;
  /**
   * Sequential message processing queue. Prevents concurrent
   * handleGatewayMessage calls from racing on state updates
   * (especially sequence number writes during resume replays).
   */
  messageQueue = Promise.resolve();
  constructor(ctx, env) {
    super(ctx, env);
  }
  // -- Public RPC methods --------------------------------------------------
  /**
   * Connect to the Discord Gateway.
   * Stores credentials and initiates the WebSocket connection.
   *
   * The connection is established asynchronously — this method returns
   * once the WebSocket is opened, but the Discord READY handshake
   * may still be in progress. Poll `status()` to confirm the
   * connection is fully established.
   *
   * @returns `{ status: "connecting" }` on success, `{ error: string }` on failure.
   */
  async start(credentials) {
    if (!credentials.botToken || !credentials.webhookUrl) {
      return { error: "botToken and webhookUrl are required" };
    }
    try {
      const parsed = new URL(credentials.webhookUrl);
      if (parsed.protocol !== "https:") {
        return { error: "webhookUrl must use HTTPS" };
      }
      if (parsed.username || parsed.password) {
        return { error: "webhookUrl must not contain credentials" };
      }
      if (isPrivateHostname(parsed.hostname)) {
        return { error: "webhookUrl host must be publicly routable" };
      }
    } catch {
      return { error: "webhookUrl must be a valid URL" };
    }
    const stored = {
      botToken: credentials.botToken,
      webhookUrl: credentials.webhookUrl,
      webhookSecret: credentials.webhookSecret
    };
    await this.ctx.storage.put(CREDENTIALS_KEY, stored);
    this.cachedCredentials = stored;
    const existingState = await this.loadState() ?? emptyState();
    existingState.reconnectDisabled = false;
    await this.saveState(existingState);
    this.reconnectDisabled = false;
    let result;
    try {
      result = await this.connectInternal();
    } catch (error) {
      console.error("discord-gateway: connectInternal threw", String(error), error?.stack);
      return { error: String(error), stack: error?.stack ?? null };
    }
    if (!result.ok && !result.retryScheduled) {
      return { error: result.error };
    }
    return { status: "connecting" };
  }
  /**
   * Disconnect from the Discord Gateway.
   * Closes the WebSocket and clears all state.
   */
  async disconnect() {
    await this.disconnectInternal();
    await this.ctx.storage.delete(CREDENTIALS_KEY);
    this.cachedCredentials = null;
    return { status: "disconnected" };
  }
  /**
   * Get the current Gateway connection status.
   */
  async status() {
    const state = await this.loadState();
    return {
      status: this.upstream ? "connected" : state?.wsUrl ? "connecting" : "disconnected",
      sessionId: state?.sessionId ?? null,
      connectedAt: state?.connectedAt ?? null,
      sequence: state?.sequence ?? null,
      reconnectAttempts: state?.reconnectAttempts ?? 0
    };
  }
  // -- DO alarm handler ----------------------------------------------------
  /**
   * Multi-purpose alarm handler:
   * - Sends heartbeats at the configured interval
   * - Detects missed heartbeat acks and reconnects
   * - Handles reconnect backoff delays
   * - Recovers from DO eviction (lost WebSocket reference)
   * - Handles invalid session re-identify delays
   * - Handles delayed reconnects (from op 7 Reconnect)
   *
   * Wrapped in try/catch to prevent permanent alarm loss after 6 retries.
   * Per Cloudflare docs, alarm() is retried up to 6 times on uncaught
   * exceptions. After that, the alarm is permanently lost. We catch all
   * errors and reschedule a fallback alarm to ensure recovery.
   */
  async alarm() {
    try {
      await this.alarmInternal();
    } catch (error) {
      console.error("discord-gateway: alarm handler failed", {
        error: String(error)
      });
      await this.ctx.storage.setAlarm(Date.now() + ALARM_FALLBACK_DELAY_MS);
    }
  }
  async alarmInternal() {
    if (this.reconnectDisabled) return;
    const state = await this.loadState();
    if (!state) {
      const creds = await this.loadCredentials();
      if (!creds) return;
      await this.connectInternal();
      return;
    }
    if (state.reconnectDisabled) {
      this.reconnectDisabled = true;
      await this.ctx.storage.deleteAlarm();
      return;
    }
    if (state.identifyCooldownUntil && Date.now() < state.identifyCooldownUntil) {
      await this.ctx.storage.setAlarm(state.identifyCooldownUntil);
      return;
    }
    if (!state.wsUrl) {
      await this.connectInternal();
      return;
    }
    if (!this.upstream) {
      console.warn(
        "discord-gateway: WebSocket reference lost (DO eviction); reconnecting"
      );
      state.wsUrl = null;
      state.heartbeatIntervalMs = null;
      await this.saveState(state);
      await this.connectInternal();
      return;
    }
    if (!state.heartbeatIntervalMs) {
      await this.identifyOrResume(state);
      return;
    }
    const now = Date.now();
    const lastAck = state.lastHeartbeatAck ?? 0;
    if (now - lastAck > state.heartbeatIntervalMs * 2) {
      console.warn("discord-gateway: heartbeat missed; reconnecting");
      await this.reconnectWithBackoff();
      return;
    }
    this.sendHeartbeat(state);
    await this.scheduleHeartbeat(state);
  }
  // -- Connection management -----------------------------------------------
  async connectInternal() {
    const state = await this.loadState() ?? emptyState();
    if (this.upstream) return { ok: true };
    if (state.reconnectDisabled) {
      return {
        ok: false,
        error: "reconnect disabled after terminal close code",
        retryScheduled: false
      };
    }
    const creds = await this.loadCredentials();
    if (!creds) {
      const error = "no credentials stored; cannot connect";
      console.error(`discord-gateway: ${error}`);
      return { ok: false, error, retryScheduled: false };
    }
    const resumable = canResume(state);
    let gatewayUrl = resumable ? state.resumeGatewayUrl ?? state.wsUrl : state.wsUrl;
    if (!gatewayUrl) {
      const info = await this.getGatewayInfo(creds.botToken);
      if (!info.ok) {
        console.error("discord-gateway: failed to resolve gateway URL", {
          error: info.error,
          retryable: info.retryable,
          status: info.status
        });
        if (info.retryable) {
          await this.reconnectWithBackoff({
            strategy: state.reconnectStrategy,
            reason: info.error
          });
          return { ok: false, error: info.error, retryScheduled: true };
        }
        return { ok: false, error: info.error, retryScheduled: false };
      }
      gatewayUrl = info.url;
      if (info.sessionStartLimit) {
        state.sessionStartRemaining = info.sessionStartLimit.remaining;
        state.sessionStartResetAfterMs = info.sessionStartLimit.reset_after;
        state.sessionStartTotal = info.sessionStartLimit.total;
        state.sessionStartMaxConcurrency = info.sessionStartLimit.max_concurrency;
      }
    }
    const needsIdentify = !canResume(state);
    if (needsIdentify) {
      const now = Date.now();
      if (state.identifyCooldownUntil && now < state.identifyCooldownUntil) {
        await this.ctx.storage.setAlarm(state.identifyCooldownUntil);
        return {
          ok: false,
          error: "identify cooldown active",
          retryScheduled: true
        };
      }
      if (state.sessionStartRemaining !== null && state.sessionStartRemaining <= 0 && state.sessionStartResetAfterMs && state.sessionStartResetAfterMs > 0) {
        state.identifyCooldownUntil = now + state.sessionStartResetAfterMs;
        state.wsUrl = null;
        await this.saveState(state);
        await this.ctx.storage.setAlarm(state.identifyCooldownUntil);
        return {
          ok: false,
          error: "session start limit exhausted; waiting for reset",
          retryScheduled: true
        };
      }
    }
    state.wsUrl = gatewayUrl;
    state.heartbeatIntervalMs = null;
    state.lastHeartbeatAck = Date.now();
    state.connectedAt = (/* @__PURE__ */ new Date()).toISOString();
    state.reconnectDisabled = false;
    await this.saveState(state);
    const openResult = await this.openWebSocket(gatewayUrl);
    if (!openResult.ok) {
      if (openResult.retryable) {
        await this.reconnectWithBackoff({
          strategy: state.reconnectStrategy,
          reason: openResult.error
        });
      } else {
        state.wsUrl = null;
        await this.saveState(state);
      }
      return {
        ok: false,
        error: openResult.error,
        retryScheduled: openResult.retryable
      };
    }
    return { ok: true };
  }
  async disconnectInternal() {
    if (this.upstream) {
      this.suppressReconnect = true;
      try {
        this.upstream.close(1e3, "client disconnect");
      } catch {
      }
      this.upstream = null;
    }
    await this.ctx.storage.delete(STATE_KEY);
    this.reconnectDisabled = false;
    await this.ctx.storage.deleteAlarm();
  }
  async reconnectWithBackoff(options) {
    const state = await this.loadState() ?? emptyState();
    const attempts = state.reconnectAttempts + 1;
    const delay = Math.min(1e3 * Math.pow(2, attempts), MAX_BACKOFF_MS) + Math.random() * 1e3;
    state.reconnectAttempts = attempts;
    state.wsUrl = null;
    state.heartbeatIntervalMs = null;
    state.reconnectStrategy = options?.strategy ?? state.reconnectStrategy;
    state.reconnectDisabled = false;
    if (options?.clearSession) {
      state.sessionId = null;
      state.sequence = null;
    }
    await this.saveState(state);
    if (this.upstream) {
      this.reconnectPlanned = true;
      try {
        this.upstream.close(INTERNAL_RECONNECT_CLOSE_CODE, "reconnecting");
      } catch {
      }
      this.upstream = null;
    }
    console.warn("discord-gateway: scheduling reconnect", {
      attempts,
      delayMs: Math.round(delay),
      strategy: state.reconnectStrategy,
      reason: options?.reason
    });
    await this.ctx.storage.setAlarm(Date.now() + Math.round(delay));
  }
  /**
   * Schedule a delayed reconnect via alarm instead of blocking with setTimeout.
   * Used for op 7 (Reconnect) where Discord requires a minimum delay.
   */
  async reconnectWithMinDelay(options) {
    const state = await this.loadState() ?? emptyState();
    state.wsUrl = null;
    state.heartbeatIntervalMs = null;
    state.reconnectStrategy = options?.strategy ?? state.reconnectStrategy;
    state.reconnectDisabled = false;
    if (options?.clearSession) {
      state.sessionId = null;
      state.sequence = null;
    }
    await this.saveState(state);
    if (this.upstream) {
      this.reconnectPlanned = true;
      try {
        this.upstream.close(INTERNAL_RECONNECT_CLOSE_CODE, "reconnecting");
      } catch {
      }
      this.upstream = null;
    }
    await this.ctx.storage.setAlarm(Date.now() + 1e3);
  }
  /**
   * Sliding-window rate limiter: max RECONNECT_RATE_LIMIT reconnects
   * per RECONNECT_RATE_WINDOW_MS. Prevents runaway reconnect loops.
   *
   * Note: This counter is in-memory only — it resets on DO eviction.
   * The persistent `reconnectAttempts` backoff provides the primary
   * protection across evictions.
   */
  isReconnectRateLimited() {
    const now = Date.now();
    this.reconnectTimestamps = this.reconnectTimestamps.filter(
      (t) => now - t < RECONNECT_RATE_WINDOW_MS
    );
    return this.reconnectTimestamps.length >= RECONNECT_RATE_LIMIT;
  }
  // -- WebSocket management ------------------------------------------------
  async openWebSocket(url) {
    const wsUrl = toHttpUrl(url) + `?v=${GATEWAY_VERSION}&encoding=json`;
    let response;
    try {
      response = await fetch(wsUrl, {
        headers: { Upgrade: "websocket" }
      });
    } catch (error) {
      return {
        ok: false,
        error: `websocket upgrade request failed: ${String(error)}`,
        retryable: true
      };
    }
    if (!response.webSocket) {
      const retryable = response.status === 429 || response.status >= 500 || response.status === 0;
      return {
        ok: false,
        error: `failed to connect (${response.status})`,
        retryable
      };
    }
    const ws = response.webSocket;
    ws.accept();
    this.upstream = ws;
    this.suppressReconnect = false;
    this.reconnectPlanned = false;
    ws.addEventListener("message", (evt) => {
      if (this.upstream !== ws) return;
      this.messageQueue = this.messageQueue.then(() => this.handleGatewayMessage(String(evt.data))).catch(
        (err) => console.error("discord-gateway: message handler error", {
          error: String(err)
        })
      );
    });
    ws.addEventListener("close", (evt) => {
      if (this.upstream !== ws) return;
      console.warn("discord-gateway: WebSocket closed", {
        code: evt.code,
        reason: evt.reason
      });
      this.upstream = null;
      if (this.suppressReconnect) {
        this.suppressReconnect = false;
        return;
      }
      if (this.reconnectPlanned) {
        this.reconnectPlanned = false;
        return;
      }
      const policy = classifyCloseCode(evt.code);
      if (!policy.shouldReconnect) {
        this.reconnectDisabled = true;
        this.messageQueue = this.messageQueue.then(() => this.stopReconnecting(evt.code, evt.reason)).catch(
          (error) => console.error("discord-gateway: stopReconnecting failed", {
            error: String(error),
            code: evt.code
          })
        );
        return;
      }
      void this.reconnectWithBackoff({
        strategy: policy.canResume ? "resume-or-identify" : "identify-only",
        clearSession: !policy.canResume,
        reason: `close ${evt.code}: ${evt.reason}`
      });
    });
    ws.addEventListener("error", (evt) => {
      if (this.upstream !== ws) return;
      console.error("discord-gateway: WebSocket error", evt);
      this.upstream = null;
      if (this.suppressReconnect) {
        this.suppressReconnect = false;
        return;
      }
      if (this.reconnectPlanned) return;
      void this.reconnectWithBackoff({
        strategy: "resume-or-identify",
        reason: "websocket error event"
      });
    });
    return { ok: true };
  }
  // -- Gateway message handling --------------------------------------------
  async handleGatewayMessage(raw) {
    let payload;
    try {
      payload = JSON.parse(raw);
    } catch {
      return;
    }
    const state = await this.loadState() ?? emptyState();
    if (payload.s != null) {
      state.sequence = payload.s;
      await this.saveState(state);
    }
    switch (payload.op) {
      case GatewayOpcode.Hello:
        await this.handleHello(payload, state);
        break;
      case GatewayOpcode.Dispatch:
        await this.handleDispatch(payload, state);
        break;
      case GatewayOpcode.Heartbeat:
        this.sendHeartbeat(state);
        break;
      case GatewayOpcode.HeartbeatAck:
        await this.handleHeartbeatAck(state);
        break;
      case GatewayOpcode.Reconnect:
        await this.handleReconnect();
        break;
      case GatewayOpcode.InvalidSession:
        await this.handleInvalidSession(
          payload,
          state
        );
        break;
    }
  }
  async handleHello(payload, state) {
    state.heartbeatIntervalMs = payload.d.heartbeat_interval;
    state.lastHeartbeatAck = Date.now();
    await this.saveState(state);
    await this.identifyOrResume(state);
    const firstDelay = Math.floor(payload.d.heartbeat_interval * Math.random());
    await this.ctx.storage.setAlarm(Date.now() + firstDelay);
  }
  async handleDispatch(payload, state) {
    if (payload.t === "READY") {
      const ready = payload;
      state.sessionId = ready.d.session_id;
      state.resumeGatewayUrl = ready.d.resume_gateway_url ?? state.resumeGatewayUrl;
      state.reconnectAttempts = 0;
      state.reconnectStrategy = "resume-or-identify";
      state.identifyCooldownUntil = null;
      state.reconnectDisabled = false;
      await this.saveState(state);
      console.log("discord-gateway: READY", {
        sessionId: state.sessionId,
        user: ready.d.user?.username
      });
      return;
    }
    if (payload.t === "RESUMED") {
      state.reconnectAttempts = 0;
      state.reconnectStrategy = "resume-or-identify";
      state.reconnectDisabled = false;
      await this.saveState(state);
      console.log("discord-gateway: RESUMED");
      return;
    }
    if (isForwardedEventType(payload.t)) {
      await this.forwardEvent(payload.t, payload.d);
    }
  }
  async handleHeartbeatAck(state) {
    state.lastHeartbeatAck = Date.now();
    await this.saveState(state);
  }
  async handleReconnect() {
    console.warn("discord-gateway: server requested reconnect");
    if (this.isReconnectRateLimited()) {
      console.warn(
        "discord-gateway: reconnect rate limited \u2014 falling back to backoff"
      );
      await this.reconnectWithBackoff({ strategy: "resume-or-identify" });
      return;
    }
    this.reconnectTimestamps.push(Date.now());
    await this.reconnectWithMinDelay({ strategy: "resume-or-identify" });
  }
  async handleInvalidSession(payload, state) {
    console.warn("discord-gateway: invalid session", {
      resumable: payload.d
    });
    state.reconnectStrategy = payload.d ? "resume-or-identify" : "identify-only";
    if (!payload.d) {
      state.sessionId = null;
      state.sequence = null;
    }
    state.wsUrl = null;
    state.heartbeatIntervalMs = null;
    await this.saveState(state);
    if (this.upstream) {
      this.reconnectPlanned = true;
      try {
        this.upstream.close(INTERNAL_RECONNECT_CLOSE_CODE, "invalid session");
      } catch {
      }
      this.upstream = null;
    }
    const delay = 1e3 + Math.random() * 4e3;
    await this.ctx.storage.setAlarm(Date.now() + Math.round(delay));
  }
  // -- Identify / Resume ---------------------------------------------------
  async identifyOrResume(state) {
    const ws = this.upstream;
    if (!ws) return;
    const creds = await this.loadCredentials();
    if (!creds?.botToken) {
      console.error("discord-gateway: no bot token for identify/resume");
      return;
    }
    if (canResume(state)) {
      ws.send(
        JSON.stringify({
          op: GatewayOpcode.Resume,
          d: {
            token: creds.botToken,
            session_id: state.sessionId,
            seq: state.sequence
          }
        })
      );
      return;
    }
    const now = Date.now();
    if (state.identifyCooldownUntil && now < state.identifyCooldownUntil) {
      state.wsUrl = null;
      await this.saveState(state);
      if (this.upstream === ws) {
        this.reconnectPlanned = true;
        try {
          ws.close(INTERNAL_RECONNECT_CLOSE_CODE, "identify cooldown");
        } catch {
        }
        this.upstream = null;
      }
      await this.ctx.storage.setAlarm(state.identifyCooldownUntil);
      return;
    }
    if (state.sessionStartRemaining !== null && state.sessionStartRemaining <= 0 && state.sessionStartResetAfterMs && state.sessionStartResetAfterMs > 0) {
      state.identifyCooldownUntil = now + state.sessionStartResetAfterMs;
      state.wsUrl = null;
      await this.saveState(state);
      if (this.upstream === ws) {
        this.reconnectPlanned = true;
        try {
          ws.close(INTERNAL_RECONNECT_CLOSE_CODE, "session start limit exhausted");
        } catch {
        }
        this.upstream = null;
      }
      await this.ctx.storage.setAlarm(state.identifyCooldownUntil);
      return;
    }
    ws.send(
      JSON.stringify({
        op: GatewayOpcode.Identify,
        d: {
          token: creds.botToken,
          intents: GATEWAY_INTENTS,
          properties: {
            os: "cloudflare",
            browser: "discord-gateway-cloudflare-do",
            device: "discord-gateway-cloudflare-do"
          }
        }
      })
    );
    if (state.sessionStartRemaining !== null && state.sessionStartRemaining > 0) {
      state.sessionStartRemaining -= 1;
    }
    state.identifyCooldownUntil = null;
    state.reconnectStrategy = "resume-or-identify";
    await this.saveState(state);
  }
  // -- Heartbeat -----------------------------------------------------------
  sendHeartbeat(state) {
    const ws = this.upstream;
    if (!ws) return;
    ws.send(
      JSON.stringify({ op: GatewayOpcode.Heartbeat, d: state.sequence })
    );
  }
  async scheduleHeartbeat(state) {
    if (!state.heartbeatIntervalMs) return;
    await this.ctx.storage.setAlarm(Date.now() + state.heartbeatIntervalMs);
  }
  // -- Event forwarding (Chat SDK protocol) --------------------------------
  /**
   * Forward a Gateway event to the webhook endpoint.
   *
   * Uses the same protocol as `startGatewayListener()`:
   * - POST to the webhook URL
    * - `x-discord-gateway-token` header (webhookSecret or botToken fallback)
   * - Body: `{ type: "GATEWAY_<EVENT>", timestamp, data }`
   *
   * Retries once on failure with a short delay.
   */
  async forwardEvent(eventType, data) {
    const creds = await this.loadCredentials();
    if (!creds) return;
    const event = {
      type: `GATEWAY_${eventType}`,
      timestamp: Date.now(),
      data
    };
    for (let attempt = 0; attempt < WEBHOOK_MAX_ATTEMPTS; attempt++) {
      try {
        const response = await fetch(creds.webhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-discord-gateway-token": creds.webhookSecret ?? creds.botToken
          },
          body: JSON.stringify(event)
        });
        if (response.ok) return;
        const errorText = await response.text();
        console.error("discord-gateway: webhook forward failed", {
          type: event.type,
          status: response.status,
          error: errorText,
          attempt: attempt + 1
        });
        if (response.status >= 400 && response.status < 500) return;
      } catch (error) {
        console.error("discord-gateway: webhook forward error", {
          type: event.type,
          error: String(error),
          attempt: attempt + 1
        });
      }
      if (attempt < WEBHOOK_MAX_ATTEMPTS - 1) {
        await scheduler.wait(WEBHOOK_RETRY_DELAY_MS);
      }
    }
  }
  // -- Gateway URL resolution ----------------------------------------------
  async getGatewayInfo(botToken) {
    try {
      const response = await fetch(GATEWAY_BOT_URL, {
        headers: { Authorization: `Bot ${botToken}` }
      });
      if (!response.ok) {
        return {
          ok: false,
          error: `GET /gateway/bot failed (${response.status})`,
          retryable: response.status === 429 || response.status >= 500 || response.status === 408,
          status: response.status
        };
      }
      const data = await response.json();
      if (!data.url) {
        return {
          ok: false,
          error: "GET /gateway/bot returned no URL",
          retryable: true
        };
      }
      return {
        ok: true,
        url: data.url,
        sessionStartLimit: data.session_start_limit
      };
    } catch (error) {
      return {
        ok: false,
        error: `failed to get gateway URL: ${String(error)}`,
        retryable: true
      };
    }
  }
  async stopReconnecting(code, reason) {
    const state = await this.loadState() ?? emptyState();
    const policy = classifyCloseCode(code);
    this.reconnectDisabled = true;
    state.wsUrl = null;
    state.heartbeatIntervalMs = null;
    state.reconnectDisabled = true;
    if (!policy.canResume) {
      state.sessionId = null;
      state.sequence = null;
      state.reconnectStrategy = "identify-only";
    }
    await this.saveState(state);
    await this.ctx.storage.deleteAlarm();
    console.error("discord-gateway: stopped reconnecting due to close code", {
      code,
      reason
    });
  }
  // -- Storage helpers -----------------------------------------------------
  async loadCredentials() {
    if (this.cachedCredentials) return this.cachedCredentials;
    const creds = await this.ctx.storage.get(CREDENTIALS_KEY);
    this.cachedCredentials = creds ?? null;
    return this.cachedCredentials;
  }
  async loadState() {
    const state = await this.ctx.storage.get(STATE_KEY);
    if (!state) return null;
    return normalizeState(state);
  }
  async saveState(state) {
    await this.ctx.storage.put(STATE_KEY, state);
  }
};
function emptyState() {
  return {
    wsUrl: null,
    resumeGatewayUrl: null,
    sessionId: null,
    sequence: null,
    heartbeatIntervalMs: null,
    lastHeartbeatAck: null,
    connectedAt: null,
    reconnectAttempts: 0,
    reconnectStrategy: "resume-or-identify",
    identifyCooldownUntil: null,
    sessionStartRemaining: null,
    sessionStartResetAfterMs: null,
    sessionStartTotal: null,
    sessionStartMaxConcurrency: null,
    reconnectDisabled: false
  };
}
function normalizeState(state) {
  return {
    ...emptyState(),
    ...state,
    reconnectAttempts: state.reconnectAttempts ?? 0,
    reconnectStrategy: state.reconnectStrategy ?? "resume-or-identify",
    reconnectDisabled: state.reconnectDisabled ?? false
  };
}
function canResume(state) {
  return state.reconnectStrategy !== "identify-only" && !!state.sessionId && state.sequence !== null;
}
function classifyCloseCode(code) {
  const shouldReconnect = !NON_RECONNECTABLE_CLOSE_CODES.has(code);
  const canResume2 = shouldReconnect && !NON_RESUMABLE_CLOSE_CODES.has(code);
  return { shouldReconnect, canResume: canResume2 };
}
function isPrivateHostname(hostname) {
  const lower = hostname.toLowerCase();
  if (lower === "localhost" || lower.endsWith(".localhost") || lower.endsWith(".local")) {
    return true;
  }
  if (isPrivateIpv4(lower) || isPrivateIpv6(lower)) {
    return true;
  }
  return false;
}
function isPrivateIpv4(host) {
  const parts = host.split(".");
  if (parts.length !== 4) return false;
  const nums = parts.map((part) => Number(part));
  if (nums.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return false;
  const [a, b] = nums;
  return a === 10 || a === 127 || a === 0 || a === 169 && b === 254 || a === 172 && b >= 16 && b <= 31 || a === 192 && b === 168;
}
function isPrivateIpv6(host) {
  if (host.includes(".")) {
    const ipv4 = host.slice(host.lastIndexOf(":") + 1);
    if (isPrivateIpv4(ipv4)) return true;
  }
  const lower = host.toLowerCase();
  if (lower === "::1" || lower === "::") return true;
  return /^f[c-d]/i.test(lower) || /^fe[89ab]/i.test(lower);
}
function isForwardedEventType(t) {
  return FORWARDED_EVENT_TYPES.includes(t);
}
function toHttpUrl(url) {
  if (url.startsWith("wss://")) return "https://" + url.slice(6);
  if (url.startsWith("ws://")) return "http://" + url.slice(5);
  return url;
}

// src/index.ts
function getGatewayStub(options) {
  const name = options.name ?? "default";
  const id = options.namespace.idFromName(name);
  return options.locationHint ? options.namespace.get(id, { locationHint: options.locationHint }) : options.namespace.get(id);
}
export {
  DiscordGatewayDO,
  getGatewayStub
};
//# sourceMappingURL=index.js.map