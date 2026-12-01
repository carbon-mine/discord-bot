# carbonmine knowledge base

This file is a generated, section-split snapshot of the carbonmine product documentation. It covers carbonmine, carbon-panel, carbon-desktop, and carbon-mod-registry. The Discord worker uses it for /ask retrieval.

Generated from the repository. Do not edit by hand; run `npm run build:knowledge`.


---

# Source: README.md

<!--
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
-->

<div align="center">
  <img src="assets/banner.svg" alt="Carbon Panel. Your Minecraft servers. Your infrastructure." width="100%" />

  <p><strong>Self-hosted Minecraft server management, built around the way you play.</strong></p>
  <p>Create and share modpacks, find and add datapacks, prepare updates, and let idle servers rest.<br />
  Run your worlds in Docker containers on infrastructure you control.</p>

  <p>
    <a href="https://github.com/athNdev/carbonpanel/actions/workflows/ci.yml"><img src="https://github.com/athNdev/carbonpanel/actions/workflows/ci.yml/badge.svg" alt="Continuous Integration" /></a>
    <a href="LICENSE.MPL-2.0"><img src="https://img.shields.io/badge/license-MPL--2.0-555555" alt="License: MPL-2.0" /></a>
    <a href="https://go.dev/"><img src="https://img.shields.io/badge/Go-1.26-555555" alt="Go 1.26" /></a>
    <a href="https://www.docker.com/"><img src="https://img.shields.io/badge/runtime-Docker-555555" alt="Docker" /></a>
  </p>

  <p>
    <a href="https://carbonpanel.dev/">Website</a> &bull;
    <a href="https://carbonpanel.dev/docs/">Documentation</a> &bull;
    <a href="docs/design-system/index.html">Design system</a> &bull;
    <a href="#quick-start">Quick start</a> &bull;
    <a href="#features">Features</a> &bull;
    <a href="https://github.com/athNdev/carbonpanel/issues">Issues</a>
  </p>
</div>


---

# Source: README.md — Modpack Studio: create, export and share

### Modpack Studio: create, export and share

Create a modpack in one place: choose your Minecraft version and loader, search
CurseForge and Modrinth for mods, and work with their dependencies. Export your
pack in formats such as `.mrpack` and packwiz to share with friends or a community,
or deploy it to a server.


---

# Source: README.md — Find datapacks and add them to your server

### Find datapacks and add them to your server

Search and browse datapacks in the panel, then install them on your server. You
can also upload your own ZIP and manage the packs in a world's datapacks directory.
Pack-format warnings help identify compatibility issues.


---

# Source: README.md — Staged updates

### Staged updates

Prepare compatible configuration and content changes in one update batch. Choose
the next restart, a scheduled time, or an idle window to apply them.

Staging leaves the live server untouched. Applying a batch to a running server
includes a restart. Review or discard staged changes before publishing them.


---

# Source: README.md — Sleep, freeze and wake on join

### Sleep, freeze and wake on join

Choose how an empty server rests:

| Mode | What it does |
| --- | --- |
| Native pause | Stops ticking on supported Minecraft versions while retaining memory. |
| Freeze | Suspends the process in memory on supported hosts. |
| Deep sleep | Stops the JVM to release its memory; a player connection triggers a wake. |

The panel and proxy continue using their own resources. Cold starts take time,
and a player may need to retry while a server becomes ready. Support and setup
depend on the server version, host and idle-mode configuration.


---

# Source: README.md — Features

## Features

| Area | Included capabilities |
| --- | --- |
| Server management | Vanilla, Paper, Purpur, Fabric, Quilt, Forge, NeoForge, Bedrock and more; per-server containers and resource limits. |
| Player routing | Hostname-aware proxy routing, Velocity forwarding, PROXY protocol and Bedrock UDP support. |
| Modpacks and content | Create and share modpacks in multiple formats; search for and add datapacks. |
| Updates and scheduling | Staged configuration/content batches, scheduled or idle apply windows, task chains and webhooks. |
| Everyday operations | Live console and RCON, file browsing/editing, archive handling and resumable transfers. |
| Backups | World-aware server backups, retention and S3-compatible offsite storage. |
| Your machines | Place servers on compatible local or remote Docker nodes and manage them through one panel. |
| Access | Local accounts, roles and server-scoped permissions, OIDC, API tokens and an audit log. |
| Integrations | Protocol Buffers, Connect RPC/gRPC, an API reference and Prometheus metrics. |

Carbon Panel is under active development. The website documentation displays its
exact application commit, labelled as a development snapshot. Check
[the documentation version](https://carbonpanel.dev/docs/versions/) against
your installation when following a guide.


---

# Source: README.md — Quick start

## Quick start

For the full walkthrough, see
[Docker Compose setup](https://carbonpanel.dev/docs/getting-started/docker-compose/).


---

# Source: README.md — 1. Download the repository and build the image

### 1. Download the repository and build the image

Requires Docker with Linux containers and Docker Compose.

```bash
git clone https://github.com/athNdev/carbonpanel.git
cd carbonpanel
docker build -f docker/Dockerfile.carbon-panel -t carbon-panel:latest .
```


---

# Source: README.md — 2. Choose your persistent storage paths

### 2. Choose your persistent storage paths

Review [docker-compose.yml](docker-compose.yml) before starting. Set the host
paths for data and backups to locations you want to keep.

There is no environment variable to keep in sync with those paths: the panel
reads the volume mapping from its own container at startup. If the data
directory is not mounted, is read-only, or the container user cannot write to
it, startup stops with a message naming the directory instead of writing worlds
into a layer that is discarded with the container.

The included Compose file uses host networking. Review the networking notes in
that file if your deployment needs bridge networking instead.


---

# Source: README.md — 3. Start the panel

### 3. Start the panel

```bash
docker compose up -d
```

Open <http://localhost:8080> and create the first administrator account.
Create a server, wait for it to become ready, and configure the address players
will use to connect. Keep world data and the panel database when updating or
recreating containers.


---

# Source: README.md — Documentation and help

## Documentation and help

| You want to... | Start here |
| --- | --- |
| Understand the panel | [Introduction](https://carbonpanel.dev/docs/introduction/) |
| Install it | [Docker Compose](https://carbonpanel.dev/docs/getting-started/docker-compose/) |
| Configure it | [Configuration](https://carbonpanel.dev/docs/configuration/) and [config.example.yaml](config.example.yaml) |
| Back up a server | [Server backups](https://carbonpanel.dev/docs/guides/backups/) |
| Configure sign-in | [OIDC guides](https://carbonpanel.dev/docs/guides/oidc/keycloak/) |
| Use the API | [API reference](https://carbonpanel.dev/docs/api/); authenticated requests are required for protected operations |
| Resolve a problem | [Troubleshooting](https://carbonpanel.dev/docs/troubleshooting/) and [FAQ](https://carbonpanel.dev/docs/faq/) |
| Check what the docs describe | [Documentation version](https://carbonpanel.dev/docs/versions/) |

Operator references in this repository include
[server operations](docs/runbook-server-operations.md),
[idle-mode setup](docs/runbook-sleep-baseline.md), and
[panel database recovery](docs/runbook-panel-db-restore.md).

For help or a bug report, include the application commit/version, relevant
configuration and redacted logs in an
[issue](https://github.com/athNdev/carbonpanel/issues). Keep tokens, private
addresses and world data out of public reports.


---

# Source: README.md — Development

## Development

The backend is Go; the console is SvelteKit with Bun. See
[CONTRIBUTING.md](CONTRIBUTING.md) for contribution and verification guidance.
Current CI uses Go 1.26 and Bun 1.4.2.

Build the frontend before compiling a binary that embeds it:

```bash
bash scripts/web-build.sh
go build -o carbon-panel ./cmd/carbon-panel
./carbon-panel
```

For live development:

```bash
bun run dev
# Or use make dev, scripts/dev.ps1, or scripts/dev.sh.
```

The development frontend runs at <http://localhost:5174> and proxies API/RPC
requests to the backend at <http://localhost:8080>.


---

# Source: README.md — Acknowledgments and credits

## Acknowledgments and credits

Carbon Panel (formerly MineServer) is built upon the open-source foundation of the original
[DiscoPanel](https://github.com/discohaus/discopanel) project created by
[nickheyer](https://github.com/nickheyer).


---

# Source: README.md — License

## License

Carbon Panel's own code is licensed under the **Mozilla Public License 2.0**
([LICENSE.MPL-2.0](LICENSE.MPL-2.0)).

Material inherited from DiscoPanel remains under the **MIT License**
([LICENSE](LICENSE)), Copyright (c) 2025 Nicholas W. Heyer.
[LICENSING.md](LICENSING.md) documents the file-by-file boundary between the two.


---

# Source: DESIGN.md

<!--
SPDX-License-Identifier: MPL-2.0
This Source Code Form is subject to the terms of the Mozilla Public
License, v. 2.0. If a copy of the MPL was not distributed with this
file, You can obtain one at https://mozilla.org/MPL/2.0/.
-->


# Carbon Panel System Architecture & Design Specification

The shared UI design contract and token source for Panel and Cloud are in
[docs/design-system](docs/design-system/README.md). Existing pages are being
migrated; this architecture overview does not imply complete adoption.

---


---

# Source: DESIGN.md — 1. Executive Summary & Design Principles

## 1. Executive Summary & Design Principles

**Carbon Panel** is a modern, enterprise-grade Minecraft server orchestration platform and intelligent TCP reverse proxy. It couples a containerized backend written in Go with an IBM Carbon Design System web interface engineered in SvelteKit 2 and Svelte 5.


---

# Source: DESIGN.md — Core Principles

### Core Principles
1. **Deterministic Isolation**: Every game server runs as an independent, sandboxed OCI/Docker container. No runtime dependencies, libraries, or JVM artifacts are shared across server environments.
2. **Zero-Friction Ingress**: Single-port TCP multiplexing (`25565`) enables hosting unlimited server domains without requiring port forwarding, manual port mapping, or multi-port firewall rules.
3. **Rigorous Design Fidelity**: The user interface strictly implements the **IBM Carbon Design System** (v11 Gray 100 theme) with 0px sharp geometry, IBM Plex typography, and 2x grid alignment.
4. **Contract-Driven APIs**: All communication between frontend, backend, and CLI utilities is defined through Protocol Buffers and Connect-RPC schemas (`proto/carbonpanel/v1`).
5. **Unified Developer Experience**: Live hotloading with Go Air and Bun/Vite HMR allows instant cross-stack development.

---


---

# Source: DESIGN.md — 2. High-Level System Architecture

## 2. High-Level System Architecture

```mermaid
flowchart TB
    subgraph ClientLayer ["Client & Player Layer"]
        MC["Minecraft Game Clients"]
        Browser["Modern Web Browsers"]
        CLI["API Clients & CLI"]
    end

    subgraph IngressLayer ["Ingress & Routing Layer"]
        Proxy["TCP Reverse Proxy (:25565)\n(Handshake Packet Inspector)"]
        WebGateway["Connect-RPC & HTTP Gateway (:8080)"]
        WSHub["WebSocket Streaming Hub (:8080/ws)"]
    end

    subgraph DaemonLayer ["Carbon Panel Core Daemon (Go 1.24+)"]
        RPC["RPC Handler Engine\n(Server, Modpack, Auth, Config)"]
        Router["Dynamic Route Registry\n(Virtual Host Mapping)"]
        Scheduler["Cron & Task Scheduler\n(Maintenance & Backups)"]
        PackwizMgr["Packwiz & Modpack Engine\n(CurseForge & Modrinth)"]
        RCONMgr["RCON & Log Ring Buffer"]
        AuthRBAC["Auth & RBAC Subsystem\n(JWT, OIDC, Permissions)"]
        DB["SQLite Storage Engine\n(Embedded Migrations)"]
    end

    subgraph ContainerLayer ["Container Infrastructure (Docker Engine)"]
        Sock["/var/run/docker.sock"]
        C1["Container: Survival (Paper)"]
        C2["Container: Modded (Fabric)"]
        C3["Container: Lobby (Velocity)"]
        Sidecars["Container: Geyser / Sidecars"]
    end

    MC -->|TCP :25565 Handshake| Proxy
    Browser -->|HTTP/REST/Connect| WebGateway
    Browser -->|Real-Time Logs| WSHub
    CLI -->|gRPC / Connect| WebGateway

    Proxy -->|Route Lookup| Router
    Proxy -->|Internal Bridge :25565..| C1
    Proxy -->|Internal Bridge :25565..| C2
    Proxy -->|Internal Bridge :25565..| C3

    WebGateway --> RPC
    WSHub --> RCONMgr

    RPC --> AuthRBAC
    RPC --> DB
    RPC --> PackwizMgr
    RPC --> Scheduler
    RPC --> Sock

    Sock --> C1
    Sock --> C2
    Sock --> C3
    Sock --> Sidecars
```

---


---

# Source: DESIGN.md — 3. Frontend Architecture: IBM Carbon Design System

## 3. Frontend Architecture: IBM Carbon Design System

The frontend application in `web/carbon-panel` is built using **SvelteKit 2**, **Svelte 5 Runes**, **Tailwind CSS v4**, and custom IBM Carbon Design System components.


---

# Source: DESIGN.md — 3.1 Architectural Foundation

### 3.1 Architectural Foundation
- **Svelte 5 Runes Mode**: Reactivity is implemented exclusively using Svelte 5 runes (`$state`, `$derived`, `$effect`, `$props`, and `{#snippet}`) eliminating legacy Svelte 3/4 stores and mutable reactive declarations (`$: ...`).
- **Tooling & Runtime**: Managed with **Bun** for fast package installation, lockfile resolution (`bun.lock`), and local execution.
- **Build Target**: Compiled via `@sveltejs/adapter-static` for zero-overhead embedding directly into the Go backend binary via `embed.FS`.


---

# Source: DESIGN.md — 3.2 IBM Carbon Design System Implementation

### 3.2 IBM Carbon Design System Implementation

```mermaid
graph TD
    Tokens["Carbon Gray 100 Tokens\n(#161616, #262626, #393939, #0f62fe)"]
    Tailwind["Tailwind CSS v4 Engine\n(@theme inline, @layer utilities)"]
    Primitives["Custom Carbon Primitives\n($lib/components/carbon/*)"]
    UI["Core UI Adapters\n($lib/components/ui/*)"]
    Views["Carbon View Surfaces\n(Dashboard, Servers, Studio, Settings)"]

    Tokens --> Tailwind
    Tailwind --> Primitives
    Tailwind --> UI
    Primitives --> Views
    UI --> Views
```

#### A. Design Tokens & Geometry
- **Zero Border Radius**: In accordance with IBM Carbon v11, every UI element enforces sharp, rectangular geometry (`--radius: 0px`, `rounded-none`). Rounded pills, soft bubbles, and floating card dropshadows are prohibited.
- **Color Palette (Carbon Gray 100 Dark Theme)**:
  - **Background (`--background`)**: `#161616`
  - **Layer 01 / Tiles (`--card`)**: `#262626`
  - **Layer 02 / Elevated Surfaces (`--popover`)**: `#393939`
  - **Layer 03 / Active Hover (`--accent`)**: `#353535`
  - **Interactive 01 / Primary Accent (`--primary`)**: `#0f62fe` (IBM Blue 60)
  - **Support Danger (`--destructive`)**: `#da1e28` (Carbon Red 60)
  - **Support Success**: `#24a148` (Carbon Green 50)
  - **Support Warning**: `#f1c21b` (Carbon Yellow 30)
- **Typography**: IBM Plex Sans for UI controls and IBM Plex Mono for code, metrics, ports, and console output.

#### B. Component Layering & CSS Cascade Strategy
To avoid CSS specificity regressions, all styling is strictly compiled inside Tailwind CSS v4's `@layer utilities` and `@theme inline`. Monolithic legacy CSS bundles (such as unlayered `g100.css`) are excluded to prevent unlayered CSS resets from overriding utility classes.

#### C. Custom Carbon Components (`$lib/components/carbon/`)
1. **`CarbonShell.svelte`**: 48px fixed top header with brand logo, cluster indicator, and 64-column collapsible navigation drawer with active blue indicator.
2. **`CarbonTile.svelte`**: Sharp `#262626` surface with `1px solid #393939` border, supporting interactive hover transitions.
3. **`CarbonButton.svelte`**: Sharp button with primary (`#0f62fe`), secondary (`#393939`), and destructive (`#da1e28`) variants.
4. **`CarbonTag.svelte`**: High-contrast, sharp status indicators (Green for Running, Gray for Stopped, Blue for Starting, Red for Error).
5. **`CarbonDataTable.svelte`**: Structured data table with `#393939` headers, `#353535` row hover states, and integrated action toolbars.
6. **`CarbonTabs.svelte`**: Flat horizontal navigation with 2px `#0f62fe` active underline indicators.
7. **`CarbonPageHeader.svelte`**: Canonical page header: 2xl light title, optional status tag, small `#8d8d8d` description, right-aligned action row, 1px bottom rule, and a responsive single-column fallback below `sm`.

#### D. Page composition rules
- Every primary route starts with one `CarbonPageHeader`; routes must not hand-roll title/description/action rows. This keeps title scale, header rule and action placement identical across the app.
- `CarbonShell` owns the page gutter (`p-4 md:p-6`). Route roots must not add another `p-6`/`p-8`; sections own their internal padding only.
- `CarbonButton` centres its icon and label with a fixed gap and never wraps the label. Icon-only buttons inherit the requested size rather than forcing a 40px square.
- A missing metric is rendered as unavailable (`—`/`IDLE`/`AWAITING SAMPLE`), never fabricated. This is a product rule as well as a visual one.

---


---

# Source: DESIGN.md — 4. Backend Service Architecture (Go)

## 4. Backend Service Architecture (Go)

The backend daemon in `cmd/carbon-panel` coordinates several loosely-coupled subsystems:

```
carbon-panel/
├── cmd/
│   ├── carbon-panel/       # Main server daemon entrypoint
│   ├── geyser/           # Bedrock translation sidecar entrypoint
│   └── status/           # CLI health probe utility
├── internal/
│   ├── alias/            # DNS and host alias resolution
│   ├── auth/             # Token issue, validation, OIDC, and password hashing
│   ├── cache/            # In-memory LRU and object caching
│   ├── command/          # Server command queue and executor
│   ├── config/           # YAML config loader and viper schema bindings
│   ├── db/               # SQLite connection pool and schema migrations
│   ├── docker/           # Docker client wrapper, container lifecycle & health
│   ├── events/           # Asynchronous in-memory pub-sub event bus
│   ├── indexers/         # CurseForge, Modrinth, and loader metadata scrapers
│   ├── metrics/          # Telemetry aggregator, TPS calculators, CPU/RAM stats
│   ├── minecraft/        # Protocol handshake decoders & server.properties parser
│   ├── module/           # Extensible sidecar module manager
│   ├── packwiz/          # Modpack compilation, loader migration & manifest sync
│   ├── proxy/            # Multi-tenant Minecraft TCP reverse proxy
│   ├── rbac/             # Role definitions and resource permission checks
│   ├── rcon/             # TCP RCON client for interactive server console
│   ├── rpc/              # Connect-RPC service implementation handlers
│   ├── scheduler/        # Automated cron task scheduler
│   ├── snapshot/         # Backup archive and restore manager
│   ├── webhook/          # Discord and HTTP alert dispatchers
│   └── ws/               # Real-time WebSocket terminal and event hub
└── pkg/                  # Shared utility libraries (logger, files, download)
```


---

# Source: DESIGN.md — 4.1 Intelligent Minecraft TCP Reverse Proxy (`internal/proxy`)

### 4.1 Intelligent Minecraft TCP Reverse Proxy (`internal/proxy`)
Minecraft clients connect over TCP using the Minecraft Protocol handshake. Standard HTTP reverse proxies (like NGINX or Traefik in HTTP mode) cannot parse Minecraft packets. 

Carbon Panel implements a high-performance raw TCP proxy:
1. **Handshake Parsing**: When a client initiates a connection on port `25565`, the proxy reads the initial variable-length `Handshake` packet (`0x00`).
2. **Server Address Extraction**: The packet contains the exact hostname string entered by the player in their Minecraft client (e.g., `survival.myserver.com`).
3. **Route Lookup**: The proxy queries `internal/proxy.Registry` to match the hostname against configured server routing rules.
4. **TCP Splice / Tunneling**: Once the target backend container port is resolved, the proxy opens an upstream TCP socket and transparently bidirectional-pipes packets with minimal latency.

```mermaid
sequenceDiagram
    autonumber
    actor Player as Minecraft Client
    participant Proxy as Carbon Panel Proxy (:25565)
    participant Router as Route Registry
    participant Container as Docker Container (Server)

    Player->>Proxy: TCP SYN & Connect
    Player->>Proxy: Minecraft Handshake Packet (0x00)
    Note over Proxy: Extracts Hostname (e.g. "skyblock.lan")
    Proxy->>Router: LookupRoute("skyblock.lan")
    Router-->>Proxy: Backend: 127.0.0.1:25571 (Server ID: abc-123)
    Proxy->>Container: TCP Connect (127.0.0.1:25571)
    Proxy->>Container: Replay Handshake Packet
    loop Bidirectional Streaming
        Player<->Proxy: Game Traffic (Raw TCP)
        Proxy<->Container: Game Traffic (Raw TCP)
    end
```


---

# Source: DESIGN.md — 4.2 Docker Container Orchestration (`internal/docker`)

### 4.2 Docker Container Orchestration (`internal/docker`)
Carbon Panel uses the official Docker Engine API (`github.com/docker/docker/client`) to orchestrate container lifecycles:
- **Base Images**: Utilizes optimized `itzg/minecraft-server` multi-architecture images.
- **Volume Binding**: Server directories are mounted into the container at `/data`, isolating world saves, configs, and plugins.
- **Resource Constraints**: Dynamically applies CPU quotas (`NanoCPUs`) and memory limits (`Memory`) defined per server.
- **JVM Optimization**: Automatically applies Aikar's optimized G1GC garbage collection flags based on allocated RAM.


---

# Source: DESIGN.md — 4.3 Modpack Studio & Packwiz Engine (`internal/packwiz`)

### 4.3 Modpack Studio & Packwiz Engine (`internal/packwiz`)
The modpack engine enables full modpack authoring and distribution:
- **Format Agnostic**: Imports CurseForge zip manifests, Modrinth `.mrpack` archives, and Packwiz `pack.toml` projects.
- **Version Matrix Engine**: Evaluates loader compatibility (Fabric, Forge, NeoForge, Quilt) against Minecraft target versions.
- **Staging & Sync**: Changes to mods and override configurations are staged into an ephemeral directory and synchronized to the server container without destructive overwrites.


---

# Source: DESIGN.md — 4.4 Multi-Node Clustering & Cluster Control Plane

### 4.4 Multi-Node Clustering & Cluster Control Plane

Carbon Panel supports a distributed, multi-node topology. The architecture distinguishes the **control plane** (users, roles, servers, tasks, node registration — the system of record) from the **data plane** (Minecraft traffic routing), and treats them very differently with respect to placement and availability:

- **Control plane — single controller with SQLite**: the system-of-record database (users, roles, servers, tasks, node registration) remains a single SQLite file on the controller node (DESIGN.md §6). The `20260307_001_multinode_default_node` migration in `internal/db/migrations.go` backfills a `node_id` column on `servers`/`modules` so control-plane records can be bound to a specific remote node.
- **Remote nodes are Docker Engine API endpoints**: `internal/docker/pool.go`'s `ClientPool` dials remote Docker daemons per `node_id`, with TLS client key/cert support, so server/module containers can be scheduled onto any registered node. Node registration and health are modeled by `node.proto` and served by `NodeService`.
- **Proxy routing sync via Valkey/Dragonfly**: `internal/proxy/valkey_sync.go` implements a Valkey/Dragonfly-backed (Redis RESP protocol) pub/sub + KV layer so the proxy route table stays consistent across nodes without round-tripping through SQLite. This means the Minecraft data plane can keep routing traffic even while control-plane writes are unavailable.

#### Known limitations and HA decision

- **Single point of failure**: the controller's SQLite file is a SPOF for the *entire cluster's control plane*. Losing it (or its disk) takes down management of every node, even though the Valkey-synced proxy layer could in principle keep routing traffic.
- **Write scaling ceiling**: SQLite's single-writer model caps concurrent control-plane writes (server CRUD, task scheduling, RBAC changes) as node/server count grows.
- **Deliberate decision (open)**: if multi-controller failover is a real near-term goal, `rqlite`/`dqlite` (Raft-replicated SQLite) are the minimal-change options, with `Litestream` continuous backup to object storage as a cheaper way to bound data loss from the existing single-writer setup; a full move to PostgreSQL is the more conventional path only if genuine multi-writer horizontal write scaling is needed. This decision is intentionally left open and should be revisited before controller HA becomes a requirement.

---


---

# Source: DESIGN.md — 5. API & Protocol Contracts

## 5. API & Protocol Contracts

Carbon Panel standardizes on Protocol Buffers v3 and Connect-RPC. All schema files reside in `proto/carbonpanel/v1/`.

```
proto/carbonpanel/v1/
├── auth.proto        # Login, registration, token refresh, recovery key
├── common.proto      # Enums (ServerStatus), User, Role, Permission entities
├── config.proto      # Global and server configuration properties
├── event.proto       # System event stream schemas
├── file.proto        # File manager tree, read, write, and bulk operations
├── minecraft.proto   # Minecraft metadata, versions, and player models
├── mod.proto         # Mod search, install, and dependency models
├── modpack.proto     # Packwiz project models and import/export specs
├── module.proto      # Sidecar module descriptors
├── node.proto        # Multi-node host clustering models
├── proxy.proto       # Hostname route definitions
├── role.proto        # RBAC role definitions
├── server.proto      # Server CRUD, start, stop, restart, stats, logs
├── support.proto     # Diagnostics and bug reporting
├── task.proto        # Scheduled cron jobs and tasks
├── upload.proto      # Chunked binary file upload contracts
├── user.proto        # User management operations
└── websocket.proto   # WebSocket envelope definitions
```

---


---

# Source: DESIGN.md — 6. Data Storage & Schema Design

## 6. Data Storage & Schema Design

Persistence is handled by **SQLite** located at `data/carbon-panel.db` (or a custom path via `storage.data_dir` / `CARBONPANEL_STORAGE_DATA_DIR`).

```mermaid
erDiagram
    USERS ||--o{ SESSIONS : has
    USERS }o--o{ ROLES : assigned
    ROLES ||--o{ PERMISSIONS : grants
    SERVERS ||--o{ ROUTES : exposes
    SERVERS ||--o{ TASKS : schedules
    SERVERS ||--o{ SNAPSHOTS : owns

    USERS {
        string id PK
        string username
        string email
        string password_hash
        string auth_provider
        boolean is_active
        datetime last_login
    }

    SESSIONS {
        string id PK
        string user_id FK
        string token
        datetime expires_at
    }

    SERVERS {
        string id PK
        string name
        string loader_type
        string mc_version
        int memory_limit
        int cpu_limit
        string container_id
        string status
    }

    ROUTES {
        string id PK
        string server_id FK
        string hostname
        int target_port
        boolean active
    }

    TASKS {
        string id PK
        string server_id FK
        string cron_expression
        string action
        datetime next_run
    }
```

---


---

# Source: DESIGN.md — 7. Security Architecture & Threat Model

## 7. Security Architecture & Threat Model


---

# Source: DESIGN.md — 7.1 Docker Socket Protection

### 7.1 Docker Socket Protection
- The host `/var/run/docker.sock` is mounted into the Carbon Panel daemon container.
- Container creation enforces strict resource isolation (`NanoCPUs`, memory hard limits).
- Server containers run non-root users inside the container where supported.


---

# Source: DESIGN.md — 7.2 Authentication & Authorization (RBAC)

### 7.2 Authentication & Authorization (RBAC)
- **Local Authentication**: Argon2id/bcrypt hashed passwords with optional invite codes.
- **OIDC / SSO**: Integrates with external Identity Providers (Keycloak, Authentik, Okta, GitHub).
- **Session Tokens**: Stateless signed JWTs with expiration, stored in browser `localStorage`.
- **Granular RBAC**:
  - `*.*.*`: Super Admin (complete system control).
  - `server.*.<id>`: Operator permission restricted to specific game server IDs.
  - `server.view.*`: Read-only telemetry and log viewer.


---

# Source: DESIGN.md — 7.3 Disaster Recovery

### 7.3 Disaster Recovery
- **Recovery Key**: On first-time setup or system initialization, an offline recovery key is generated and hashed into the database, allowing admin password resets if authentication becomes inaccessible.

---


---

# Source: DESIGN.md — 8. Continuous Integration & Deployment Pipeline

## 8. Continuous Integration & Deployment Pipeline

```mermaid
flowchart LR
    Commit["Git Push / PR"] --> CI["GitHub Actions CI (ci.yml)"]

    subgraph CI ["Automated CI Suite"]
        BE["Backend Test Suite\n(Go 1.25, full go test ./... + vet + lint)"]
        FE["Frontend Quality Gate\n(Bun, check + unit tests + Vite build)"]
    end

    Commit -->|"push to main / tag v*"| CD["Docker Hub CD (cd.yml)"]

    subgraph CD ["Automated Image Publishing"]
        QEMU["Set up QEMU"]
        Buildx["Buildx Multi-Arch\n(linux/amd64, linux/arm64)"]
        Push["Push to Docker Hub\n(athndev/carbon-panel)"]
    end

    Tag["Git Tag v*"] --> REL["Release Workflow (release.yml)"]
    subgraph REL ["Binary + Docker Release"]
        Bin["Cross-compiled binaries\n(linux/darwin/windows, Go 1.24.5)"]
        RelDocker["Docker image + GitHub Release + Discord notify"]
    end
```

- **`ci.yml` — Backend Test Suite**: runs on every push to `main` and every PR into `main` against **Go 1.25.0**. It runs the full backend test suite (`make test`, i.e. `go test ./...`), so CI, the Makefile, and local dev all agree on what "the test suite" means. It also runs `go vet ./...` and `golangci-lint` (scoped to new/changed code via `only-new-issues`, since the codebase has a pre-existing baseline of findings that are out of scope to fix en masse).
- **`ci.yml` — Proto Lint**: runs `buf lint` against the proto schemas.
- **`ci.yml` — Frontend Quality Gate**: runs `bun install --frozen-lockfile`, `bun run check` (SvelteKit/TS type diagnostics), `bun run test` (Bun's built-in test runner over `src/**/*.test.ts`), and `bun run build` (production Vite build).
- **`cd.yml` — Docker Hub CD**: builds and pushes a multi-arch (`linux/amd64`, `linux/arm64`) image via Buildx with GHA layer caching. For pushes to `main` it now triggers on `workflow_run` of `ci.yml` (only when the CI run was a push to `main` that **succeeded**), so a broken `:latest` image can no longer be published from a commit that failed CI. Tag pushes (`v*`) and manual `workflow_dispatch` still publish directly.
- **`release.yml` — Tag-triggered Release**: on `v*` tags, generates proto artifacts, builds the frontend, cross-compiles binaries for linux/darwin/windows (amd64/arm64) using **Go 1.25.0**, builds/pushes a Docker image, cuts a GitHub Release, and posts a Discord notification.
- **Go version**: a single version — **Go 1.25.0** — is pinned across `go.mod`, `ci.yml`, and `release.yml`, so CI, the module directive, and release binaries all use the same language/stdlib version.

---


---

# Source: DESIGN.md — 9. Developer Environment & Hotloading

## 9. Developer Environment & Hotloading

A unified development environment is configured to eliminate manual rebuild cycles:

| Layer | Technology | Tool | Port | Hotloading Mechanism |
| :--- | :--- | :--- | :--- | :--- |
| **Frontend** | SvelteKit / Tailwind | Vite 7 | `5174` | Vite Hot Module Replacement (HMR) with automatic reverse proxy to `:8080` |
| **Backend** | Go 1.24 | Air (`.air.toml`) | `8080` | File-system watcher triggers automatic recompilation to `./tmp/carbon-panel-dev` |
| **Orchestrator** | TypeScript | `scripts/dev.ts` | — | Concurrently spawns Air and Vite with unified stdout/stderr logging and signal handling |

To launch the hotloading development environment:
```bash
bun run dev
```
Accessible at:
- Web Application: `http://localhost:5174`
- Backend API / RPC: `http://localhost:8080`

---


---

# Source: DESIGN.md — 10. Architecture Review: Risks & Proposed Improvements

## 10. Architecture Review: Risks & Proposed Improvements

*Added by an independent architecture audit, 2026-09. This section reflects a point-in-time review of the code under `internal/` and `.github/workflows/` on `main`. A follow-up resolution pass (2026-09) addressed most of the findings; the current status of each is summarized in **§10.1.1 Resolution status** and marked inline (`[Resolved]` / `[Open]`) on each finding below.*


---

# Source: DESIGN.md — 10.1.1 Resolution status (2026-09)

### 10.1.1 Resolution status (2026-09)

| # | Finding | Severity | Status |
| :- | :--- | :--- | :--- |
| 1 | RBAC route-table fail-open for unregistered procedures | high | **Resolved** — `authInterceptor` now fails closed (deny-by-default), including a nil-enforcer path; regression tests in `internal/rpc/server_test.go`; a procedure-coverage gate in `internal/rbac/mapping_test.go` asserts every registered procedure maps to exactly one table. |
| 2 | `DockerOverrides` passes capabilities/bind-mounts/AppArmor straight to Docker | high | **Resolved** — `ValidateDockerOverrides` + `IsPrivilegedDockerOverride` gate dangerous fields behind the `servers/manage_docker_privileged` action, with tests in `internal/docker/hardening_test.go`. |
| 3 | Multi-node clustering keeps a single SQLite system-of-record; undocumented | medium | **Resolved (documented)** — new §4.4 Multi-Node Clustering & Cluster Control Plane describes the model and the open HA decision. |
| 4 | CI validates a small fraction of the backend, no Go linter | medium | **Resolved** — `ci.yml` now runs `go test ./...`, `go vet`, and `golangci-lint`. |
| 5 | Frontend has no automated test coverage | medium | **Resolved (baseline)** — frontend now has a `bun test` script wired into CI with unit tests under `src/lib/utils/*.test.ts`; component-level coverage remains a future enhancement. |
| 6 | CD can push a `main` image independently of CI result | low | **Resolved** — `cd.yml` now publishes from `main` only after `ci.yml` succeeds (via `workflow_run`). |


---

# Source: DESIGN.md — 10.1 Findings

### 10.1 Findings

**1. RBAC's route-table is fail-open for unregistered procedures (high severity). `[Resolved]`**
`internal/rpc/server.go`'s `authInterceptor` (around line 315) checks a procedure against three maps in sequence: `rbac.PublicProcedures`, `rbac.AuthenticatedOnlyProcedures`, then `rbac.ProcedurePermissions` (defined in `internal/rbac/mapping.go`). If a procedure string is present in none of the three, the interceptor authenticates the caller and then falls straight through to `next(ctx, req)` — no resource/action check is performed at all. Concretely: any new Connect-RPC method added to a `.proto` file and wired into a handler is reachable by **any authenticated user**, regardless of role, until someone remembers to add a matching entry to `ProcedurePermissions`. There is no test in the (zero-coverage) `internal/rbac` package that asserts every registered procedure has a permission entry, so this can regress silently. This is the opposite of the "deny by default, allow what you recognize" posture generally recommended for RPC authorization interceptors — see the fail-closed pattern used by connect-rpc authorization libraries such as `connectrpc-authz-go` and `rbacconnect` (pkg.go.dev), and the general principle that the risk here is a handler being "ungated, not denied" when a permission entry is missing.
- The route-table approach (a hand-maintained Go map keyed by procedure path string) is also a maintainability risk independent of the fail-open bug: procedure names are free-form strings with no compile-time link back to the generated Connect service interfaces, so a typo or a renamed RPC silently drops out of enforcement rather than failing to build.

**2. `DockerOverrides` lets scoped operators pass capabilities, bind mounts, and AppArmor overrides straight to the Docker Engine API (high severity). `[Resolved]`**
`internal/docker/client.go`'s `ApplyOverrides` (around line 276) applies `overrides.GetCapAdd()`, `overrides.GetVolumes()` (including arbitrary host bind-mount sources/targets), `overrides.GetDevices()`, and `overrides.GetSecurityOpt()` (which can include `apparmor:unconfined`) verbatim onto the `container.HostConfig` used to create a per-server container, with no allowlist, denylist, or validation. `DockerOverrides` is reachable through `ConfigService/UpdateServerConfig`, which RBAC scopes to `server_config.update.<server_id>` — i.e. exactly the kind of narrowly-scoped, single-server "operator" role the RBAC model (DESIGN.md §7.2) is designed to support. In the current implementation, an operator scoped to one server can potentially request `CAP_SYS_ADMIN`/`SYS_PTRACE`, mount the host filesystem into their container, or disable AppArmor confinement for it — any of which are well-documented container-breakout primitives. Combined with the fact that the Carbon Panel daemon itself holds a mounted `/var/run/docker.sock` (DESIGN.md §7.1), a breakout from a single scoped operator's container reaches a process with full Docker Engine API access, and from there the host. The blast radius of a single compromised or malicious per-server operator is therefore effectively "the whole host and every other tenant's server," which is disproportionate to the permission they were granted. `internal/docker` has 8 test files but none assert that dangerous overrides are rejected.
- General guidance on Docker socket exposure is consistent with this: mounting `docker.sock` into a container/daemon grants the equivalent of root on the host, so the operations reachable *through* that daemon on behalf of lower-privileged users need their own allowlist — the socket access itself is not the only control point.

**3. Multi-node clustering keeps a single SQLite file as the system of record; only proxy routing has been offloaded (medium severity). `[Resolved — documented in §4.4]`**
The codebase already contains real multi-node plumbing: `internal/docker/pool.go`'s `ClientPool` dials remote Docker daemons per `node_id` (with TLS config support), and `internal/proxy/valkey_sync.go` implements a Valkey/Dragonfly-backed (Redis RESP protocol) pub/sub + KV layer so proxy route tables stay in sync across nodes without going through SQLite. However, the actual system-of-record data — users, roles, servers, tasks, node registration (see the `20260307_001_multinode_default_node` migration in `internal/db/migrations.go`, which backfills `node_id` on `servers`/`modules`) — still lives in one SQLite file on the controller node (DESIGN.md §6). Remote nodes are Docker API endpoints only; there is no replica or shard of the control-plane database. That means:
  - The controller node's SQLite file is a single point of failure for the *entire cluster's* control plane, not just one node — losing it or its disk takes down management of every node, even though the Minecraft proxy layer (via Valkey) could in principle keep routing traffic.
  - SQLite's single-writer model caps how many concurrent RPC writes (server CRUD, task scheduling, RBAC changes) the controller can absorb as node/server count grows; this is a real scaling ceiling once the cluster is large enough that control-plane writes (not proxy traffic) become the bottleneck.
  - DESIGN.md documents almost none of this: the only clustering mentions in the whole document are a UI "cluster indicator" label (§3) and one line in the proto file listing (`node.proto`, §5). The multi-node architecture that already exists in code (`ClientPool`, `valkey_sync.go`, `node_id` columns) has no corresponding architecture section.
  - This is consistent with general guidance on SQLite at scale: SQLite remains an excellent choice for single-writer, embedded workloads, but common signals for outgrowing it are multiple processes needing concurrent writes and a need for HA/failover — both of which a multi-node *controller* implies once more than one control-plane instance is expected to be able to accept writes. Tools like `rqlite`/`dqlite` (Raft-replicated SQLite) or `Litestream` (streaming backup/PITR to object storage) are natural fits if the goal is HA and durability for the existing single-writer model without a rewrite to a client/server RDBMS; a full move to PostgreSQL is the more conventional path if genuine multi-writer/horizontal write scaling is needed.

**4. CI validates a small fraction of the backend, with no Go linter (medium severity). `[Resolved]`**
As corrected in §8 above, `ci.yml` only runs tests for `internal/packwiz`, `internal/scheduler`, and a filtered subset of `internal/rpc/handlers`. Thirteen of the twenty-one `internal/` packages have zero test files at all (`alias`, `auth`, `cache`, `command`, `config`, `events`, `indexers`, `metrics`, `rbac`, `rcon`, `rpc`, `webhook`, `ws`), and none of the packages that do have tests (`docker`, `proxy`, `db`, `minecraft`, `module`, `snapshot`) are exercised in CI. Given finding #1 above, `internal/rbac` — the package enforcing every authorization decision in the system — has neither test coverage nor a CI gate. There is also no `go vet`/`golangci-lint` step; `make lint` only covers proto and frontend.

**5. Frontend has no automated test coverage (medium severity). `[Resolved — baseline]`**
`web/carbon-panel/package.json` has no Vitest, Jest, Playwright, or `@testing-library` dependency, and `ci.yml`'s frontend job only runs type-checking (`bun run check`) and a production build (`bun run build`) — neither of which exercises component behavior or catches regressions in RBAC-gated UI logic, form validation, or the WebSocket-driven realtime views.

**6. CD can push a new `main` image independently of CI's result (low severity). `[Resolved]`**
`cd.yml` triggers on the same `push` to `main` that `ci.yml` does, but the two workflows are not chained — `cd.yml` has no `needs`/`workflow_run` dependency on `ci.yml`. A backend change that fails even the narrow test scope in finding #4 can still result in a new `:latest` image being built and pushed to Docker Hub from the same commit.


---

# Source: DESIGN.md — 10.2 Recommendations (prioritized)

### 10.2 Recommendations (prioritized)

*Status as of the 2026-09 resolution pass: recommendations 1–4 and the CD half of 6 are complete; the frontend-component-test half of 6 and the controller-HA decision in 5 remain open (see §4.4).*

1. **Make RBAC fail closed, and add a CI gate that keeps it that way.** Change `authInterceptor` so that a procedure absent from all three maps is *rejected* (`connect.CodePermissionDenied`) rather than passed through — "deny by default, allow what you recognize." Then add a table-driven test in `internal/rbac` that walks every procedure registered in the generated Connect service handlers (reflection over the service descriptors, or a small codegen step) and asserts each one appears in exactly one of `PublicProcedures`, `AuthenticatedOnlyProcedures`, or `ProcedurePermissions`. Wire that test into `ci.yml` so a forgotten mapping entry fails the build instead of shipping. This is the single highest-leverage fix in this review: it closes a live authorization gap and makes the same class of bug structurally hard to reintroduce.
2. **Constrain `DockerOverrides` to a safe subset before it reaches the Docker Engine API.** Introduce an explicit allowlist (or denylist of genuinely dangerous values) for `CapAdd`, `SecurityOpt`, and `Volumes.Source` in `ApplyOverrides`, and require a separate, more privileged RBAC action (e.g. a distinct `server_config.privileged_update` scoped only to superadmins) for anything outside the safe subset. At minimum, reject `CapAdd` entries outside a small known-safe set (e.g. `SYS_NICE`, `NET_BIND_SERVICE`), reject `apparmor:unconfined`/`seccomp:unconfined`, and reject bind-mount sources outside the server's own data directory. Add tests asserting dangerous overrides are rejected — `internal/docker/hardening_test.go` already exercises `ApplyOverrides` and is the natural home for this coverage.
3. **Expand CI to cover the packages RBAC and container-isolation correctness depend on.** At minimum add `./internal/rbac/...`, `./internal/docker/...`, `./internal/auth/...`, and `./internal/proxy/...` to `ci.yml` (all but `auth` and `rbac` already have test files ready to run) — a one-line change with immediate signal, plus incentive to backfill `auth`/`rbac` tests given finding #1. Add `go vet ./...` and a `golangci-lint run` step; both are low-effort, high-signal additions to a Go CI pipeline that currently has neither.
4. **Pin one Go version and reference it everywhere.** Set `go.mod`, `ci.yml`, `release.yml`, and the dev-environment docs/`.air.toml` reference to the same version (ideally via a single source of truth, e.g. `go.mod`'s directive consumed by `actions/setup-go@v5`'s `go-version-file: go.mod` input in every workflow, so there is only one place to bump).
5. **Document the multi-node architecture that already exists, and decide deliberately whether the controller's SQLite needs HA.** Add a real "Multi-Node Clustering" section to DESIGN.md describing the current model (single controller with SQLite system-of-record + remote `ClientPool` Docker connections + Valkey-synced proxy routing) so the gap between "what's documented" and "what's built" (found in `internal/proxy/valkey_sync.go`, `internal/docker/pool.go`, and the `node_id` migration) closes. Separately, make an explicit call on controller HA: if multi-controller failover is a real near-term goal, evaluate `rqlite`/`dqlite` (Raft-replicated SQLite, minimal application changes) before a heavier move to PostgreSQL; if it isn't, `Litestream`-style continuous backup to object storage is a much cheaper way to bound data loss from the existing single-writer setup.
6. **Chain CD to CI's result and add minimal frontend test coverage.** Add a `workflow_run`/`needs` dependency (or fold both jobs into one workflow) so `cd.yml` cannot publish an image from a commit that failed `ci.yml`. Separately, introduce Vitest + `@testing-library/svelte` for at least the RBAC-gated UI components and form validation, since the frontend currently ships with zero automated coverage of user-facing behavior.


---

# Source: DESIGN.md — 10.3 Sources consulted

### 10.3 Sources consulted

- Connect-RPC interceptor authorization patterns and the "ungated, not denied" failure mode: [connectrpc-authz-go](https://pkg.go.dev/github.com/braveokafor/connectrpc-authz-go), [rbacconnect](https://pkg.go.dev/github.com/sxwebdev/rbacconnect), [Connect Go interceptors docs](https://connectrpc.com/docs/go/interceptors/).
- Docker socket exposure and blast radius of daemon access: [OWASP Docker Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html), [Docker container security vulnerabilities & fixes](https://www.aikido.dev/blog/docker-container-security-vulnerabilities), [Docker socket exposure Q&A](https://www.securityscientist.net/blog/12-questions-and-answers-about-docker-socket-exposure-misconfiguration/).
- SQLite at scale, replication, and HA options: [rqlite FAQ](https://rqlite.io/docs/faq/), [Litestream vs rqlite vs dqlite comparison](https://gcore.com/learning/comparing-litestream-rqlite-dqlite), [SQLite for production: when and how](https://daily.dev/blog/sqlite-production-guide-when-how-to-use-beyond-prototyping/).


---

# Source: docker-compose.yml

# SPDX-License-Identifier: MIT AND MPL-2.0
# This file includes DiscoPanel material under the MIT License,
# Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
# and still applies to that inherited material.
# Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
# If a copy of the MPL was not distributed with this file, You can obtain
# one at https://mozilla.org/MPL/2.0/.


services:
  carbon-panel:
    image: carbon-panel:latest
    container_name: carbon-panel
    restart: unless-stopped

    # Option 1 (RECOMENDED FOR SIMPLICITY): Use host network mode
    network_mode: host

    # Option 2 (MORE COMPLICATED, ONLY USE IF YOU NEEDED): Use bridge mode with port mapping (default)
    #
    # NOTE: In bridge mode, Carbon Panel automatically attaches itself to the managed Docker network
    #       (carbon-panel-network) at startup so it can reach the minecraft server containers it creates.
    #
    # NOTE: Only specify minecraft server ports (25565 ... etc) for proxied minecraft servers using a hostname. 
    #       Carbon Panel will automatically expose ports needed on the managed minecraft server instances. In other
    #       words, only the carbon-panel web port is needed + proxy port(s).
    # ports:
    #   - "8080:8080"         # Carbon Panel web interface
    #   - "25565:25565"       # Minecraft port/proxy-port
    #   - "25565-25665:25565-25665/tcp" # Additional ports/proxy-ports if needed
    #   - "25565-25665:25565-25665/udp" # Also map UDP for some Minecraft features

    volumes:
      # Docker socket for managing containers
      # NOTE FOR FEDORA/RHEL/CENTOS/ETC.: SE Linux requires :z to be added as a suffix to volume mounts. EX: - /var/run/docker.sock:/var/run/docker.sock:z
      - /var/run/docker.sock:/var/run/docker.sock
  
      # IMPORTANT: This is where your server(s) data will be stored on the host.
      # Set the left-hand side to any absolute path you want to keep. The panel
      # reads this mapping from its own container, so there is no matching
      # environment variable to keep in sync. Startup refuses to run if the data
      # directory is not mounted or not writable, instead of writing worlds into
      # the container's own filesystem.
      - /opt/carbon-panel/data:/app/data
      - /opt/carbon-panel/backups:/app/backups
      - /tmp/carbon-panel:/app/tmp
      
      # Configuration file, uncomment if you are using a config file (optional, see config.example.yaml for all available options).
      #- ./config.yaml:/app/config.yaml:ro
    environment:
      - TZ=UTC

      # ── Authentication ──────────────────────────
      # Local auth (username/password) is on by default.
      # You create your first admin account on first login.
      #
      # Want to let new users sign up on their own?
      # - CARBONPANEL_AUTH_LOCAL_ALLOW_REGISTRATION=true
      #
      # Want single sign-on (OIDC) with Keycloak, Authelia, etc?
      # See the oidc/ folder for examples.

    # DONT FORGET THIS
    extra_hosts:
      - "host.docker.internal:host-gateway"


---

# Source: config.example.yaml

# SPDX-License-Identifier: MIT AND MPL-2.0
# This file includes DiscoPanel material under the MIT License,
# Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
# and still applies to that inherited material.
# Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
# If a copy of the MPL was not distributed with this file, You can obtain
# one at https://mozilla.org/MPL/2.0/.


# Carbon Panel Configuration File
# This file contains all configuration options for Carbon Panel
# 
# These can all be set via env, like we do in our docker compose example(s). For example:
# 
# server:
#   port: "8080"
#
# - is the same as -
#
# CARBONPANEL_SERVER_PORT="8080"

# Server configuration for the Carbon Panel application itself
server:
  port: "8080"
  host: "0.0.0.0"
  read_timeout: 15
  write_timeout: 15
  idle_timeout: 60
  user_agent: "CarbonPanel/1.0 (github.com/athNdev/carbon-panel)"
  # Trust X-Forwarded-Host for the WebSocket origin check only behind a proxy you control.
  trust_proxy: false
  # Extra browser origins allowed to open the console. Empty keeps same-host only.
  # allowed_origins: ["https://panel.example.com"]

# Database configuration
database:
  path: "./data/carbon-panel.db"
  max_connections: 25
  max_idle_conns: 5
  conn_max_lifetime: 300
  # Daily VACUUM INTO snapshot under storage.data_dir/backups. "off" disables it.
  # Snapshots are crash-consistent (VACUUM INTO) and integrity-checked before use.
  # Restore: stop the panel, then run
  #   carbon-panel -config config.yaml -restore-panel-backup <snapshot-file>
  # The restore verifies the snapshot and purges stale WAL sidecars; the previous
  # database is kept as <db>.pre-restore. See docs/runbook-panel-db-restore.md.
  # There is no automatic restore. This is not Litestream.
  panel_backup: daily
  panel_backup_keep: 7

# Docker configuration
docker:
  host: "unix:///var/run/docker.sock"
  version: ""
  network_name: "carbon-panel-network"
  registry_url: ""
  sync_interval: 5  # Seconds between docker state sync
  # Can be configure like labels: {"your.label.key": "your_label_value", "other.label.key": "other_label_value"}
  # or
  # labels:
  #   your.label.key: "your_label_value"
  #   other.label.key: "other_label_value"
  labels: '{ }'
  # Remove containers created by this installation but unknown to the database at
  # startup. Disabled by default: they are reported and left running (quarantined),
  # and containers from another installation are never touched.
  reconcile_purge_orphans: false

# Storage configuration
storage:
  data_dir: "./data"
  backup_dir: "./backups"
  temp_dir: "./tmp"
  max_upload_size: 524288000  # 500MB in bytes
  # Caps the container writable layer with the daemon storage-opt size option.
  # It applies only when a container root filesystem is writable (an image that
  # writes outside /data). It never bounds the world: /data is a bind mount and
  # is measured, not quota-limited. Leave 0 for no cap.
  container_writable_mb: 0
  # S3-compatible offsite backup upload (MINE-138). Credentials can also come
  # from env: CARBONPANEL_STORAGE_S3_ACCESS_KEY / CARBONPANEL_STORAGE_S3_SECRET_KEY.
  s3:
    enabled: false
    endpoint: ""  # e.g. https://s3.amazonaws.com or http://minio:9000 (empty = AWS)
    region: "us-east-1"
    bucket: ""
    prefix: "carbon-panel-backups"
    access_key: ""
    secret_key: ""
    force_path_style: false  # needed for MinIO / path-style endpoints
    delete_local_copy: false  # remove local archive after successful upload

# Authentication configuration
auth:
  session_timeout: 86400  # default: 24 hours
  anonymous_access: false  # Allow unauthenticated access
  jwt_secret: ""  # Leave empty to auto-generate

  # Local authentication (login via carbon-panel web ui)
  local:
    enabled: true  # Enable local
    allow_registration: false  # Allow new users to register themselves via login

  # OIDC authentication (login via OIDC-compliant provider, ie: keycloak, authelia, authentik, etc.)
  oidc:
    enabled: false
    issuer_uri: ""  # OIDC Provider url (ie: http://authelia.local:9091, http://localhost:8180/realms/carbon-panel, etc.)
    client_id: ""  # Client ID registered with your OIDC (like "carbon-panel")
    client_secret: ""  # Client secret registered with your OIDC
    redirect_url: ""  # Where OIDC sends users after login (ie: "http://localhost:8080/api/v1/auth/oidc/callback")
    scopes: ["openid", "profile", "email"]
    role_claim: "groups"  # The token claim that contains the user's groups (usually "groups")
    role_mapping: {}  # Mapping to groups if they arent the same name as carbon-panel's (ie: {"my-admins": "admin", "my-users": "user"})
    skip_tls_verify: false  # Skip TLS certificate verification (for self-signed certs)

# Upload configuration
upload:
  session_ttl: 240  # Upload session time-to-live in minutes (default: 4 hours)
  default_chunk_size: 5242880  # 5MB default chunk size (client can override)
  max_chunk_size: 10485760  # 10MB max chunk size (server enforced)
  max_upload_size: 0  # Max total upload size in bytes (0 = unlimited)

# Module configuration
module:
  enabled: true
  port_range_min: 8100
  port_range_max: 8199

# Proxy configuration - ENABLE THIS FOR MINECRAFT ROUTING
proxy:
  enabled: true
  base_url: "mc.example.com" # Your domain for Minecraft servers
  listen_port: 25565 # Primary port to listen on (can also use 443)
  listen_ports: [25565] # Multiple ports to listen on (listen_port will be added if not present)
  port_range_min: 25565
  port_range_max: 25665
  # Handshake NextState=3 (Transfer) is treated as login. Velocity defaults
  # accepts-transfers to false; Carbon defaults to true so a transferred
  # player still reaches the hostname route. Set false to disconnect them.
  accepts_transfers: true
  # Minimum gap between handshakes from one IP on the Gate listen port.
  # Status and login share the budget. 0 disables. Play sessions stay up.
  login_ratelimit_ms: 3000

# Example usage:
# With proxy enabled and base_url set to "mc.example.com":
# - Server named "survival" → Connect via: survival.mc.example.com:25565
# - Server named "creative" → Connect via: creative.mc.example.com:25565
# - Server named "modded" → Connect via: modded.mc.example.com:25565
#
# All servers use the same port (25565) and are routed based on hostname!
# 
# DNS Setup Required:
# Add a wildcard DNS record: *.mc.example.com → Your server's IP
# Or add individual A records for each server subdomain


# Minecraft server global configuration defaults
minecraft:
  reset_global: false
  global_config: # Specifying any of these settings will override the global config default when it is first made, or existing if `reset_global` is `true`
    # JVM Configuration
    uid: 1000
    gid: 1000
    memory: "1G"
    initMemory: "1G"
    maxMemory: "1G"
    tz: "UTC"
    enableRollingLogs: false
    enableJmx: false
    jmxHost: ""
    useAikarFlags: false
    useMeowiceFlags: false
    useMeowiceGraalvmFlags: true
    jvmOpts: ""
    jvmXxOpts: ""
    jvmDdOpts: ""
    extraArgs: ""
    logTimestamp: false

    # Server Configuration
    type: "VANILLA"
    eula: "TRUE"
    version: "LATEST"
    motd: ""
    difficulty: "easy"
    icon: ""
    overrideIcon: false
    maxPlayers: 20
    maxWorldSize: 0
    allowNether: true
    announcePlayerAchievements: true
    enableCommandBlock: false
    forceGamemode: false
    generateStructures: true
    hardcore: false
    snooperEnabled: true
    maxBuildHeight: 256
    spawnAnimals: true
    spawnMonsters: true
    spawnNpcs: true
    spawnProtection: 0
    viewDistance: 0
    seed: ""
    mode: "survival"
    pvp: true
    levelType: "minecraft:default"
    generatorSettings: ""
    level: "world"
    onlineMode: true
    allowFlight: false
    serverName: ""
    serverPort: 0
    playerIdleTimeout: 0
    syncChunkWrites: false
    enableStatus: false
    entityBroadcastRangePercentage: 0
    functionPermissionLevel: 0
    networkCompressionThreshold: 0
    opPermissionLevel: 0
    preventProxyConnections: false
    useNativeTransport: false
    simulationDistance: 0
    execDirectly: false
    stopServerAnnounceDelay: 0
    proxy: ""
    console: true
    gui: true
    stopDuration: 60
    setupOnly: false
    useFlareFlags: false
    useSimdFlags: false

    # Custom Resource Pack
    resourcePack: ""
    resourcePackSha1: ""
    resourcePackEnforce: false

    # Whitelist
    enableWhitelist: false
    whitelist: ""
    whitelistFile: ""
    overrideWhitelist: false

    # RCON
    enableRcon: true
    rconPassword: ""  # MUST be changed for security
    rconPort: 25575
    broadcastRconToOps: false
    rconCmdsStartup: ""
    rconCmdsOnConnect: ""
    rconCmdsFirstConnect: ""
    rconCmdsOnDisconnect: ""
    rconCmdsLastDisconnect: ""

    # Forge Configuration
    forgeVersion: ""
    forgeInstaller: ""
    forgeInstallerUrl: ""

    # CurseForge Configuration
    cfApiKey: ""
    cfApiKeyFile: ""
    cfPageUrl: ""
    cfSlug: ""
    cfFileId: ""
    cfModpackZip: ""
    cfFilenameMatcher: ""
    cfExcludeIncludeFile: ""
    cfExcludeMods: ""
    cfForceIncludeMods: ""
    cfForceSynchronize: false
    cfSetLevelFrom: ""
    cfParallelDownloads: 4
    cfOverridesSkipExisting: false
    cfForceReinstallModloader: false

    # Modrinth Configuration
    modrinthModpack: ""
    modrinthModpackVersionType: "release"
    modrinthVersion: ""
    modrinthLoader: ""
    modrinthIgnoreMissingFiles: ""
    modrinthExcludeFiles: ""
    modrinthForceIncludeFiles: ""
    modrinthForceSynchronize: false
    modrinthDefaultExcludeIncludes: ""
    modrinthOverridesExclusions: ""
    modrinthProjects: ""
    modrinthDownloadDependencies: "none"
    modrinthProjectsDefaultVersionType: "release"
    versionFromModrinthProjects: false

    # Custom Server Configuration
    customServer: ""
    customJarExec: ""

    # Query Protocol Configuration
    enableQuery: false
    queryPort: 25565

    # Advanced Server Properties
    serverPropertiesEscapeUnicode: false
    acceptsTransfers: false
    broadcastConsoleToOps: true
    bugReportLink: ""
    enforceSecureProfile: true
    hideOnlinePlayers: false
    logIps: true
    maxChainedNeighborUpdates: 1000000
    pauseWhenEmptySeconds: 0
    rateLimit: 0
    regionFileCompression: "deflate"
    resourcePackId: ""
    resourcePackPrompt: ""
    statusHeartbeatInterval: 0
    customServerProperties: ""

    # Ops / Admins
    userApiProvider: "playerdb"
    ops: ""
    opsFile: ""
    existingOpsFile: "SYNC_FILE_MERGE_LIST"

    # Additional Whitelist Options
    existingWhitelistFile: "SYNC_FILE_MERGE_LIST"
    enforceWhitelist: false

# Logging configuration
logging:
  enabled: true
  file_path: "./data/carbon-panel.log"
  max_size: 10
  max_backups: 5
  max_age: 30
  compress: true


---

# Source: docs/design-system/README.md

# Carbon design system

This is the shared design contract for Carbon Panel and Carbon Cloud. It is
grounded in their existing IBM Carbon-derived visual language, not Claude's
branding. The goal is to let people and coding agents inspect, use and evolve
the same foundations across both products. The [research](research.md) explains
the reference workflow and source evidence.


---

# Source: docs/design-system/README.md — Start here

## Start here

1. Read the foundations and the relevant interaction patterns below before
   designing a screen. Use existing components before adding new ones.
2. The canonical machine-readable values are in
   [tokens.css](../../web/carbon-panel/src/lib/design-system/tokens.css).
   Both applications load those values; Cloud carries a verified snapshot.
3. Open the standalone [design-system homepage](index.html), or serve the
   repository root with a static HTTP server and visit /docs/design-system/.
   It is independent of either application's runtime and authentication.
   Its example controls are illustrative, not the actual Svelte components.
4. For a new design, record the screen's purpose, primary task, users and
   permissions, content, states, responsive behavior and keyboard path. Review
   the resulting implementation, not just a screenshot.


---

# Source: docs/design-system/README.md — Principles

## Principles

- **Operational clarity:** show what exists, its current state, and what an
  action will do. Never invent values for failed or unavailable requests.
- **Control with consequences:** make the primary next step clear; explain
  destructive, long-running, billable and permission-sensitive operations.
- **Consistent foundations, appropriate density:** use the same roles and
  interaction rules across the self-hosted panel and managed console. A
  compact table and a mobile form can use different layouts.
- **Accessible by default:** keyboard, contrast, text alternatives, reduced
  motion and understandable feedback are requirements, not a final polish.
- **Earn complexity:** reuse a primitive when its behavior fits; extend the
  system when a recurring need cannot be expressed without a local workaround.


---

# Source: docs/design-system/README.md — Color and theme

### Color and theme

Use semantic roles rather than literal hex values. Background is the page;
card is the first surface; popover is an elevated surface. Foreground and
muted-foreground are text roles; border is structural, input is a visible
control boundary, and ring is for focus. Primary and destructive are fills;
primary-text and destructive-text are their text-safe counterparts. Success
and warning also have text roles. Status tags have dedicated foreground and
background pairs. Do not convey meaning by color alone. Charts must use labels
or patterns as well as color and provide a text alternative.

The source provides light and dark palettes. Panel supports both. Cloud
currently starts with the dark class and does not expose a theme picker; its
light palette is a foundation for future work, not a claim that Cloud's pages
have been qualified in light mode. A preview may use data-carbon-theme on a
container; application themes use the root dark class. Test contrast in the
actual adjacent surfaces, including hover, selection and focus states.


---

# Source: docs/design-system/README.md — Type, spacing and geometry

### Type, spacing and geometry

IBM Plex Sans is the interface face and IBM Plex Mono is for code, addresses,
logs and stable-width technical values. Keep prose in sans and use tabular
figures for changing metrics. Use normal case for labels; do not put long
descriptions in all caps. Provide sensible system fallbacks.

The shared spacing steps are 4, 8, 12, 16, 24, 32 and 48 CSS pixels
(expressed as rem). Group related items more tightly than unrelated sections.
Control heights are 32, 40, 48 and 64 pixels. Prefer the 40-pixel default; a
compact control must still satisfy the target-size and spacing rules. The
current system uses square corners, thin structural borders and restrained
elevation. Match nested spacing and avoid decoration that competes with status
or actions. These are current defaults and may be revised centrally.


---

# Source: docs/design-system/README.md — Icons, imagery and layers

### Icons, imagery and layers

Use existing product artwork and the icon set already used on the surface.
Icons inherit the text color and state; give icon-only controls an accessible
name. Use a consistent optical weight and align icons with their labels. Do not
use color or an icon as the sole explanation of an important state. User or
third-party imagery retains its own attribution and must have appropriate
alternative text. Layer popovers, menus, dialogs and toasts so they do not
obscure their trigger or required task, and test clipping and focus order.
The existing icon sets are not yet fully consolidated.


---

# Source: docs/design-system/README.md — Layout and responsive behavior

### Layout and responsive behavior

Maintain a clear page heading, short explanatory text where needed, then the
primary task. Use a consistent content width and section rhythm. At narrow
widths stack fields and actions, preserve readable line lengths, and let dense
tables scroll inside a named region or offer a tested alternative. Do not hide
critical data or actions solely because the screen is small. Test at 320 CSS
pixels, common desktop widths, 200% zoom and with long translated labels.


---

# Source: docs/design-system/README.md — Motion and feedback

### Motion and feedback

The detailed [motion and elevation reference](motion-and-elevation.md) defines
timing, easing, transition, animation, shadow and reduced-motion contracts.

Shared duration and easing tokens define the existing fast, restrained motion
language. Animate only properties that change; feedback should remain clear
without animation. Respect prefers-reduced-motion, including route transitions,
spinners and loading skeletons. A user should never have to wait for a
decorative animation before proceeding.


---

# Source: docs/design-system/README.md — Accessibility contract

## Accessibility contract

- Use semantic HTML, a logical heading hierarchy and an accessible name for
  every control, including icon-only actions. Associate labels, hints and
  errors with their fields; indicate required fields in text as well as code.
- All functionality must be keyboard reachable and operable. Show a visible
  focus indicator with sufficient contrast against adjacent colors; never
  remove focus styling without an equivalent. Do not rely on hover alone.
- Aim for WCAG 2.2 AA: normal text contrast at least 4.5:1, large text and
  required non-text boundaries at least 3:1, subject to the standard's
  exceptions. Targets must satisfy the 24-by-24 CSS-pixel minimum or its
  spacing/other exceptions; aim for 44 by 44 on touch-heavy actions.
- Dialogs need a meaningful name, focus placement and containment, Escape
  behavior where appropriate, inert background and focus restoration. For
  tabs, use the selected state, associated panel and arrow-key behavior.
- Announce meaningful async changes using an appropriate status or alert live
  region; do not repeatedly announce polling updates. Give errors in text and
  offer a recovery path. Test with keyboard and a screen reader.
- Reduced motion, browser zoom, text enlargement, high-contrast/forced colors,
  translation, RTL and narrow screens are review dimensions; their inclusion
  here does not certify every existing surface.


---

# Source: docs/design-system/README.md — Component inventory

## Component inventory

| Need | Panel implementation | Cloud implementation | Contract |
| --- | --- | --- | --- |
| Action | CarbonButton | Button | One primary action per task; distinguish secondary and destructive actions. A disabled/loading control must not execute. Labels stay on one line; icon and label are centred with a fixed gap. |
| Page header | CarbonPageHeader | PageHeader | One title, optional tag, short description and right-aligned actions. The page shell owns the outer gutter; routes do not add their own page padding. |
| Surface | CarbonTile | Tile | Group related content; a whole tile is interactive only when its destination is clear and keyboard-operable. |
| Status | CarbonTag | Tag | Include a readable state label; color is supplemental. |
| Text input | CarbonTextInput / CarbonSelect | Field plus native control | Label, hint, invalid state and error association; retain entered data on recoverable errors. |
| Table | CarbonDataTable | DataTable | Semantic headers, responsive overflow, honest loading/empty/error states, raw-value sorting. |
| Dialog | CarbonModal / CarbonConfirm | Modal | Name, focus lifecycle, keyboard support and an explicit cancellation path. Confirm irreversible actions. |
| Navigation | CarbonShell / CarbonTabs / CarbonBreadcrumbs | AppShell / Tabs | Identify current location and keep navigation predictable; do not expose inaccessible actions as usable. |
| Feedback | CarbonInlineLoading / CarbonErrorState / CarbonEmptyState | LoadError / EmptyState / Toast | Explain what happened, whether data may be stale, and the next available step. |

These are separate Svelte implementations, not a shared component package.
Their props and behavior are not interchangeable. The tokenized Panel button,
tile, input and tag and Cloud button/tag are initial adoption points. Many
older Panel views and primitives still contain literal colors; changing a token
will not yet update those literals. Cloud has its own component-level choices
and external font loading. Audit and migrate each surface before claiming
complete propagation or theme/accessibility conformance.


---

# Source: docs/design-system/README.md — Interaction patterns

## Interaction patterns

- **Navigation:** group by user goals, highlight the current destination and
  preserve a route back. Permission-aware navigation supplements server-side
  authorization; it never replaces it.
- **Forms:** state units and constraints before submission. Validate near the
  field, preserve edits, move or announce focus to an error summary for large
  forms, and provide an explicit save/cancel path. Do not expose secrets after
  their one-time reveal.
- **Tables and lists:** separate initial loading, no results, a truly empty
  collection, partial results and a failed request. Explain truncation,
  pagination and stale data. Keep per-row actions labelled.
- **Search and filtering:** label the field, describe active filters and allow
  each filter to be removed. Distinguish no matches from a failed request and
  avoid changing focus unexpectedly as results update.
- **Menus, tooltips and disclosure:** use a menu for actions, a tooltip for a
  brief supplementary explanation and a disclosure for optional content. Make
  each usable with a keyboard and do not hide required instructions in hover.
- **Console and logs:** use monospace for output, preserve meaningful line
  breaks, expose connection and reconnect states, and avoid moving the user's
  scroll position while they inspect older output. Never leak secrets in logs.
- **File transfers:** state the selected file, progress when measurable,
  failure and retry options. Respect size limits and retain user data when an
  upload, download or connection is interrupted.
- **Async operations:** distinguish submitted, pending, running, complete,
  failed and unknown. Show progress only when measured. Indicate whether an
  action can be retried safely and preserve the operation's real server state.
- **Destructive or expensive actions:** name the affected resource and
  consequences, require proportionate confirmation and make cancellation easy.
  Do not imply completion until the backend confirms it.
- **Server health and metrics:** label units, timestamps and source. A missing
  metric is unavailable, not zero; distinguish disconnected, stale and
  stopped. Use shape/text in addition to color for state.
- **Files, worlds and backups:** explain overwrite, restore and deletion
  consequences; preserve user data and surface errors without hiding partial
  results. Follow the product's actual data-safety rules.
- **Cloud tenancy and billing:** always make the active organization and
  authorization context clear. Display only authoritative prices, capacity,
  charges and dates; if unknown, say so. Never imply a frontend control grants
  authorization.
- **Content:** use direct sentence-case labels and verbs; avoid unexplained
  acronyms. Dates, numbers and units must be localizable. Keep error detail
  useful without revealing credentials or private infrastructure.


---

# Source: docs/design-system/README.md — Change and propagation workflow

## Change and propagation workflow

1. Propose a change here and in the source tokens or component contract. Review
   both light and dark implications, all states, responsive behavior and
   compatibility. Avoid changing meanings behind an existing token silently.
2. Update the Panel source and standalone homepage, run its frontend checks and tests,
   and review the result. Record a breaking change and migration instructions
   when a role or component contract changes.
3. Update Cloud's committed snapshot using its documented sync script. The
   script can compare an explicitly selected source file during paired branch
   work or fetch a full upstream commit after publication. Its lock records the
   content digest; ordinary Cloud builds and tests need no Panel checkout or
   network. A local digest check detects modifications to the snapshot; an
   explicit upstream comparison is needed to detect a newer upstream version.
4. Verify affected screens in both applications, including keyboard, error,
   loading, reduced-motion, theme and narrow-screen states. Tokens alone do
   not propagate through hard-coded colors or prove behavioral equivalence.
5. Review changes together across the two repositories. Keep the independent
   build and deployment boundaries intact.


---

# Source: docs/design-system/README.md — Claude Design handoff

## Claude Design handoff

The guide, source tokens and real components provide a portable starting point
for a design system imported into a design tool. Anthropic documents a
React-oriented code sync; Svelte support and a live round trip have not been
verified for these repositories. If importing, inspect the resulting colors,
components and states, validate edits against this source, and bring approved
changes back through the workflow above. Do not treat an imported or generated
design as proof that the running applications have changed.


---

# Source: docs/adr/0008-carbon-panel-brand-identity.md

<!--
SPDX-License-Identifier: MPL-2.0
This Source Code Form is subject to the terms of the Mozilla Public
License, v. 2.0. If a copy of the MPL was not distributed with this
file, You can obtain one at https://mozilla.org/MPL/2.0/.
-->

# ADR 0008 — Carbon Panel brand identity

- Status: accepted
- Date: 2026-10-28


---

# Source: docs/adr/0008-carbon-panel-brand-identity.md — Context

## Context

The landing page, application, documentation and repository artwork currently
use different marks. A consistent identity needs to work as a small application
icon as well as a complete product wordmark, and must be portable across
deployment environments.


---

# Source: docs/adr/0008-carbon-panel-brand-identity.md — Decision

## Decision

- The approved Carbon Panel symbol is the single, solid lower-cut block in
  `assets/branding/`. The opening can suggest a doorway into a Minecraft
  world.
- The approved wordmark is the technical-capitals design. The asset directory
  contains horizontal, stacked, symbol-only and wordmark-only versions in dark
  and light artwork, plus size-specific exports and the editable VectorCraft
  source.
- Treat the outlined SVGs in `assets/branding/` as the portable artwork
  masters when integrating the brand. Their geometry must not depend on the
  presence of a workstation font or a network font service.
- The user interface can continue using IBM Plex for ordinary text; accepting
  the logo does not require a site-wide font change.


---

# Source: docs/adr/0008-carbon-panel-brand-identity.md — Consequences

## Consequences

- Future product-owned logo replacements should use the approved artwork and
  preserve its proportions, opening and recognisability at the target size.
  Minecraft server favicons and third-party logos remain their own assets.
- VectorCraft's editable source uses Bahnschrift SemiBold for the wordmark and
  Inter for sheet labels. These fonts are not bundled; the exported, outlined
  SVGs retain the approved appearance without them.
- Adding the artwork does not by itself update the deployed landing page,
  console, documentation or external social profiles. Adoption and
  verification are planned separately.


---

# Source: docs/adr/0009-shared-design-system.md

# ADR 0009: Shared design-system foundations

Status: Proposed


---

# Source: docs/adr/0009-shared-design-system.md — Context

## Context

Carbon Panel and Carbon Cloud have related Svelte interfaces but independently
maintained color and interaction foundations. The products have separate
repositories and Cloud must build and deploy without a Panel checkout.


---

# Source: docs/adr/0009-shared-design-system.md — Decision

## Decision

The Panel repository owns the shared design-system guide and canonical CSS
tokens in its frontend source. Both products consume the same token contract.
The design-system homepage is a standalone repository asset, separate from
both applications and their authentication or runtime builds.
Cloud commits a content-hash-verified snapshot and a maintainer sync tool;
Cloud's normal build and tests use only its own checkout. A sync can be checked
against a selected source file during coordinated branch work or updated from a
full upstream commit after it is published. The content hash identifies the
exact snapshot; a source revision is recorded when available.

Components remain product-owned Svelte implementations until a separately
reviewed shared-component distribution is justified. The guide documents their
contracts and adoption gaps; a changed token affects only consumers that use it.
Existing direct color literals are migration debt, not evidence of propagation.


---

# Source: docs/adr/0009-shared-design-system.md — Consequences

## Consequences

- A reviewed token change must be propagated and verified in both products.
- The local lock detects a modified snapshot but not an upstream update. An
  explicit source comparison is needed to check for drift against upstream.
- No package registry, sibling checkout, network access, or moving branch is a
  dependency of a production build. The documented remote sync uses a full
  commit SHA and only runs when a maintainer requests an update.
- Token and guide updates do not by themselves prove accessibility, visual or
  behavioral parity. Review actual affected screens and states.


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md

<!-- SPDX-License-Identifier: MPL-2.0 -->

# Carbon Desktop product requirements and development plan

**Status** · Draft for product and engineering review

Carbon Desktop is a general-purpose Minecraft Java Edition launcher for Windows and Linux. Its goal is **feature parity with established Java launchers**. Players should be able to create and manage instances, choose game and mod-loader versions, install and update content, manage accounts and saves, and play singleplayer or multiplayer without connecting to a Carbon server.

Carbon will also adopt quality-of-life features selected by the product owner. Cross-instance deduplication is a requirement: players should download and store identical mod files once while keeping each instance’s settings and saves independent. Carbon’s secure modpack sync is an additional capability for players who subscribe to a managed pack.

Carbon Desktop’s screens and workflows will be designed from scratch using the carbonmine design system currently used by Carbon Panel, with shared desktop patterns for Windows and Linux.

**Settled direction.** Build the Carbon-branded player UI in Svelte, with a Tauri desktop shell and a local Rust core. Carbon owns client sync, state and its own sandbox implementation. A separate Carbon workstream defines the sync protocol. Keep launcher engine reuse optional. Protect setup and game processes for personal, imported and managed instances. This document marks proposed sequencing, layouts and defaults where they remain open.

Standalone play requires neither a Carbon account nor a registry subscription. Feature parity is a standing requirement across play, customization, portability, troubleshooting and recovery. Support will grow in measured increments across game versions, loaders, providers and platforms. The workflow inventory below is a starting point. A prototype or early release qualifies the workflows it actually demonstrates.


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — Players and product journeys

## Players and product journeys

| Who | What they need to do |
| --- | --- |
| Vanilla player | Sign in with an entitled Minecraft account, use the recommended current release, keep a local world, and join a friend's ordinary Java server. Create a separate test instance for an older release or snapshot and return to their usual game without disturbing their saves. |
| Modded player | Choose a loader and version, discover or import a pack, add and update individual mods and visual packs, tune Java and memory, and troubleshoot a failure. Keep separate configurations for different play styles. |
| Player moving launchers | Bring over selected instances, content, settings and worlds, review what transferred, and sign in afresh. Confirm the new copy plays before removing anything from the old launcher. |
| Community player | Add a publisher's subscription to their existing library, review exact changes and requested access, and play a release that matches the server. Keep personal data and a path to recovery when the server changes versions. |
| Pack author or community operator | Build, test and export a portable pack. Optionally publish an immutable player release and move a managed channel after reviewing the client-side files. Diagnose a player's failure from a willingly shared redacted report. Operate the registry independently of the game server and Carbon Panel if desired. |


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — Starting, returning and recovering

### Starting, returning and recovering

1. **Start with Play or Create instance.** A fresh install offers a clear vanilla path, an import path and a way to browse authorized content. Use the system browser for approved Microsoft sign-in, identify the selected Minecraft profile and explain problems with entitlement or provider availability. Choose a supported release, prepare approved game files and Java, then open a protected native game window. The player can create a world, close it and return to it later.
2. **Build a library.** Create additional personal instances from a game version, loader, catalog pack, local archive or supported migration source. Preview content and required setup before importing. Clone an instance to experiment and choose which personal files, including saves, to copy. Select a saved multiplayer destination or launch to Minecraft's menu. The same instance can support single-player and an ordinary server, subject to its qualified game, account and network rules.
3. **Come back to an installed instance.** Show the local library immediately, including the version installed and last result. Check for relevant catalog or managed updates in the background. Players can continue with the installed version when compatible and authorized. Review changes before an update that changes contents, loaders or grants. Keep library search and the current action available during long work.
4. **Recover without rebuilding the library.** A failed install identifies the failing phase, affected file or dependency when known, and what the player can do. Allow retry, cancellation, repair and compatible rollback. An offline player can browse the library, view logs and use eligible installed content under the applicable offline policy. Preserve worlds, preferences and usable installed content through network failures, retries and app upgrades.


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — Launcher requirements and parity tracking

## Launcher requirements and parity tracking

The **initial supported launcher** should cover the everyday journeys below for an explicit, tested matrix. **Proposed sequencing** is to get vanilla and local instance lifecycle working first, add core modded and migration workflows before a supported launcher release, then expand combinations and advanced workflows incrementally. Carbon-managed delivery has a separate qualification path. Its private or public registry availability must not gate standalone work.

| Workflow | Required outcome and representative comparison | Initial release evidence and remaining breadth |
| --- | --- | --- |
| Install and manage accounts | Install and update the app. Add, switch, refresh, sign out of and remove multiple eligible Minecraft accounts. Display the active profile and distinguish missing entitlement, expired sessions and provider errors. Track profile customization such as skins and capes where approved. [XMCL account workflows](https://xmcl.app/en/features/) | Clean install and sign-in, account switch and expired-session recovery on both OSes. Verify a separate registry login has no effect on Minecraft entitlement. Profile features and any additional supported account services require their own evidence. |
| Vanilla play and game versions | Launch reliably into a local world, the game menu or ordinary multiplayer. Choose current and supported older Java releases and opt into supported snapshots separately. Pin any instance to a version. Make experimental versions and potential save incompatibility clear. Keep favorite server addresses and show the target before a direct join where supported. [Prism instance versions](https://prismlauncher.org/wiki/help-pages/instance-version/) · [Minecraft snapshot guidance](https://www.minecraft.net/en-us/article/testing-new-minecraft-features) | Play an entitled current release, a qualified older release and a qualified snapshot in separate instances. Create, reopen and back up a save, then join a normal online-mode server without a Carbon endpoint. Track legacy Java, special network cases, LAN and Realms by compatibility and service requirements. |
| Instance library and profile lifecycle | Create, rename, clone, edit, duplicate for testing, archive or remove, import and export instances. Search, sort, filter and group by useful local attributes. Keep per-instance game, loader, content and settings references. Make optional save copying and deletion consequences explicit. Support compatible instances running concurrently with independent writable roots. [Prism instance creation](https://prismlauncher.org/wiki/getting-started/create-instance/) · [Prism instance copy](https://prismlauncher.org/wiki/help-pages/instance-copy/) | Build, edit, find and clone a set of instances, then run two together and verify independent writes. Round-trip a supported profile through export and import. Track richer organization, shortcuts and simultaneous-session limits through the parity backlog. |
| Java, JVM and game settings | Select an appropriate managed runtime automatically, inspect and manage installed runtimes, and support a qualified user-selected Java path. Set global defaults and per-instance overrides for Java, RAM allocation, supported JVM arguments and starting resolution or window mode. Validate before launch and show effective values. [Prism Java settings](https://prismlauncher.org/wiki/help-pages/java-settings/) · [Prism game settings](https://prismlauncher.org/wiki/help-pages/minecraft-settings/) | Prove runtime selection for more than one Java requirement and validate an invalid runtime and RAM configuration. A change to one profile leaves the other profiles intact. Offer only settings the selected version can use. Track advanced JVM options, custom runtimes and native or performance settings by support level. |
| Loaders, mods and user content | Create a modded instance, choose and change qualified loaders and loader versions, and see whether a mod is compatible. Inspect, enable or disable, add, update, pin and remove mods. Manage resource packs, shaders, datapacks, configuration files and other supported local content from the instance. Show dependency conflicts and distinguish a catalog file from a local file. [Prism loader and mod management](https://prismlauncher.org/wiki/help-pages/loader-mods/) · [XMCL installed mods](https://xmcl.app/en/features/) | Install and play a real modded pack, exercise its setup process, then add, disable and update compatible content and diagnose an incompatible choice. Qualify loader families independently. Include representative Fabric-family and Forge-family cases in the test backlog. |
| Discover, install and update | Search approved sources for compatible modpacks and individual content, filter by game version, loader and type, and show author, source and version details. Install provider-authorized versions, review dependency and update options, and support a permitted local file import where a provider cannot supply the download. Preserve pins and distinguish a source outage from an empty search. [Modrinth App pack browsing](https://support.modrinth.com/en/articles/8802250-modpacks-on-modrinth) · [XMCL discovery and filters](https://xmcl.app/en/features/) | Traverse search, install, review and update on at least one qualified source, including an unavailable artifact and a permitted local import. Track source access, supported content types, metadata features and update completeness per provider. |
| Exchange packs and migrate | Import a supported pack archive or existing launcher profile into a new local instance. Map supported settings, optional files and content sources, show omissions, and preserve the source. Export a reusable profile or pack in a documented format with a file preview. Keep saves and other private data opt-in and account secrets out of transfer. [Modrinth pack format](https://support.modrinth.com/en/articles/8802351-modrinth-modpack-format-mrpack) · [Prism archive import](https://prismlauncher.org/wiki/help-pages/zip-import/) · [Prism migration guide](https://prismlauncher.org/wiki/getting-started/migrating-multimc/) | Round-trip a representative pack (proposed first format: `.mrpack`) and import a fixture from another installed launcher with a local config and world. Check the export in an independent launcher. Track packwiz, CurseForge and additional launcher formats and supported fields separately. |
| Worlds, files and recovery | View, import, export, copy, back up and restore saves per instance. Support browse/open for approved instance folders, and access to screenshots and relevant game files. Explain when a new runtime, mod or game version can affect a world. Preserve protected restore points and require explicit deletion. [Prism world management](https://prismlauncher.org/wiki/help-pages/worlds/) · [Prism screenshots](https://prismlauncher.org/wiki/help-pages/screenshots-management/) | Save and reopen a world, recover a snapshot after an incompatible update, and verify an exported save in another instance. Test removal and reinstall with data retained. Track advanced world and screenshot features as separate jobs. |
| Offline, repair and support | Use the local library during an outage, play complete eligible instances offline, verify or repair known files, and diagnose corrupt or unavailable inputs. Read live logs and crash output, find a useful failure reason, and preview or export a redacted support bundle. [XMCL launch failure reports](https://xmcl.app/en/features/diagnostics) | Disconnect after an entitled install, reopen the local library and exercise allowed offline play and expired authorization. Corrupt a test artifact, repair it, and recover from interrupted setup. Exercise logs from JVM, loader, sandbox, content and account failures. |
| Desktop operation and accessibility | Operate the main journeys by keyboard and screen reader, keep settings and data through app updates, and understand where files are stored and what uninstall removes. Follow native window, picker, scaling and focus behavior. | Exercise packaged Windows and Linux builds with the [desktop UI gate](#qualification-and-release-gates). Track additional accessibility, localization and OS integrations with concrete user tasks. |


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — Feature parity and quality-of-life decisions

### Feature parity and quality-of-life decisions

Keep a versioned workflow inventory based on the official Minecraft Launcher, Prism, Modrinth App, XMCL and useful native references such as Pandora. Cover ordinary tasks and quality-of-life features, including workflows implemented in different ways across launchers. Start with the table above, then add launchers and workflows as benchmark releases, migrations and player reports reveal gaps. Service-bound features and privileged extensions belong in the inventory with their real constraints and any viable equivalent. Borrow useful behaviors and design Carbon's own screens, navigation and interactions.

Keep three separate records for each workflow:

1. **Discovery.** Record the player job, reference launcher, version or dated source, platform, maturity and evidence. Mark unclear behavior **unknown** and identify how to verify it. Finding a feature creates a candidate for review.
2. **Adoption.** The product owner chooses **accepted**, **proposed**, **deferred**, or **deliberately declined**. Record the rationale, tradeoffs, constraints, and a target milestone or revisit condition. The chosen cross-instance deduplication requirement is already accepted. Decide other quality-of-life features individually, including how closely an equivalent should match the reference workflow.
3. **Shipping status.** Record **planned**, **partial**, **supported**, or **blocked** independently of adoption. List the Carbon build, platform combinations, test artifacts and limits. A passing fixture qualifies the combinations it covers. Mark affected features blocked when approvals or safety conditions cannot be met.

| Example to evaluate | Player benefit and decision to make |
| --- | --- |
| **Cross-instance deduplication · Accepted** | Reusing identical mods reduces repeat downloads and disk usage. Qualify the immutable sharing scheme on both OSes and measure the savings. Keep saves and configs independent. Compare actual disk allocation and throughput, including copy fallback. [Prism copy and link options](https://prismlauncher.org/wiki/help-pages/instance-copy/) · [Carbon reuse research](carbon-mine-desktop-launcher-reuse.md#desktop-ui-and-performance) |
| **Fine-grained clone options and named groups · Proposed** | Beyond cloning the instance and choosing whether to copy saves, let players pick individual kinds of data such as screenshots or server entries. Compare a simple copy dialog and named groups against the needs of players with large libraries. Decide which items belong in the default view. [Prism copy options](https://prismlauncher.org/wiki/help-pages/instance-copy/) · [XMCL instance grouping](https://xmcl.app/en/features/) |
| **Runtime and support shortcuts · Proposed** | A Java test action can validate runtime and memory settings before Play. An in-app crash summary can lead to the relevant log and a redacted export. Decide which quick actions save meaningful troubleshooting time. [Prism Java test](https://prismlauncher.org/wiki/help-pages/java-settings/) · [XMCL launch failure reports](https://xmcl.app/en/features/diagnostics) |
| **Screenshot tools, server lists and mod organization · Proposed** | Compare per-instance screenshot access, pinned server destinations and grouping related mods. Decide whether advanced file editing, server tooling or batch changes merit separate workflows. [Prism screenshots](https://prismlauncher.org/wiki/help-pages/screenshots-management/) · [XMCL server and mod organization](https://xmcl.app/en/features/) |

Maintain a support matrix for game, Java, loader, provider, format, OS and architecture combinations. Keep detailed decisions and progress in the tracker. Review gaps before each release and make the player-facing support claims traceable to packaged acceptance evidence.


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — Personal and Carbon-managed instances

## Personal and Carbon-managed instances

An **instance** is a local play profile with its own identity, content selection, launch settings and writable state. A personal profile, an imported modpack and a Carbon subscription all appear in the same library and use the same content store, setup, Play, diagnostics and backup workflows. The player chooses the instance type at creation or explicitly when adding a subscription.

| | Personal instance | Carbon-managed instance |
| --- | --- | --- |
| Who chooses the content | The player selects versions, loaders, mods and settings. An exported or imported archive is a snapshot unless the player explicitly subscribes to a supported update mechanism. | The player opts into a publisher and channel. The publisher can offer an exact, immutable selection of managed files, loader/game requirements and declared optional variants. Carbon previews, verifies and pins the chosen release before running it. |
| What updates may change | Change only the selected files or runtime in the approved operation. Retain the player's pins and warn about dependencies and potential world incompatibility. | Change only declared managed paths and release requirements after local authorization. Publisher metadata cannot change the launcher's access policy, account, machine settings or other instances. Server admission can require a version the player has chosen to decline. |
| Local settings and overrides | The player controls instance preferences, saves and permitted locally imported content. | Keep saves, screenshots, account choices and personal settings under player control. Allow compatible personal mods or override paths where the managed profile permits them. Label local changes. Explain blocked or conflicting overrides and offer a reviewed resolution or a separate personal copy with a new identity. |
| Leaving or recovering | Repair or restore only the chosen profile. Choose what data to copy, export or delete. | Allow stopping future sync and retaining or exporting eligible local data. A personal copy must still satisfy known safety policy and applicable content rights. Preserve saves even if the subscription or release is unavailable. Restoring an old release does not make a newer world safe to open in it. |

**Managed experience.** The operator publishes a resolved immutable player release, reviews client and server selections and promotes it. The player opens the locator, confirms registry and publisher trust, and reviews the target server, content, required capabilities and size. After approval, Desktop stages the release, reuses files by digest and activates the verified files when safe. Play uses the qualified server route, with the server deciding admission. On return, show installed and offered releases, changed files and added permission requests. Let the player accept, decline or defer. A bad or withdrawn release can be replaced with a corrected release or an authorized earlier version under the protocol's recovery rules. A local rollback honors known withdrawals and world compatibility. [Registry product proposal](../plans/carbon-mine-modpack-registry.md) · [Registry feasibility](carbon-mine-registry-and-client-feasibility.md#where-the-protocol-creates-value) · [Modrinth's documented shared-instance workflow](https://modrinth.com/news/article/shared-instances/)


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — Desktop interface and shared design system

## Desktop interface and shared design system

Design the launcher from the player's tasks using the current carbonmine design system. Panel owns the canonical shared guide, component reference and CSS. **Carbon Desktop owns and maintains a version-controlled copy inside `carbon-desktop`.** Seed it from one reviewed Panel commit. Copy the tokens and relevant fonts, icons or portable component source after checking file-level terms and retaining credits and notices. Record the full source commit and file mapping. Desktop builds use the checked-in copy without reaching Panel at build or runtime. [Shared guide](../design-system/README.md) · [Component reference](../design-system/index.html) · [Canonical token path](../../web/carbon-panel/src/lib/design-system/tokens.css) · [Shared foundations ADR](../adr/0009-shared-design-system.md)

- **Appearance.** Use the approved Carbon lower-cut block mark, square geometry, thin separators and restrained elevations. Use `--background`, `--sidebar`, `--card` and `--popover` for workspace layers, blue `--primary` for the main action, `--ring` for keyboard focus and semantic tags with readable state text. Use the `--carbon-space-*` scale and start ordinary controls at `--carbon-control-md`. Use `--carbon-font-sans` for UI and `--carbon-font-mono` for versions, addresses and logs. The reviewed Panel main reference uses self-hosted Inter and JetBrains Mono. The saved checkout and the inspected Cloud snapshot use IBM Plex. Package the chosen revision's fonts with fallbacks, follow system appearance by default and persist explicit Light or Dark. [Brand assets](../../assets/branding/README.md) · [Motion and elevation](../design-system/motion-and-elevation.md) · [Reviewed Panel token reference](https://github.com/athNdev/carbonpanel/blob/33650c5e59eea7f6fa3db0b1ac2aaef4dd5318d2/web/carbon-panel/src/lib/design-system/tokens.css)
- **Controls.** Start from `CarbonButton`, `CarbonPageHeader`, `CarbonSearch`, `CarbonTextInput`, `CarbonTag`, `CarbonTabs`, `CarbonModal`, `CarbonConfirm` and the existing loading, empty and error states. Audit theme, focus, accessibility and dependencies before adoption. The new player workspace can reuse `CarbonShell`'s navigation hierarchy and gutter conventions while composing its own routes. [Panel Svelte component exports](../../web/carbon-panel/src/lib/components/carbon/index.ts)


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — UX research and layout decisions

### UX research and layout decisions

Start design research at M0 as a named workstream. Observe released launcher and native desktop workflows on Windows and representative Linux environments, with versions, primary sources or reproducible recordings. Audit the actual Carbon tokens and components for reuse, behavior and gaps. The shared system provides typography, surfaces and control conventions. Desktop still needs decisions about information architecture, navigation, first-launch hierarchy, action placement, density and resizing. Use applicable platform guidance and map webview accessibility choices to specific WCAG 2.2 success criteria. [Windows app design](https://learn.microsoft.com/en-us/windows/apps/design/) · [GNOME HIG](https://developer.gnome.org/hig/) · [KDE HIG](https://develop.kde.org/hig/) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

Bring the product owner materially different spatial wireframes or prototypes. Compare master-detail with alternatives, persistent versus contextual Play, and how background progress and recovery stay visible while the player does something else. Show empty, small and populated libraries, minimum and wide windows, first use, import, update review, cancel and errors. Annotate keyboard routes, focus, screen-reader behavior, theme contrast, display scaling and reflow. Record the chosen direction and revisions before scaling layout-dependent UI work. Keep approved component, core and platform work moving. Compare packaged Windows and Linux captures and manual keyboard walkthroughs against that direction during S1 and release qualification. Record which cases remain unverified.


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — Proposed player workspace

### Proposed player workspace

These compositions are starting points for the UX study. Review them alongside the alternatives before choosing layouts.

| Surface | Starting composition |
| --- | --- |
| Library and search | Open to all local instances, with **Create** and **Import** both easy to find. Keep the sidebar organized around Library, Discover and Settings, with the active account accessible. Provide search, sort and filters for personal and managed instances. At wider sizes, place an instance list next to the active detail pane. At smaller sizes, use list and detail views that preserve selection and scroll on return. An empty library leads with vanilla creation and offers import, content discovery and subscription as alternatives. |
| Instance detail and Play | Show the instance name, icon, current state, game and loader, and which account or server will be used. Use one primary action area for Play, Install, Review update or the next safe step. Group **Content**, **Worlds**, **Settings** and **Logs** behind clear sections. Put occasional actions such as Clone, Export, Repair or Remove in a labelled menu. Label managed instances with their publisher and release. Preserve the selected instance after game exit. |
| Discover and create | Filter content by version, loader, type and authorized source. Retain the selected target instance and show compatible choices. Creation supports vanilla, modded and imported profiles from the same entry point. A subscription locator has its own clear action without interrupting standalone onboarding. |
| Review and progress | Present identity and source, planned file changes, dependency or save conflicts, disk and transfer estimates and any required grant before confirmation. Show measured bytes or an indeterminate phase while running. An operation summary leads back to long work from another view. Keep Cancel available when safe and show the reason when work is waiting for a running game. Distinguish launch, game running and confirmed join where observable. |


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — Window, input and accessibility

### Window, input and accessibility

Start with platform decorations. Support native minimize, maximize, restore, close and window-manager snapping or tiling where available. Resize from a wide library to the minimum usable window without hiding primary actions. Clarify what happens on close while an install or game is active. Use Tauri for scoped OS interactions such as browser handoff and native import or export pickers. If native menus are adopted on a supported desktop, route them to the same commands as Svelte controls and keep an in-window path. Shared components exchange data and events with Desktop. Tauri capabilities and file access stay app-owned. [Tauri dialogs](https://v2.tauri.app/plugin/dialog/)

Provide a complete keyboard route, visible focus, proper names and roles, focus return after pickers and dialogs, and useful announcements at phase or error changes. Proposed shortcuts include `Ctrl+F` for library search, arrow keys and Enter in a focused list, and Escape for dismissible menus and dialogs. Preserve platform shortcuts and normal text editing. Apply the shared guide's WCAG 2.2 AA targets. Test both themes, high contrast where available, reduced motion, enlarged text and mixed display scales on real Windows and Linux desktops. Use compact controls only where targets and clarity survive.


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — Maintaining Desktop's design system copy

### Maintaining Desktop's design system copy

Keep inherited foundations identifiable by their recorded origin and put Desktop-owned additions in a documented layer. Add the portable tokens, components and named interaction or layout patterns the app uses, such as list/detail navigation and persistent progress. Update the local guide and examples in the same change as a new pattern. Document states, usage, theme and resize behavior, accessibility and focused tests. Desktop can use its documented additions immediately. Keep Tauri permissions, commands and native integrations in the app so shared examples and browser consumers stay portable.

For an upstream refresh, compare the new Panel revision with the last imported revision. Review the token, asset and component diffs, retain Desktop additions, reconcile overlapping changes explicitly, update the source record and run visuals and interaction checks. Document deliberate divergence and its rationale. Share a proposal for broadly reusable additions through the existing Carbon review process when authorized. [Shared change workflow](../design-system/README.md#change-and-propagation-workflow)


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — Architecture and sync handoff

## Architecture and sync handoff

| Component | Responsibility |
| --- | --- |
| Svelte player UI | Present library, discovery, settings, content plans, publisher trust, progress and recovery through typed state and explicit requests. Use the design system copy maintained in Desktop, with portable controls kept separate from native commands. Treat remote artwork, descriptions and logs as untrusted display data. |
| Tauri shell and bridge | Own desktop lifecycle, window and picker integration, browser handoff, signed app distribution integration and a small command and event surface. Expose only the scoped operations the UI needs. |
| Rust profile, content and storage core | Own instance identity and settings, provider and format adapters, version and dependency resolution, verification, cache, local state and transactions. Convert the player, import, provider or managed release selection into the same internal install and launch inputs. Preserve the source and ownership of each file. Run jobs independently of UI rendering. |
| Rust launch, sandbox and trusted brokers | Produce and validate the launch plan, control execution for every setup or play phase, supervise process trees, and mediate entitlement and network use. Enforce the same policy contract for all content sources. |
| Registry, publisher, Panel and providers | Publisher selects and signs content. Registry serves releases and permitted artifact retrieval independently if configured. Panel Modpack Studio can supply an authoring or publishing adapter. Providers control their account, game and artifact access, and the game server controls admission. The desktop launcher owns local capabilities. [Panel pack exporter](../../internal/packwiz/packwiz.go) |


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — Carbon sync client contract

### Carbon sync client contract

**Desktop owns local sync.** The protocol workstream supplies an authoritative versioned specification, producer and consumer fixtures, and compatibility and recovery rules. Desktop uses a typed, verified selection for an exact immutable release. A channel can advance independently. Define and verify the handoff below with the protocol owner. The [registry proposal](../plans/carbon-mine-modpack-registry.md#first-version-and-division-of-responsibility) includes ideas for static delivery and interoperable payloads. Wire encodings, endpoints, metadata layout, signing and digest schemes, error semantics and transport retries belong in the protocol specification.

| Handoff | Protocol owner supplies | Desktop consumes, validates, stores and reports |
| --- | --- | --- |
| Locator, access and trust | Stable pack and channel identity, origin and authority binding, trust bootstrap, signer scope and key rotation, and privacy or read-auth rules for supported profiles. Include wrong key, unauthorized audience and changed-origin fixtures. | Validate locator and transport, origin, trust anchor, signer authority, negotiated features and metadata freshness. Retain scoped subscription and trust state, highest accepted versions and known revocations. Keep scoped registry credentials in protected storage. Show origin, publisher and a recovery reason when trust fails. |
| Release and artifact selection | An authenticated channel-to-release mapping, immutable release identity, client/platform variants, required and optional features, full dependency and artifact descriptors or reproducible resolution, provenance and retrieval rules, path and size expectations, permitted setup intent and any represented server compatibility. | Resolve the exact release and dependency closure for this client and chosen options. Validate supported features, source, paths, lengths and digests. Verify bytes before use. Store selected features, active and rollback identities, integrity records and the operation journal. Show compatibility, requested grants, diffs and missing dependencies. |
| Update, recovery and compatibility | Freshness and expiry, withdrawals and rollback policy, expected failure outcomes, fixtures for A → B, rotation, withdrawal, deliberate rollback and incomplete files. Provide an independent reference producer or fixture and expected per-platform results. | Recheck applicable trust before activation and play. Preserve a complete prior generation. Report active, staged, awaiting exit, interrupted, repair, or blocked status and observed transfer/reuse. Classify and surface authorization, trust and availability failures separately. Share reports only by explicit user action or an approved feature. |


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — Sourcing and immutable reuse

### Sourcing and immutable reuse

Fetch game assets, Java, loader libraries and native components from approved sources under client-owned trust rules. Use approved provider metadata, downloads and mirrors with their real terms and per-artifact rights. For a local file with authenticated expected bytes, verify against them. For an ordinary player-selected file, record source and its observed digest and identify the provenance accurately. A computed digest is useful for reuse and later integrity checking. It does not certify who supplied an unknown file.

Resolve required inputs before starting pack-directed setup. Bound transfers, time, concurrency, archive entries and expanded bytes. Stage privately, confine destinations, and reject ambiguous paths, collisions, special files and unsafe links. Check redirect destinations and keep any credentials scoped to authorized recipients. Parse imported metadata and runtime options as data before use. Never give a pack, origin or imported profile the authority to select a host command, grant access or replace the official source policy. Keep approved JDK discovery and test runs under launcher control. Validate user-selected Java, JVM options and advanced workflows so they fit the same sandbox and launch plan. Provide a scoped alternative or record the compatibility gap for behaviors such as arbitrary host hooks.

Deduplicate verified immutable content by digest across vanilla, personal, imported and managed instances. Keep one verified cached copy of each identical mod file. Qualify both download reuse and shared physical storage for immutable content on the default supported install paths on Windows and Linux. Re-establish integrity on cache hits according to the qualified policy. Give the game read-only access to selected files, or use a verified copy-on-write or private copy when software needs to write. A writable hard link can let one instance modify another's inputs. For other filesystems or tools that require private copies, keep download reuse, explain and measure the additional disk cost, and record this as partial storage support. Protect active, staged and rollback references from eviction. Keep saves, settings and other writable content independent per instance. Treat backups and account storage separately from reclaimable content.

Distribution rights are separate from sync ownership and integrity. Confirm approved game downloads and application registration, Java redistribution terms, provider access for each advertised operation, and mod rights for each actual transfer or export. Use an upstream page or permitted local import when a file cannot be supplied. Track obligations for shipped dependencies, helpers and copied source. PortableMC is Apache-2.0 and the inspected XMCL libraries are MIT. Pandora's MIT project includes a Linux syscall allowlist attributed to Apache-2.0 Moby. Review pinned files and Linux helper binaries individually if shipped. Implementing a feature independently is distinct from distributing upstream code or assets. [Launcher reuse research](carbon-mine-desktop-launcher-reuse.md) · [Pandora attribution](https://github.com/Moulberry/PandoraLauncher/blob/2d83d6f22c43e804d9b544e8dc98d49d4874e3af/crates/command/src/unix/linux/bwrap.rs#L397-L398) · [Minecraft EULA](https://www.minecraft.net/en-us/eula) · [CurseForge distribution controls](https://support.curseforge.com/support/solutions/articles/9000207877)


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — Sandbox and credentials

### Sandbox and credentials

A digest identifies expected bytes. A trusted publisher signature authorizes those bytes within its publication scope. Account and registry authentication establish service access. Only the client, player and operating system can enforce local permissions. A signed or player-imported mod can still be hostile. Native isolation shares host kernel and driver surfaces. Explain that game code can write to the instance state it is allowed to use and send data it can read to destinations it is allowed to reach.

- **Contain the first instruction.** Carbon writes its own sandbox. Modrinth's draft is historical feasibility evidence. Assign a distinct local identity and writable root to every independent install or clone. Apply the effective policy before running loader processors, scripts, Java, native helpers and their descendants. Supervise lifecycle, limit inherited handles and environment, scope display/audio access and IPC, and stop cleanly with bounded cleanup. Keep trusted state, the shared cache and other instances outside writable scope. Block an operation before pack execution if required containment cannot be applied or verified.
- **Qualify real platform paths.** Proposed starting points are Windows per-install AppContainer with scoped file grants and process-tree supervision, and Carbon's own policy using bubblewrap on Linux with private namespaces, a minimal filesystem view and limited desktop services. Test actual hardware graphics, windowing, input, playback, approved networking and real loader processes on both OSes. Qualify supported Wayland or private Xwayland paths and applicable OS permissions. Keep host files, broad IPC, capture devices and other instances outside the claimed boundary. [Isolation implementation proposal](../plans/carbon-mine-client-isolation.md)
- **Separate fetching from gameplay network.** The trusted client fetches install inputs. Proposed default is no external game network until a player approves a qualified route such as a selected ordinary or managed server. Allow integrated loopback where scoped to the instance. Revalidate routes as applicable across name resolution, SRV and IPv4/IPv6, and separately qualify LAN, discovery, Realms and mod-specific services. Block unrelated host, private or internet destinations under the approved policy. Revoke grants and clean up broker access on exit. A proxy setting alone cannot enforce the boundary.
- **Protect active sessions.** Use approved Microsoft sign-in in the browser and OS-protected secret storage. Keep browser credentials, registry credentials, refresh tokens and reusable Minecraft bearers outside the game process, pack and logs. A conventional game bearer handed to the JVM or its arguments can be visible to mods in that JVM. Prototype a per-launch broker for minimum session operations with scope, lifetime and revocation. Test real joins, reconnects, secure chat and other supported services with dedicated test accounts. Where compatibility would expose reusable credentials, block that combination. Offline play requires a complete installed profile and provider-compatible local entitlement policy. Explain expiry, reconnect and applicable content trust. Disconnected clients learn about new withdrawals when they can refresh.


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — State, updates and recovery

### State, updates and recovery

- Stage and verify before activation. Write installer output into a private stage without write access to the current generation, shared immutable inputs or live saves. Keep a journal and commit a complete generation atomically while the instance is stopped. Serialize mutations and allow one writable game session per instance. A running instance keeps its current files. Background downloads can stage separately and activation waits for exit.
- Preserve user data across repair, update, failed installation, revocation and app removal. Keep managed defaults, local config, generated state, saves and backups distinguishable. Proposed default is to preserve edits, surface conflicts for review and take a protected, restorable snapshot before an authorized migration. A compatibility check or explicit protected copy is required before an older version may open a migrated world.
- Cancel queued and in-flight operations safely. Keep verified reusable downloads and reconcile partial work after interruption or restart. Repair known inputs without silently removing local additions. Offer a previous complete version where policy and data compatibility permit. Make disk shortage, stale metadata, denied permissions, unentitled play, unavailable files and join refusal actionable. Keep temporary directories and logs bounded.
- A repair or rollback can have a different effect on release files and saves. Tell the player what was restored and offer a separate save restoration or export step. Use an explicit, confirmed removal flow for saves or complete data deletion.


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — Packaging, diagnostics and privacy

## Packaging, diagnostics and privacy

Provide signed Windows installers and verifiable Linux packages for the configurations in the support matrix. Document desktop/runtime prerequisites, install-time provisioning and standard-user play. Keep launcher updates signed under an app update trust root, independent of pack trust. Test upgrades, invalid or interrupted updates, local state migrations and a supported recovery path on both platforms. Uninstall defaults to retaining instance data and saves in documented per-user locations. Give players an export and confirmed full-removal path. Remove credentials, registrations and sandbox or helper state when appropriate and verify other launchers and unrelated files remain untouched.

Record bounded local logs for download, resolution, install, sandbox, game, session and app update phases. Provide a live view, phase and error code, selected version and optional diagnostic export. Keep tokens, signed URLs, local secrets and identifiers out of diagnostics, including untrusted process and crash output. Let the player preview the content before sharing. Proposed default is local diagnostics with no background telemetry. Account removal clears locally stored credentials and active session access, with provider-side revocation where supported.


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — Pre-implementation discovery and build handoff

## Pre-implementation discovery and build handoff

M0 starts with two research tracks. Finish the evidence and decisions needed for the first slice before building it. Keep the longer-term feature inventory and briefs open for later milestones.

1. **Survey the launcher landscape.** Use the official Minecraft Launcher's installations and accounts as a baseline, Prism for configurable instances and migration, Modrinth App for content and shared instances, XMCL for discovery and instance tools, and Pandora for native execution and cache ideas. Read first-party docs and release notes, then run the relevant released workflows on Windows and Linux where possible. Use tagged source for behavior the docs leave unclear. Record the exact version or revision, dated source, observed steps, platform, limitations and maturity (such as documented, observed on a released build, preview, or draft). An unresolved question stays **unknown** even when a similar workflow exists elsewhere. Add other representative launchers iteratively when a new workflow or user population warrants comparison. [Launcher reuse research](carbon-mine-desktop-launcher-reuse.md) · [Feature parity and quality-of-life decisions](#feature-parity-and-quality-of-life-decisions)
2. **Specify Carbon's own features.** For each proposed slice item, write a short feature brief that a builder can act on. Include the player task, intended behavior and scope, alternatives and rationale, data and trust boundaries, relevant UI states and recovery, dependencies and owning contracts, and reproducible positive and negative acceptance fixtures. Include standalone and managed implications where they differ. Record open platform questions as a proposed experiment with a pass/fail check. For managed release behavior, link the sync owner's versioned contract or identify the exact missing handoff. Keep the registry proposal and any provisional fixtures identified as such.

**Build handoff for a single implementation pass.** Supply links to the approved feature briefs, versioned comparison and adoption records, the chosen initial support and dependency matrix, and an ordered set of slice tasks. Include sketches with shared design references, the owned contracts and fixture versions, reproducible setup and verification steps for both desktops, expected outputs, and outstanding decisions with owners. State the slice's entry point, observable completion and scope limits. Identify where a controlled fixture is authorized and where live provider, native behavior or protocol evidence is required.

**Worked example · Cross-instance deduplication.** The brief starts with the accepted requirement and a player who installs two instances with the same immutable mod files. Compare a read-only shared view and copy-on-write on the default target filesystems. Identify how private copies affect reported disk use on other paths. Supply exact-repeat and overlapping fixtures that cover both imports and managed sources. On Windows and Linux, record downloaded payload and allocated bytes, confirm the second instance reuses identical inputs, and verify that writing its config or save cannot affect the first instance or shared blob. Repeat with a corrupt cache, interrupted update and eviction while an instance still holds a reference. Release evidence must show both savings and isolation. The protocol owner supplies artifact identity for the managed fixture. Standalone fixtures can exercise the same store without that dependency. [Measurement plan](#measurement-plan)

**Readiness to code.** Start an agreed slice when its user path and failure behavior are settled, its inputs or sanctioned stubs exist, and a reviewer can run its success and failure checks from the handoff. A platform or account unknown with a defined safe experiment can start a targeted spike. A missing dependency blocks only the work that needs it. An unresolved trust, credential or data-safety question blocks a shipping claim for the affected workflow. Longer-tail discovery proceeds alongside a ready slice. When new evidence arrives, record the user benefit, source, impact on scope and acceptance. The product owner can then accept it into the current slice, schedule it later or decline it with rationale. Update the handoff and tests when an accepted decision changes implementation.

**Implementation.** Build in `carbon-desktop` with one accountable lead and tested, reversible stages. The [Carbon Desktop implementation kickoff](../plans/carbon-desktop-implementation-kickoff.md) defines worker assignments, build stages, manual review and app presentation. Make local development commits there and keep the agent index, architecture decisions, design-system governance and verified runbooks current at each relevant checkpoint. Use the local commit and OS to identify the candidate. Release versioning and publication are separate from this first build.


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — Development milestones and exit criteria

## Development milestones and exit criteria

The past Windows AppContainer pilot ran an offline vanilla demo with limited file, process and loopback checks. Audio and smoothness were user observations. Linux evidence covers WSL2 filesystem and child checks. Native Linux gameplay and complete protected loader and session paths still need qualification. The engine survey verified interfaces and source paths. Complete launcher behavior remains to be demonstrated. [Windows pilot](carbon-mine-registry-and-client-feasibility.md#native-windows-pilot-results) · [Linux pilot](carbon-mine-registry-and-client-feasibility.md#linux-filesystem-pilot) · [Launcher engine comparison](carbon-mine-desktop-launcher-reuse.md#prototype-decision)

| Milestone | Work and dependency | Exit evidence |
| --- | --- | --- |
| **M0 · Establish the launcher baseline and contracts** | Run both discovery tracks and the dedicated UX and layout study. Choose initial game, Java, loader and import fixtures and two native desktop baselines. Audit Carbon foundations, choose the concrete seed revision, and take distinct layout alternatives to the product owner. Start account and provider access checks and agree on protocol fixtures in parallel. | Review the first build handoff against the scoped readiness test. Record the workflow inventory, feature briefs, approved UI direction, design source revision, initial test and provider access plans, and the shared input model separating a local profile from a verified managed release. |
| **M1 · De-risk execution, native gameplay and sessions** | Prototype Carbon's runner and check host-observed containment on both OSes with a loader processor, benign child and native gameplay. Prototype scoped game sessions as provider access permits. Compare optional adapter paths against the same trust and command constraints. | Effective file, child, network and credential boundaries, real window/input/playback/graphics evidence and refusal before pack execution when policy cannot apply. Record unresolved online access, loader and platform limits. |
| **S1 · Standalone end-to-end alpha** | Seed the Desktop-owned design system copy and package the Svelte/Tauri UI on both OSes. From a fresh install with Carbon endpoints disabled, use the approved account path and create a vanilla instance, install managed Java and launch to a native window. Create a second instance from a different supported version or a local profile and exercise clone and repair. Depends on tested runner and entitlement paths. | Play, save, reopen and recover a world. Verify search/select, independent settings and the play path without Carbon infrastructure. Capture wide and narrow views and compare keyboard-only journeys with the reviewed layouts. Verify the local design copy is complete and record additions. Exercise an entitled ordinary multiplayer join before qualifying the standalone online path. Carry parity and service gaps forward explicitly. |
| **S2 · Initial supported general-purpose launcher** | Build on S1 with the core account, multiplayer, version, runtime, modded content, discovery, migration, export and recovery journeys in the workflow table. Ship the qualified set and publish remaining gaps. | Both OSes pass the standalone release gate below with a representative real modpack and an eligible catalog and import path. Confirm app updates, restore and diagnostics. Broader parity work continues from the checked backlog. |
| **C1 · First Carbon-managed slice** | In parallel with standalone breadth after S1's shared install and launch seam works, consume signed A and B fixtures from an independently hosted development registry. Reuse the normal library, setup, cache and play paths. Depends on the protocol workstream's reference artifacts and expected outcomes. | Install A, play, stage B with reuse, interrupt and relaunch A under current policy, then apply B with personal data intact. Exercise bad file, wrong trust, unsupported release, denied isolation and revocation fixtures on both OSes. |
| **C2 · Managed release qualification** | A community maintainer publishes A then B on an independent registry. Players review, update and join a real matching server. Qualify private profiles or Panel publishing only if selected. Depends on C1 and the relevant S2 account, gameplay and recovery paths. | Both packaged OS builds pass the managed release gate below. An independent maintainer and players complete publication, join, update and recovery. Record successes, time, failure reasons and support needs across two releases. Enable and advertise the capability once qualified. |
| **S3 · Close and expand parity gaps** | Revisit the benchmark backlog each release. Add supported loader/version families, providers, imports, content controls, migration, network and advanced workflows by player need and feasibility. | Each change adds repeatable evidence, updates the support matrix and records unresolved gaps or service restrictions. Run both standalone and managed regressions when shared paths change. |

**Launch adapter decision by S1.** PortableMC is a natural Rust spike. Its inspected Forge path starts processor Java directly, so require a controlled execution hook or separately prepared qualified loader plan. XMCL's inspected modern Forge workflow can take controlled download and Java execution callbacks. Audit metadata resolution and other install paths and measure a separately packaged Node runtime if used. A narrow in-house implementation can compete by passing the same fixtures and maintenance test. Compare cold/warm packaged startup, process and storage footprint, verified behavior across a version change and the patches required. Pandora is a native implementation and feature reference, and Prism is a behavior and interoperability reference. [Library comparison](carbon-mine-desktop-launcher-reuse.md#candidates-for-a-carbon-owned-ui)


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — Qualification and release gates

## Qualification and release gates

| Gate | Evidence required on both packaged target platforms |
| --- | --- |
| **Standalone launcher** | With Carbon endpoints disabled and no subscription, clean install, sign in and select accounts, launch current and representative older/snapshot versions under the support matrix, create and restore a world, and join an ordinary online-mode server. Create and clone settings independently, use authorized discovery and a local import, install and play a representative modpack, export or migrate a profile, and recover after failure and offline transitions. Confirm the documented support and gap status for each workflow. |
| **Carbon-managed play** | With a standalone library already populated, subscribe from an independent registry without Panel, verify trust and release selection, do an initial install and real authenticated server join. Stage A → B with reusable bytes, preserve personal changes and world data, handle rejected grants, interruption and missing files, and complete the offered update or authorized rollback. Test scope and key rotation, withdrawals and refusal cases. Ordinary profiles still play during a registry outage. |
| **Containment and account safety** | Use harmless host-observed fixtures for bootstrap, loader processors, scripts, representative native helpers and descendants. Exercise two instances, allowed writes and access denials for other instances, cache, backups, device access, host routes and secrets. Confirm no execution when isolation fails and no reusable credentials exposed in process inputs or diagnostics. Include personal, locally imported and managed content. |
| **Deduplication, data and recovery** | Measure download and physical disk reuse across standalone and managed installs on the qualified default storage paths. Verify that per-instance config and saves stay independent. Exercise corrupt files, unsafe paths, unsupported formats, concurrent operations, low disk, lost network and restarts at staging and commit boundaries. Observe a complete old or new generation and intact user data. Verify a round-trip pack/profile from independent tools, managed selection and declared differences, backup restore, update deferral during play, and app update and removal with data retained. |
| **Desktop UI** | Compare packaged screens with the reviewed visual direction and the versioned Desktop design examples. Capture Library, instance detail, Discover, review, progress and Play in both themes at wide and minimum window sizes with enlarged text and representative scaling. Test keyboard-only first use, content changes, Cancel and retry. Check screen-reader names, order, focus return and announcements, and native windows and pickers. Report applicable WCAG checks, deviations, revisions and unverified conditions by desktop environment. |
| **Native gameplay and distribution** | Test representative integrated, discrete and relevant hybrid GPU systems and the qualified OS, compositor, graphics API, Java and loader categories. Check native renderer, fullscreen, focus, relative input, sleep/wake, playback and supported network routes. Verify signed packages, normal install and recovery, known support limits, approved account/provider access, reviewed distribution inventory and maintenance paths for shipped helpers. |

Use CI fixtures for parsers, policy decisions, cache transactions and UI states. Use physical systems for native gameplay, isolation, account and desktop gates. Attach build, OS, WebView, compositor, filesystem, GPU/driver, runtime, game and pack identities and fixture revisions to the results. A release is eligible when the relevant gate passes on both supported OSes and the supporting safety and packaging gates pass for the claimed matrix. Resolve any weakness that exposes reusable secrets, executes code without claimed isolation, activates unverified inputs or silently loses data before advertising affected workflows.

At the first runnable development checkpoint, open and present the actual app to the product owner on the available review desktop. Walk through the library at two sizes, standalone Play, content import and reuse, and available managed or local recovery. Say which inputs are live and which use fixtures. Record observed behavior, outstanding native checks and the owner's feedback and further instructions for the next iteration. [Guided presentation](../plans/carbon-desktop-implementation-kickoff.md#5-present-the-app-and-take-further-instructions)


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — Measurement plan

### Measurement plan

The figures are **illustrative pilot budgets**. Set final thresholds after M1 and S1 baselines and before release qualification. Measure native Windows and Linux release packages and include webviews and helpers in launcher figures. Measure the JVM separately. On matched fixtures report test setup, failures, repeated runs and p50/p95 where applicable.

| Workload | Initial measurement and comparison |
| --- | --- |
| Everyday use | Observe first vanilla Play, opening a known instance, moving a real launcher profile, resolving a mod update and recovering from an error. Record task completion, time to playable, missteps and help requests. Compare with the player's current launcher. For managed play, track maintainer time per release, completed joins, missed or failed updates and support requests over two release cycles. |
| Progressive reuse | Use an illustrative 1 GiB pack across a fresh install, exact repeat, a different instance with 80% overlap, and an update with 95% unchanged bytes. Healthy warm cases should fetch zero duplicate artifact payload, about 20% for the overlapping selection and about 5% for the small update, excluding metadata and new runtimes. Repeat across personal and managed inputs and check corrupt-cache and concurrent download cases. |
| Disk and interruption | Compare logical bytes, physical allocation per new instance, unique cache size, staging peak, rollback and backups and reclaimed bytes. A qualified read-only or copy-on-write path should add at most 10% of immutable allocation for an exact repeat in the pilot. Measure private-copy fallback separately. Check that cancellation leaves bounded partial data and releases and saves remain recoverable. |
| Library, startup and footprint | Use 100 mixed personal and managed instances, a 5,000-file fixture and two concurrent jobs on a lower-tier SSD system. Start with p95 search and selection feedback under 100 ms and visible Cancel acknowledgment under one second. Measure actual cancellation time separately. Compare initial budgets of 3 seconds to a cold interactive library, 1 second warm, 300 MiB launcher idle and 450 MiB peak sync memory. Track idle CPU, packaged size, repeated job memory growth and Play-to-window latency. |
| Gameplay | Compare protected and ordinary native play with the same pack, seed, hardware and settings. For a warm 1080p workload reaching native 60 FPS, start with at least 90% of native displayed throughput, p95 frame intervals within 20% of native and median extra input latency within one 60 Hz refresh. Inspect p99, repeated frames, loading and audio glitches separately. Establish distinct baselines for slower hardware and higher resolutions. [Feasibility measurement design](carbon-mine-registry-and-client-feasibility.md#experiments-that-decide-whether-to-ship) |


---

# Source: docs/research/carbon-desktop-requirements-and-development-plan.md — Material assumptions and open decisions

## Material assumptions and open decisions

| Decision or dependency | How and when to resolve it |
| --- | --- |
| Initial supported combinations and pace of parity expansion | At M0 choose examples of current, legacy and snapshot versions, representative loader families, formats and profiles using actual migrations. By S2 publish the tested combinations, partially supported use cases and next prioritized gaps. Revisit after each release and benchmark update. |
| Optional quality-of-life adoption and one-shot scope | At M0 review comparison evidence and accept the first slice's feature briefs and fixture checks. Keep unverified findings and longer-tail work visible. By S2, record each reviewed adoption decision separately from shipping evidence. |
| Service and content access, offline policy and account protection | Start provider and approval checks at M0. Prove entitled local use and safe online session handling during M1 and S1. By S2 confirm authorized providers and operations, offline expiry, account lifecycle, and safe limits for alternate services. Block combinations that require unsafe token handling or unavailable provider access. |
| Native sandbox, adapter and product extensions | Use M1 processor and graphics evidence and choose an adapter by S1. Test Windows and Linux launch supervision and game networking before S2/C2. Qualify more combinations in S3. Track scoped alternatives for custom hooks and other advanced jobs. |
| Interchange fidelity and managed interoperability | Test profile import, pack export and source availability before S2. Obtain the protocol contract and producer/consumer fixtures by C1. Prove independent publication and integrate private access, invitations or Panel publishing only after their C2 scope and verification are agreed. |
| Config conflicts, backups and player agency | Test personal additions and state changes in S1 and C1. Set seed, conflict and rollback policies before S2/C2 with real config, world migration and restore examples. Confirm an allowed exit or personal-copy path for managed users. |
| Desktop layout, packaging and performance | Decide layout direction with the owner at M0 and refine window size, density and Desktop patterns from S1/S2 captures and walkthroughs. Confirm supported desktops, packages, helper maintenance and final budgets before release. Maintain the same phase and recovery feedback across both paths. |

The plan assumes the first qualified matrix can be small while the launcher grows toward broad parity. The engine, exact loader and version coverage, provider and migration support, offline/session policy, managed protocol profile, Linux packaging and measured performance thresholds remain open at the gates above. The standalone and managed journeys must each demonstrate their own release evidence.


---

# Source: docs/research/carbon-mine-registry-and-client-feasibility.md

<!-- SPDX-License-Identifier: MPL-2.0 -->

# carbonmine — a self-hosted modpack registry and a protected desktop client

Research brief, 26 November 2026. Target platforms are Windows and desktop Linux. The player can run single-player locally or connect to a multiplayer server. The registry publishes content over HTTPS and can be hosted independently of both a game server and Carbon Panel. The conclusions below are design recommendations. Local evidence covers the WSL2 graphics lab, a native Windows AppContainer pilot with a demo world, and Linux filesystem checks with upstream bubblewrap under WSL2.


---

# Source: docs/research/carbon-mine-registry-and-client-feasibility.md — Product decision

## Product decision

**Build a small interoperable registry and two native runner prototypes. Make broader development conditional on real packs passing both the containment and gameplay tests.** The distinctive offer is that a community can publish *exactly what the player is asked to install*, using infrastructure it controls, and a compatible client independently limits what **all** that code can do. A KubeJS script, Forge installer, arbitrary bootstrap executable, JNI library or subprocess may run from the first pack-supplied instruction, inside the selected boundary. The publisher cannot use the protocol to run a hook in the launcher, change the isolation policy, or gain authority over the player's machine. A client can import an existing pack if its requirements can be represented. A clean refusal should identify which requirement conflicts.

Packwiz already distributes a modpack from static HTTP hosting. AutoModpack cautions that a server can deliver harmful executables and recommends Pandora or a Linux Flatpak. Pandora has native implementations on both target systems. VoxelSprout is testing native sandboxes and documents a brokered Minecraft session. Modrinth ships much of the player-facing sync workflow and is separately developing sandbox support. [Packwiz publishing](https://packwiz.infra.link/tutorials/installing/packwiz-installer/) · [AutoModpack](https://github.com/Skidamek/AutoModpack) · [Pandora](https://github.com/Moulberry/PandoraLauncher) · [VoxelSprout](https://voxelsprout.com/launcher/wiki/sandbox-and-privacy) · [Modrinth Shared Instances](https://modrinth.com/news/article/shared-instances/) · [Modrinth sandbox proposal](https://github.com/modrinth/code/pull/7758)

**Qualify Windows AppContainer first, with one OS sandbox identity per installed Minecraft instance. Follow with Linux bubblewrap under the same registry and permissions contract.** The client assigns a fresh local instance ID on every independent install or clone, including two installs of the same pack. Publisher and pack IDs never determine the OS sandbox identity. Updating an existing instance retains its ID, saves and current grants. Any wider access requires a fresh user grant. The game can use a native GPU driver and create an ordinary window. Avoiding the VM presentation path removes a known source of cost from the first experiment. These native mechanisms share the host kernel, windowing and graphics stack. A hardware VM is a distinct higher-isolation option if its guest, virtual devices, graphics backend and host bridges can be qualified. Every mode must state its boundary, protect sign-in and preserve instance data. A failed or unavailable boundary must stop the launch or offer the user a separately qualified protected option. [Microsoft AppContainer model](https://learn.microsoft.com/en-us/windows/win32/secauthz/appcontainer-isolation) · [Bubblewrap security model](https://github.com/containers/bubblewrap) · [QEMU security support and device scope](https://www.qemu.org/docs/master/system/security.html)


---

# Source: docs/research/carbon-mine-registry-and-client-feasibility.md — What Modrinth already does with sync

## What Modrinth already does with sync

* **Shared Instances.** An owner invites players and pushes changes. Players preview the content at acceptance and can review updates when they next play. The app highlights files unavailable on Modrinth, distinguishes owner-managed content from player additions and warns that private shares receive different moderation from published projects. App 0.22.0 lets the owner select files anywhere in the instance, marks executable file types ineligible for upload and skips files a recipient already has. That saves repeated transfers. A mod JAR can still execute code once loaded. An executable-file filter and a review screen therefore answer different questions from runtime containment. [Sharing and review workflow](https://modrinth.com/news/article/shared-instances/) · [0.22.0 file handling](https://modrinth.com/news/changelog/app/0.22.0)
* **Server Projects.** An operator can list their server and declare vanilla compatibility or specify a published or uploaded modpack. The Modrinth App creates a linked instance. Players can add client-side mods, and must accept a new required version before launching the linked instance again. Publishing a Server Project is distinct from buying Modrinth game-server hosting. The project's announcement describes specifying a minimum set of required mods as a possible future model; its documented launch model uses a required pack for modded servers. [Server Projects and linked-instance rules](https://modrinth.com/news/article/introducing-server-projects/)
* **Modrinth Hosting.** Its hosting panel lets operators select content for the server, players or both, invite players, and push changes to managed player instances. Other launchers can import an exported player-content `.mrpack`. That is a portable snapshot of the release. The announcement documents ongoing updates through the linked Modrinth instance; it does not establish a public subscription interface that any registry operator and launcher can implement. [Hosting player sync and export](https://modrinth.com/news/article/server-play/)
* **Runtime containment is active engineering work.** Modrinth's sandbox pull request and Prism's proposed integration were both unmerged drafts when checked. Prism's patch initializes sandboxing off and network access on, and configures one fixed Windows AppContainer name, `PrismLauncherSandbox`, for instances. Its author identifies local hardcoded paths and incomplete behavior. These are implementation comparisons, not evidence about defaults in a released Modrinth or Prism client. [Modrinth sandbox draft](https://github.com/modrinth/code/pull/7758) · [Prism integration draft](https://github.com/PrismLauncher/PrismLauncher/pull/6440) · [Prism proposed settings and profile](https://github.com/PrismLauncher/PrismLauncher/pull/6440/files)

**The competitive test for Carbon is whether an independent client can subscribe to an independent registry, enforce the same bounded installation and update rules, then run arbitrary pack code under a verified per-instance policy.** Invitations, file previews, selective updates, client-side additions and bandwidth savings are already practical expectations. Test whether operators and players value the extra control enough to adopt another client, and whether existing launchers would implement the protocol.


---

# Source: docs/research/carbon-mine-registry-and-client-feasibility.md — Where the protocol creates value

## Where the protocol creates value

A validly signed pack may deliberately contain hostile code. The digest tells the client which bytes it received. The publisher signature tells it who authorized those bytes. The trusted client determines the local permissions, the owner of the player's saves determines what persists, and the operating system enforces the selected boundary. TUF addresses distribution and update attacks such as replaced content, rollback, freeze and repository-key compromise within its trust assumptions. It does not review mod behavior. [TUF security model](https://theupdateframework.io/docs/security/) · [TUF specification](https://theupdateframework.github.io/specification/latest/)

| Party | Powers to grant | Powers to reserve |
| --- | --- | --- |
| Registry operator | Serve signed public metadata and artifacts, mirror authorized content, authenticate private subscriptions. A static host can serve the read-only public protocol. | No command channel to the player and no decision on host permissions. A registry login is separate from Microsoft sign-in, publisher signing and control of a game server. |
| Publisher | Describe a version, immutable content, supported OS/architecture, required game/loader/JVM versions, optional features, runtime entry points and requested capabilities. Delegate publication to a given pack or namespace. | Cannot select a host interpreter, write to a host path, install a driver, grant a permission, redefine an official download origin or replace Carbon's trusted runner. |
| Trusted client and OS broker | Validate and stage bytes, choose a compatible protected runner, resolve trusted components, obtain user grants, launch and supervise the instance, commit or roll back the selected release. | Keep credentials, trust metadata, signing keys, installer/updater and other instances outside pack access. Never run downloaded setup code to *discover* the policy needed to contain it. |
| Pack process tree | Execute Java, scripts, native helpers and pack installers using the selected host-compatible ABI or supported guest environment. Write only to its allotted instance state and use approved channels. | Same boundaries apply to installers, subprocesses and the game. Arbitrary native code implies that paths, extensions and Java class-level restrictions cannot enforce containment. |


---

# Source: docs/research/carbon-mine-registry-and-client-feasibility.md — A minimal read protocol and content profile

### A minimal read protocol and content profile

1. **Subscribe and establish trust.** Import an HTTPS registry locator plus an independently authenticated root or fingerprint. A user-entered fingerprint, trusted publisher invitation or previously installed trust anchor can do this. First-contact trust without independent confirmation needs a visible trust decision. Keep registry scope, TLS, read credentials, publisher keys and the application's own update root separate. A leaked private-registry token should grant at most its published read scope.
2. **Resolve a release.** Use TUF root, timestamp, snapshot and delegated targets to authenticate a pack/channel index and an immutable version-manifest target. A channel can move. A release resolves to a target digest, dependency closure and explicit per-platform variants. Name semantic pack versions separately from monotonically increasing metadata versions. Use existing TUF client libraries and standard serialized metadata. Define the pack manifest's version, required versus optional fields, duplicate-key rejection, role vocabulary and compatibility rules. Unknown required features fail closed. An OCI registry can optionally store the blobs, but a static HTTP directory should also pass the same read fixtures. [TUF specification](https://theupdateframework.github.io/specification/latest/) · [OCI Distribution Specification](https://github.com/opencontainers/distribution-spec/blob/main/spec.md)
3. **Describe every downloadable input.** Each entry needs a role, destination *inside* the instance, length, a strong digest such as SHA-256 or SHA-512, platform/side selectors, source/provenance and authorized retrieval method. Roles can include mods and nested mods, configs, resources, shaders, pack scripts, loader/installers and native helpers. Payload bytes are unrestricted within those roles. Assign bootstrap entry points to an instance-relative file plus an argument array or a runtime supplied inside the sandbox. Keep the host manifest declarative. A file labelled as config or artwork is still untrusted. Nested archives and embedded code inherit the same boundary. [Modrinth file, environment and override model](https://support.modrinth.com/en/articles/8802351-modrinth-modpack-format-mrpack) · [KubeJS script folders](https://kubejs.com/wiki/tutorials/getting-started)
4. **Resolve the full transfer before executing.** Apply this rule to transitive loader libraries, native classifiers, nested downloads, optional selections, mod-installed updates and any executable bootstrap. Pin official game/runtimes through a client-controlled resolver, independently of registry content. The host fetcher accepts only allowed origins or a validated local user import, enforces origin and size limits across redirects, verifies lengths/digests and can provide a read-only artifact cache inside the boundary. For dynamically downloading installers, proxy approved immutable artifacts or stage them ahead of time. An undisclosed download blocks the reproducible install with its missing dependency identified. The pack may generate and execute new code *inside* the instance. A running game with an approved network connection can receive arbitrary application data over that connection. Promise control over installation transfers and permitted destinations, never complete knowledge of the contents of an allowed gameplay stream.
5. **Install transactionally.** Stream to private staging, cap file count, individual/total bytes, expanded bytes, nested depth and time, and check free disk for both install and rollback. Specify one portable, relative path form. Reject ambiguous or colliding names after normalization and case-folding, absolute/parent paths, drive/UNC/alternate streams, device names, symlinks, hard links, reparse points and overwrites outside the destination. Keep mutable working data separate from the trusted staging tree. Use an atomic release pointer and a transaction lock. The last verified install should survive a crash, disk-full condition or concurrent update. Verify a cache hit before trusting it. Never grant the game write access to a deduplicated cache shared with another profile.
6. **Define revocation and offline operation.** Support publisher-key rotation, target withdrawal, expiry and separately authenticated blocked-digest advisories. Retain the last trusted metadata version to reject stale or mixed updates. A security rollback publishes a *new* signed channel revision pointing at a known-good artifact and honors the blocklist. Specify separately whether and for how long an installed last-verified release can launch offline. A disconnected client cannot know about a new revocation. On reconnect, enforce the current policy before a new launch. Do not delete a player's worlds when a release is revoked. [TUF update workflow](https://theupdateframework.github.io/specification/latest/)

**Example pull.** A plain HTTPS server can expose TUF's conventional metadata paths, with the signed targets naming a channel index, immutable release manifests and content blobs. A client subscribed to `example.org/packs/skyblock` first authenticates fresh metadata and resolves `stable` to release 12's digest. It chooses the Linux or Windows helper declared in release 12, downloads the exact referenced bytes and reports the total before installation. A local preference such as “allow this multiplayer server” lives outside those documents. A static-server implementation and a Carbon Panel adapter should serve the same target objects and pass the same fixtures. [TUF specification](https://theupdateframework.github.io/specification/latest/)

**Reuse existing formats at the edge.** An `.mrpack` carries pinned file hashes and URLs, game/loader dependencies, client/server selection and embedded override trees. Verify the enclosing archive, enumerate the effective overrides and resolve origins before generating the protected release. Packwiz already links `pack.toml`, its hashed index and metafiles, supports side-specific content and can be self-hosted. Its common prelaunch installer flow should become client-controlled resolution or an **in-boundary** bootstrap. Preserve overrides and scripts when representable, and explain unsupported resolution or permissions. Carbon Panel already serves raw packwiz data, supports pack import and exports mrpack, CurseForge and packwiz ZIP. An adapter could publish a verified immutable snapshot from Modpack Studio without making Panel a registry dependency. The repository code provides a starting point for the publisher, with client enforcement and TUF publication still to build. [Modrinth format](https://support.modrinth.com/en/articles/8802351-modrinth-modpack-format-mrpack) · [Packwiz index](https://packwiz.infra.link/reference/pack-format/index-toml/) · [Packwiz install workflow](https://packwiz.infra.link/tutorials/installing/packwiz-installer/) · [Carbon Panel pack export](../../internal/packwiz/packwiz.go) · [Carbon Panel pack handlers](../../internal/rpc/handlers/packwiz.go)

**Distribution rights affect reproducibility.** Preserve origin, upstream version IDs and license information. For a mod with third-party distribution disabled, use the provider-authorized retrieval or manual import when permitted, verify the expected digest and report a missing artifact when it cannot lawfully be supplied. Do not equate an observed download URL with redistribution rights. Obtain the player's entitled Minecraft assets through approved sources. Distribute the registry, client and permitted mods independently of Mojang's game binaries. Confirm third-party authentication registration and terms before committing to a bundled launch flow. [CurseForge distribution controls](https://support.curseforge.com/en/support/solutions/articles/9000207877) · [CurseForge pack export rules](https://support.curseforge.com/support/solutions/articles/9000197908) · [Minecraft EULA](https://www.minecraft.net/en-us/eula) · [Minecraft Java support, including application review](https://help.minecraft.net/hc/en-us/sections/44460521913485)


---

# Source: docs/research/carbon-mine-registry-and-client-feasibility.md — Windows — launch the entire process tree in an AppContainer

### Windows — launch the entire process tree in an AppContainer

The trusted launcher creates a per-instance AppContainer profile/SID, supplies an explicit capability list via process startup attributes and launches the installer or game there. Microsoft documents this for unpackaged Win32 processes and documents LPAC as the tighter option that opts out of broad access granted to All Application Packages. Give the instance identity read/execute access to its selected JRE and immutable files, and write access to its private work/save directories. Use a supervised job without breakaway, explicit handle inheritance, a clean environment, validated IPC and resource limits. Start with the narrowest working capabilities and verify *effective* child tokens and access. Windows also offers a separately documented **preview** packaged Win32 isolation workflow on Windows 11 24H2 or newer. Ordinary MSIX packaging can run a desktop process at normal trust. Microsoft's newer MXC interface may reduce policy plumbing, subject to backend/build-specific controls and equivalent gaming tests. [Unpackaged AppContainer and LPAC](https://learn.microsoft.com/en-us/windows/win32/secauthz/implementing-an-appcontainer) · [Win32 isolation preview](https://learn.microsoft.com/en-us/windows/win32/secauthz/app-isolation-overview) · [MSIX process models](https://learn.microsoft.com/en-us/windows/msix/msix-containerization-overview) · [Job objects](https://learn.microsoft.com/en-us/windows/win32/procthread/job-objects) · [MXC backend support](https://learn.microsoft.com/en-us/windows/apps/develop/mxc/platform-support)

Let the sandboxed game's GLFW or SDL create the Windows game window and render to the vendor GL/Vulkan driver. Verify JVM JIT, LWJGL/JNI extraction, child loaders, OpenAL audio output, keyboard layouts, fullscreen and raw/relative mouse against each supported driver. Pandora's implementation specifically grants its AppContainer `WINSTA_WRITEATTRIBUTES` for cursor clipping and positioning. That is a concrete interoperability cost. Reproduce the minimum needed, scope grants to the instance and test what those grants also enable. Check clipboard, cross-window capture/input, record/loopback audio, shell/URI activation, inherited file and IPC handles, COM and named pipes in the real profile. Broker operations must be narrow and authenticated. Separate the privileged setup service, if needed, from game-facing code. If a necessary GPU/window grant exposes unacceptable host data on a supported build, restrict that profile or use a qualified VM. [Pandora's Windows implementation](https://github.com/Moulberry/PandoraLauncher/blob/2d83d6f22c43e804d9b544e8dc98d49d4874e3af/crates/command/src/windows/appcontainer.rs) · [AppContainer device and window isolation](https://learn.microsoft.com/en-us/windows/win32/secauthz/appcontainer-isolation)


---

# Source: docs/research/carbon-mine-registry-and-client-feasibility.md — Linux — give each launch a private filesystem and display

### Linux — give each launch a private filesystem and display

Build a game-specific bubblewrap profile, or an equivalently constrained child sandbox created through Flatpak. A Flatpak containing both the launcher and game can share app-private files, tokens and sockets unless the child is isolated again. Start with a minimal root, read-only runtime, private home and temporary directories, separate mount, PID and network namespaces, no unnecessary capabilities, a compatible seccomp policy and resource limits. Pass only the tested graphics devices and driver libraries. Qualify distributions that restrict unprivileged user namespaces and check the actual installed sandbox policy. Bubblewrap deliberately leaves the policy to its caller. [Bubblewrap](https://github.com/containers/bubblewrap) · [Flatpak sandbox permissions](https://docs.flatpak.org/en/latest/sandbox-permissions.html) · [Flatpak child sandbox and overrides](https://docs.flatpak.org/en/latest/flatpak-command-reference.html)

Present the game using a restricted Wayland connection or a nested game compositor exporting one normal host window. Give legacy X11 clients a **private per-instance Xwayland**, no host Xauthority, no shared X socket, and no access to other X clients via abstract Unix sockets. Valve's nested gamescope provides the personal Xwayland/display precedent. Pandora's Linux implementation binds an X socket and Xauthority when present, illustrating the difference between UI compatibility and separation from other desktop clients. Isolate the game from the session/system bus, desktop portals that grant unintended access, agent sockets and the host runtime directory. Accept save imports/exports only through an explicit, narrow user-selected operation. Verify clipboard isolation, monitor reconfiguration, changing focus, alt-tab, relative pointer lock and multi-monitor DPI on the target compositors. [Gamescope](https://github.com/ValveSoftware/gamescope) · [Xwayland architecture](https://wayland.freedesktop.org/docs/book/Xwayland.html) · [Pandora's Linux implementation](https://github.com/Moulberry/PandoraLauncher/blob/2d83d6f22c43e804d9b544e8dc98d49d4874e3af/crates/command/src/unix/linux/bwrap.rs) · [Flatpak permissions](https://docs.flatpak.org/en/latest/sandbox-permissions.html)

For sound, provide a playback-only broker or a restricted PipeWire connection with a verified sink-only policy. Flatpak describes its broad PulseAudio permission as including microphone input and other sound devices. Prove that the game cannot enumerate or capture microphones, desktop monitor audio or screens unless the player expressly grants the relevant capability. Test hot-plug and default-device changes. Render nodes expose the GPU driver to the process. A Linux kernel/driver compromise remains inside the native runner's threat model. [Flatpak sound and graphics permissions](https://docs.flatpak.org/en/latest/sandbox-permissions.html) · [XDG portal and PipeWire access control](https://flatpak.github.io/xdg-desktop-portal/docs/pipewire.html)


---

# Source: docs/research/carbon-mine-registry-and-client-feasibility.md — Sessions, network and persistent data

### Sessions, network and persistent data

* **Identity.** Perform Microsoft authentication and entitlement checks in the trusted client using its own registered application and platform-protected secret storage. Keep refresh tokens, browser cookies, launcher account files, service tokens and signing secrets out of the pack environment, command logs and crash uploads. A conventional Minecraft bearer handed to the game can be read and used by a mod in the same JVM, including inside a VM. Prototype a dummy session value and narrow per-launch broker, with typed provider operations, bound instance, expiry, destination/connection authorization and rate limits. Validate licensed single-player, online-mode join, reconnect, profiles, secure chat and supported versions/loaders. Treat Realms and mods that call different auth services as explicit compatibility cases. VoxelSprout describes a four-provider proxy with denied account changes and unavailable Realms, and says Windows/Linux are still under test. An authorized malicious game can still use permitted operations during its session. Never silently give it the reusable token to recover compatibility. [Modrinth authentication stages](https://support.modrinth.com/en/articles/9038231-minecraft-sign-in-issues) · [VoxelSprout's documented tradeoffs](https://voxelsprout.com/launcher/wiki/sandbox-and-privacy)
* **Network.** Separate trusted installation fetches from the game. Offline launch can use a private network namespace or no network capability. The integrated single-player server may need loopback *inside the instance*. Multiplayer needs an approved game endpoint, optional service-specific capabilities and an explicit local/private-address grant for a LAN server. Broker connections through a constrained endpoint or enforce the instance identity, destination and protocol in a firewall. A proxy environment variable, broad Internet capability or NAT alone cannot enforce this. Resolve and revalidate addresses, SRV results, redirects, IPv4/IPv6 and lifecycle changes. Deny unrelated host loopback, LAN, link-local, multicast/discovery, inbound listeners and DNS egress by default. An allowlisted multiplayer endpoint can receive anything the game already knows. Windows Filtering Platform exposes package-ID and remote address/port conditions on relevant filtering layers. On Linux, a private network namespace plus a narrow broker or filtered network interface is a candidate. Validate with ordinary allow/deny probes on each OS. [Windows Filtering Platform conditions](https://learn.microsoft.com/en-us/windows/win32/fwp/filtering-conditions-available-at-each-filtering-layer) · [Flatpak network and abstract-socket caveats](https://docs.flatpak.org/en/latest/sandbox-permissions.html)
* **Persistence.** Keep each pack's saves and settings in a separate writable location with quotas and crash recovery. The authorized mod can alter or destroy the world it is allowed to play. Have the trusted client keep a recoverable snapshot outside the sandbox before migration or opening important worlds with an updated pack. Preserve old worlds on rollback, uninstall or revocation, and do not automatically open a world with an older incompatible game. Recreate scratch/install state from the signed closure. No host profile mounts, shared launcher databases, clipboard/file transfer, microphone, camera, USB, controller passthrough or unrestricted shell by default. Explicit grants are local, narrow, revocable and shown to the player. Keep account state, backups and other instances out of any grant.


---

# Source: docs/research/carbon-mine-registry-and-client-feasibility.md — Hardware-isolated options and graphics reality

## Hardware-isolated options and graphics reality

**Version the graphics requirement per pack.** Vanilla 1.17 moved to OpenGL 3.2 core. Vanilla 1.21.9 raised the runtime floor to GL 3.3, relevant to the 1.21.11 lab. Sodium officially supports up-to-date OpenGL 4.5-capable devices, while its maintainers say many older GL 3.3 devices may work. Iris compute shader programs require GL 4.3. In 26.2, Mojang shipped an experimental Vulkan backend requiring Vulkan 1.2, dynamic rendering and push descriptors, alongside OpenGL. Its July 2026 published minimum **hardware** target uses Vulkan 1.3 and 1080p/30 Fast. Release 26.3 moved windowing and input from GLFW to SDL3, uses relative mouse in gameplay and defaults to borderless fullscreen. The 26.4 snapshot 9/10 notes made Vulkan the default and the team planned that for release. The 24 November build was explicitly a 26.4 pre-release. Distinguish a retail release, a prerelease default, a published hardware target and a mod's supported driver range. A physical RTX label or one successful GL context answers none of those per-guest questions. [1.17 notes](https://feedback.minecraft.net/hc/en-us/articles/4402626897165-Minecraft-Caves-Cliffs-Part-1-1-17-Java) · [1.21.9 notes](https://feedback.minecraft.net/hc/en-us/articles/39966147272589-Minecraft-Java-Edition-1-21-9-The-Copper-Age) · [Sodium](https://github.com/CaffeineMC/sodium) · [Iris shader stages](https://shaders.properties/current/reference/programs/overview/) · [26.2](https://www.minecraft.net/en-us/article/minecraft-java-edition-26-2) · [system requirements](https://www.minecraft.net/en-us/article/minecraft-java-edition-system-requirements) · [26.3](https://www.minecraft.net/en-us/article/minecraft-java-edition-26-3) · [26.4 snapshot](https://www.minecraft.net/en-us/article/minecraft-26-4-snapshot-9) · [26.4 pre-release](https://www.minecraft.net/en-us/article/minecraft-26-4-pre-release-1)

| Candidate | Evidence | Decision for Carbon |
| --- | --- | --- |
| VirtualBox on Windows, Linux guest | Oracle documents guest VMSVGA/Mesa OpenGL 4.1 and a seamless mode that masks the guest desktop. Its 7.2 CLI lists the SDL frontend. The SDK exposes framebuffer attachment, keyboard and mouse interfaces. The SDL frontend source contains its own fullscreen/window handling. [Guest graphics](https://docs.oracle.com/en/virtualization/virtualbox/7.2/user/guestadditions.html) · [CLI](https://docs.oracle.com/en/virtualization/virtualbox/7.2/user/vboxmanage.html) · [SDK](https://download.virtualbox.org/virtualbox/7.2.6/SDKRef.pdf) · [SDL code](https://github.com/VirtualBox/virtualbox/blob/main/src/VBox/Frontends/VBoxSDL/VBoxSDL.cpp) | Plausible short older-OpenGL comparison with a single-app guest compositor. A Carbon-owned frontend could own a window and send input, but accelerated frame delivery in that frontend, packaged SDL availability, raw mouse and gameplay cadence need proof. The documented GL ceiling is below Iris compute and Sodium's supported range. The guide does not document guest Vulkan. Oracle 7.1 explicitly cautioned against enabling 3D for untrusted guests. That wording is absent from the reviewed 7.2 Guest Additions/Security sections and the 7.2.22 manual. Treat the renderer/device attack surface as a security gate. Base package GPLv3 obligations and Extension Pack redistribution need separate review. Oracle's ordinary PUEL and Enterprise Extension Pack terms do not authorize redistributing its binaries. [7.1 warning](https://download.virtualbox.org/virtualbox/7.1.0/UserManual.pdf) · [7.2 security](https://docs.oracle.com/en/virtualization/virtualbox/7.2/user/Security.html) · [7.2.22 manual](https://download.virtualbox.org/virtualbox/7.2.22/UserManual.pdf) · [Oracle licensing FAQ](https://github.com/VirtualBox/virtualbox-website/blob/main/wiki/Licensing_FAQ.md) |
| Windows-native crosvm/WHPX, gfxstream, Linux guest | Windows build instructions, WHPX, graphics and display build flags exist. Google Play Games on PC ships a sandboxed Vulkan/ANGLE path with pointer capture for Android games. ChromeOS Crostini uses crosvm and Sommelier to integrate guest applications. Mesa Zink can provide **desktop** OpenGL over Vulkan when the virtual GPU exposes the necessary features. [crosvm Windows build](https://crosvm.dev/book/building_crosvm/windows.html) · [crosvm features](https://crosvm.dev/doc/crosvm/) · [Google Play Games](https://developer.android.com/games/playgames/pg-emulator) · [Crostini](https://www.chromium.org/chromium-os/developer-library/guides/containers/containers-and-vms/) · [Zink requirements](https://docs.mesa3d.org/drivers/zink.html) | Best architectural precedent for a custom Windows VMM investigation. Google's Android GLES path is a different guest/API. A Windows/Linux experiment on Intel Arc reported that patched gfxstream ran vkcube/vkmark in its host window, while Zink hung and mouse input failed. The same author's **different** QEMU/Venus fork reports working virgl and Zink, with a game benchmark and a desktop SDL display. Treat both as author reports. Test guest desktop GL/Vulkan, mouse, no persistent/full-frame copy bottleneck, isolation of the host renderer, disabled unneeded devices and a reproducibly distributable build. No public turnkey Minecraft runtime follows from either. [crosvm experiment](https://github.com/cmspam/crosvm-gfxstream-windows-host) · [WINQ-EMU experiment](https://github.com/cmspam/winq-emu) · [upstream QEMU graphics](https://www.qemu.org/docs/master/system/devices/virtio/virtio-gpu.html) |
| Windows Sandbox or general Hyper-V GPU-P/DDA | Windows Sandbox has vGPU on compatible hardware and supported editions (including Pro, Enterprise and Education, excluding Home). Its CLI can start, execute and connect. Microsoft describes the remoted full desktop, without VAIL graphics for this path. vGPU can increase attack surface. Generic Hyper-V GPU-P/DDA support guidance excludes desktop-class hardware and client OSs. [Sandbox editions](https://learn.microsoft.com/en-us/windows/security/threat-protection/windows-sandbox/windows-sandbox-overview) · [Sandbox CLI](https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/windows-sandbox/windows-sandbox-cli) · [WSB settings](https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/windows-sandbox/windows-sandbox-configure-using-wsb-file) · [WDDM graphics](https://learn.microsoft.com/en-us/windows-hardware/drivers/display/gpu-paravirtualization) · [Hyper-V support](https://learn.microsoft.com/en-us/troubleshoot/windows-server/virtualization/troubleshoot-hyper-v-gpu-assignment-partitioning-passthrough-issues) | Useful disposable compatibility lab. Built-in desktop remoting and a vGPU do not establish a per-game presentation API, hardware desktop GL/Vulkan driver, audio/input quality or support for consumer GPU-P provisioning. Avoid a product dependency on copied driver files, a particular host edition or host security settings weakened to start the VM. |
| WSLg/WSL2 plus a nested isolated guest | Microsoft's shipped WSLg integrates Linux windows using Weston, RDP/RAIL or VAIL, accelerates OpenGL via Mesa D3D12 and bridges sound. Its documentation describes discrete-GPU presentation transfers. WSL distributions share VM/kernel infrastructure and opt into Windows integration. [WSLg architecture and performance](https://github.com/microsoft/wslg) · [WSL distribution architecture](https://learn.microsoft.com/en-us/windows/wsl/about) | Valuable prototype and UI precedent. Keep hostile code out of a normal user's integrated distro. Nesting adds another boundary and a second path to get frames out. Retain only if profiled game presentation materially improves while host mounts, interop, shared sockets and credentials remain inaccessible. |
| Linux KVM/QEMU or crosvm with virtio-gpu; VMware Workstation comparison | Upstream QEMU documents virgl, Venus and rutabaga/gfxstream, with host/guest requirements. Mesa documents GL 4.3 for Linux guests on VMware Workstation 17/Fusion 13. [QEMU virtio-gpu](https://www.qemu.org/docs/master/system/devices/virtio/virtio-gpu.html) · [Mesa SVGA3D](https://docs.mesa3d.org/drivers/svga3d.html) | Linux is a sensible first VM host for comparing native, virgl and Vulkan-backed paths with the same workload. Workstation is a comparison for older packs, subject to license/deployment and UI ownership. Neither this version number nor a host Vulkan renderer establishes guest Vulkan compatibility. |

The VM can boot a supervised compositor directly into the game, offer a single game surface to a Carbon-owned host window and keep boot, launcher and shutdown screens under Carbon control. A hidden VM with SPICE/VNC/RDP/SDL visibly exposing a guest desktop fails the user experience. Treat the guest as able to draw anything *inside* the game surface. Draw account prompts and security grants exclusively in trusted host UI that the game cannot invoke or imitate as an authorization. Send relative motion while pointer-locked, absolute motion and IME/text in menus, key-up events on focus loss and audio output through distinct channels. Recreate fullscreen on the **host** display and propagate new size/DPI to the guest. Compare shared GPU surfaces with a bounded hardware encode/decode path if direct sharing fails. A codec adds encode/decode latency and visual tradeoffs even for a local player. Never use synchronous full-frame CPU readback as the default without measuring displayed gameplay. [WSLg](https://github.com/microsoft/wslg) · [Google's pointer capture and renderer precedent](https://developer.android.com/games/playgames/pg-emulator) · [Minecraft 26.3 windowing](https://www.minecraft.net/en-us/article/minecraft-java-edition-26-3)

**What the Carbon lab established.** The reported Prism session launched unmodded Java 1.21.11 in libkrun under WSL2 on an RTX 3050 Ti Laptop. Dedicated X11 and GPU relays carried the session. Virpipe submitted rendering to host Mesa D3D12. At 2560 Ã— 1440 a synthetic isolated measurement reported a 1.6 ms median draw and 66.9 ms median pixel readback. The latter is about four 60 Hz frame intervals, so a blocking readback every frame is a credible cause to investigate. The player reported choppiness. There was no Minecraft FPS, displayed-frame-time trace or input latency measurement. Those medians cannot be converted into measured game FPS, nor do they establish that the real game used the same readback path. A real account signed into this lab guest. That setup does not qualify hostile mods and must not be reused as the account design.


---

# Source: docs/research/carbon-mine-registry-and-client-feasibility.md — Native Windows pilot results

## Native Windows pilot results

A direct test harness used the first public Modrinth draft-backend revision identified in the pilot that matched Prism’s helper interface. Prism’s proof of concept hardcodes a local path and pins no library commit, and the upstream Windows CI run checked for the pilot did not provide a working binary. The harness created a separate AppContainer identity for each test instance. The Prism patch uses one fixed Windows profile. The pilot exercised the adapted backend directly; a completed Prism GUI build and installation of a published modpack remain separate milestones. [Modrinth draft backend](https://github.com/modrinth/code/pull/7758) · [Prism integration draft](https://github.com/PrismLauncher/PrismLauncher/pull/6440) · [Prism patch](https://github.com/PrismLauncher/PrismLauncher/pull/6440/files)

* **Gameplay.** Vanilla Minecraft Java 1.21.11 ran with Mojang’s Java 21 OpenJDK runtime and Intel hardware OpenGL. The game window’s owner was confirmed to be the JVM process carrying the AppContainer token. A demo world loaded and saved. The player reported that gameplay felt essentially native and smooth, and that audio worked. FPS, frame times and a matched native baseline were unmeasured. The game ran without online credentials.
* **Isolation.** Two purpose-created identities used disposable files. Each bootstrap child carried its parent’s AppContainer SID, could read and write its own instance, and could read a staged artifact. Attempts to write the artifact or access the other test instance were denied. Only the host control connected to the disposable loopback listener. General Internet and LAN restrictions, account brokerage, broader Windows security and other Windows configurations still need their own tests.

Advance the Windows runner to a published pack with a real bootstrap and repeat the same tests for its children. Extend the Linux filesystem checks below to cover the same portable contract with a real game. The offline tests require no primary account. Reserve a dedicated test account for the later online authentication gate.


---

# Source: docs/research/carbon-mine-registry-and-client-feasibility.md — Linux filesystem pilot

## Linux filesystem pilot

On Ubuntu under WSL2 with Linux 6.6 and upstream bubblewrap 0.9, an ordinary user (UID 1000) ran two separate `bwrap --unshare-all` invocations. Each received its own writable instance mount and the same read-only staged file. In each sandbox the parent shell wrote its own file and confirmed that the sibling instance path was absent. Its child shell read the permitted files, could not access the sibling instance and could not modify the staged file. The host verified both permitted changes and that the staged file stayed unchanged.

This establishes the tested filesystem behavior, including inheritance by a child. Both launches used the same ordinary host UID; the separate mount views enforced the observed separation. Modrinth's Linux integration, native Linux desktop gameplay and the wider security boundary remain untested. [Bubblewrap](https://github.com/containers/bubblewrap)


---

# Source: docs/research/carbon-mine-registry-and-client-feasibility.md — Experiments that decide whether to ship

## Experiments that decide whether to ship

| Gate | Experiment | Evidence required |
| --- | --- | --- |
| 1. Protocol interoperability and adoption | Publish one signed static registry with independent authoring and reading implementations. Exercise identical fixtures on Linux and Windows, including mirrored and provider-direct files, private subscriptions, wrong keys, stale/expired metadata, withdrawn releases, unsupported features, interrupted installs and attempted out-of-instance destinations. Import a real mrpack and a packwiz pack and compare the resolved trees. | Identical portable release and dependency digests, predictable platform variants and failure reasons, working key rotation and last-good recovery. Ask unaffiliated server/pack owners to publish without installing Carbon Panel; ask an independent client implementer to reproduce a release from the spec. Record import fidelity, workarounds, install time and whether a switched launcher saved enough support work to keep it. |
| 2. Launch and isolation | Test native Windows and Linux externally from installation through all children. Use harmless sentinel files/services and grant/revoke tests for other instance data, tokens, backup, LAN/loopback, clipboard, capture devices and IPC. Include a pack-controlled installer, child binary, KubeJS and a JNI mod. Also test offline, crash, restart and two concurrent instances. | Host-verified denials, narrowly approved actions that work, no uncontained startup even when a dependency fails, no shared writable executable cache, and preserved worlds after interruption. Any access outside a claimed boundary blocks that profile. Record kernel, runtime, tool and policy versions. |
| 3. Gaming and graphics | On the same hardware/settings/world seed compare ordinary native Minecraft, protected native Minecraft, then any VM contender. Include older OpenGL pack, 1.21.11, a supported current release, a Vulkan case, Sodium/Iris with a representative compute shader, a heavy Forge/NeoForge/KubeJS pack and a native helper. Test Intel/AMD/NVIDIA, integrated/discrete/hybrid laptops, Windows Home/Pro and representative Wayland environments. | Record actual GPU/renderer, GL/Vulkan version/extensions, chosen game backend, virtual/physical adapter, RAM/VRAM, loading and shader compilation times. Capture game-side and host-displayed frame intervals (median/p95/p99), dropped/repeated presents, and input-to-display latency. Test 1080p and 1440p, fixed and uncapped, on AC with matching render distance/settings. Sample warm play plus chunk loading separately. No software fallback can count as hardware qualification. [PresentMon metric definitions](https://github.com/GameTechDev/PresentMon/blob/main/README-ConsoleApplication.md) |
| 4. Presentation and accounts | Exercise F11/borderless, exclusive requests, alt-tab, drag/resize, suspend/resume, display change, mixed DPI, high-rate mouse, text entry, copy boundaries, playback/device switching and optional mic/voice chat. Verify licensed offline play and real online-mode joins with a dedicated test account kept in the trusted launcher. | One normal game window and no exposed guest desktop, stable camera motion, clean focus release, usable audio and clear grant prompts. Capture frame pacing plus physical input latency when instrumentation lacks coverage. Confirm no reusable login material in the game, logs or other instance. Publish known limitations for Realms, chat signing and mod-specific auth. |
| 5. Distribution and support | Install and update on fresh supported machines, standard-user play after any disclosed provisioning, concurrent launchers, driver/OS updates, failed updates and recovery with previous user data. Review license/redistribution terms, dependencies, provenance, OS prerequisites and security-maintenance ownership. | A reproducible signed client build with versioned policy, supported hardware/OS matrix, a rollback path and an operator who can patch the launcher, sandbox and any guest image. Any required manual hypervisor driver copying or disabling of host protection eliminates that configuration from the consumer default. |

**Initial performance decision rule, proposed for the pilot.** Select packs that can sustain native 60 FPS at 1080p on the chosen test PC. In a predefined warm-play path, aim for at least 90% of the native displayed-frame rate, p95 frame interval within 20% of native and no more than one additional 60 Hz refresh (16.7 ms) of median input-to-display latency. Inspect p99, audio glitches and chunk-generation stalls separately. Set lower-tier and 1440p targets against the same machine's baseline rather than promising 60 FPS for every pack. Treat these as engineering targets, publish the traces, and re-evaluate them with players. A presenter reporting 60 repeated frames/sec while the game updates 15 times/sec fails.

**Proceed first with an independently consumable registry and the native sandboxes.** They can deliver value before a hardware-backed mode exists. The go/no-go point is whether an unrelated publisher can ship an expressive pack, including scripts and native helpers, and players on both platforms can play it without granting access to their host or reusable credentials beyond the documented boundary. A GPU-backed VM earns a place once it produces a credible extra security boundary and meets the same presentation, compatibility and distribution gates.


---

# Source: docs/research/carbon-mine-desktop-launcher-reuse.md

<!-- SPDX-License-Identifier: MPL-2.0 -->

# carbonmine desktop launcher reuse

Source review, 26 November 2026. Scope is Minecraft Java Edition on Windows and desktop Linux. The engine runs on the player's computer, behind Carbon's own desktop UI or as part of a rebranded launcher. The [registry feasibility brief](carbon-mine-registry-and-client-feasibility.md) supplies the trust model. This review treats the sync protocol as an input and compares how launchers would consume its verified releases. The findings come from published packages, upstream source and release records. They describe integration candidates pending runtime qualification.


---

# Source: docs/research/carbon-mine-desktop-launcher-reuse.md — Recommendation

## Recommendation

**Prototype a Carbon-owned UI with XMCL's published local libraries first.** `@xmcl/core` can produce Java arguments without starting the game. `@xmcl/installer` can execute a modern Forge installation workflow with caller-supplied download and Java execution functions. These are both points where Carbon must control execution. Use a native helper informed by Pandora for AppContainer and bubblewrap. Keep Prism as the full-launcher comparison and PortableMC as a Rust-only fallback if the Node runtime becomes a material constraint. This ranking assumes the launcher needs Carbon's own install, permission and update experience. [XMCL launch API](https://github.com/Voxelum/x-minecraft-launcher/blob/829c3f26c8ef635908921088812e1ef95ca76f86/packages/core/launch.ts#L654-L781) · [XMCL installer runtime](https://github.com/Voxelum/x-minecraft-launcher/blob/829c3f26c8ef635908921088812e1ef95ca76f86/packages/installer/installManifest.ts#L630-L652) · [Pandora process API](https://github.com/Moulberry/PandoraLauncher/blob/2d83d6f22c43e804d9b544e8dc98d49d4874e3af/crates/command/src/command.rs#L80-L98) · [PortableMC library](https://docs.rs/portablemc/5.0.6/portablemc/)

The deciding test is whether Carbon can replace **every pack-controlled execution path**, starting with the installer. This includes loader processors, scripts, native helpers and game descendants. A game launch wrapper alone leaves earlier installers outside its boundary. Carbon also needs to keep its separate local instance ID, immutable release selection, update transaction, snapshots, account broker and permissions authoritative. The local engine can resolve the launcher-approved Java runtime, game files, loader metadata, version rules, native libraries and structured arguments. The native runner owns process creation and supervision.


---

# Source: docs/research/carbon-mine-desktop-launcher-reuse.md — Desktop UI and performance

## Desktop UI and performance

Build the GUI around a community's shared pack, its current release, changes awaiting approval and one protected Play action. Existing launchers provide individual patterns for those jobs. Their whole-app layouts are built around different instance, provider and permission models.

Keep the first GUI independent of the launch adapter. The XMCL route can load the launcher libraries in a local Node helper when needed and stop it after preparation. A native Rust route could use the same UI and runner with PortableMC or a narrower resolver. A Tauri shell is one packaging option for either route and supports bundling a Node sidecar. A full XMCL desktop fork would carry Electron. Compare the actual processes and installer artefacts on both target platforms before selecting a shell. [Tauri sidecar support](https://v2.tauri.app/develop/sidecar/) · [Tauri Node example](https://v2.tauri.app/learn/sidecar-nodejs/) · [Desktop XMCL repository](https://github.com/Voxelum/x-minecraft-launcher)

**Official Minecraft Launcher.** Mojang's published desktop component manifests list a native launcher library alongside the Chromium Embedded Framework (CEF) on Windows and Linux, which establishes embedded Chromium for those published builds. A Microsoft posting for the launcher team lists C++ for core work and React, Node.js and TypeScript as preferred UI experience. That is evidence for the team's UI stack. The manifests and the posting do not establish the exact frontend dependency set in the current Microsoft Store release. [Windows component manifest](https://piston-meta.mojang.com/v1/packages/0a34eb09b9fa59c38e5e41be67ec046153da7e16/manifest.json) · [Linux component manifest](https://piston-meta.mojang.com/v1/packages/0f5faa36de53cc2883b501a7a18e402966930f2b/manifest.json) · [Microsoft launcher team posting](https://work180.com/en-us/for-women/employer/microsoft/job/409336/senior-software-engineer---minecraft-launcher)

| Feature | Source to borrow from | Carbon's version |
| --- | --- | --- |
| One-click play with a clear update preview | Modrinth shows shared-instance contents before acceptance and offers a change review when players come back to play. | Show the verified release, material file changes and requested rights before activation. Surface the last playable release and give install progress and concrete failure reasons. [Shared-instance workflow](https://modrinth.com/news/article/shared-instances/) |
| Skip duplicate transfers | Modrinth 0.22.0 skips files the recipient already has. | Look up verified blobs by digest and fetch only missing ones. Measure downloaded bytes and warm sync time when a new version changes only a few files. [Modrinth App changelog](https://modrinth.com/news/changelog/app/0.22.0) |
| Reduce disk use across instances | Pandora stores identical installed mods using reflinks or hard links. | Keep one client-owned immutable blob per digest. Map shared files read-only, or create independent copy-on-write copies with a normal-copy fallback where necessary. An ordinary hard link in a writable instance can write through to the original file. Keep saves, personal config and generated files independent, with backups outside the process boundary. Measure actual disk use after installing two packs that share most of their content. [Pandora deduplication](https://github.com/Moulberry/PandoraLauncher#features) · [Carbon staging and update rules](carbon-mine-registry-and-client-feasibility.md#a-minimal-read-protocol-and-content-profile) |
| Familiar instance and diagnostic tools | Prism provides import and instance editing. Pandora provides a live redacted game log. XMCL shows launch failure and exit details. | Keep import and advanced settings available from the instance screen. Show whether a failure occurred during download, verification, installation, runner setup or gameplay. Keep the default launch flow short. [Prism instance workflow](https://prismlauncher.org/wiki/getting-started/create-instance/) · [Pandora features](https://github.com/Moulberry/PandoraLauncher#features) · [XMCL diagnostics](https://xmcl.app/en/features/#crash-and-launch-failure-reports) |


---

# Source: docs/research/carbon-mine-desktop-launcher-reuse.md — XMCL libraries and desktop app

### XMCL libraries and desktop app

X Minecraft Launcher is an MIT-licensed TypeScript/Electron launcher with a maintained desktop release channel. The active app monorepo owns the packages now. The older standalone core repository is archived. The independently published `@xmcl/core` 2.16.3 and `@xmcl/installer` 6.3.7 contain the documented entry points in their shipped declarations and JavaScript. The desktop app can serve as a source example for instance lifecycle and provider integrations, or a secondary full-fork candidate if Carbon adopts its Electron stack. Consuming the packages lets Carbon choose its own frontend. The packages run in a trusted Node process or sidecar. [Desktop release](https://github.com/Voxelum/x-minecraft-launcher/releases/tag/v0.73.1) · [Archived core repository](https://github.com/Voxelum/minecraft-launcher-core-node) · [Core package](https://www.npmjs.com/package/@xmcl/core/v/2.16.3) · [Installer package](https://www.npmjs.com/package/@xmcl/installer/v/6.3.7)

- **Game.** `generateArguments` returns an argument vector. The `launch` convenience API also takes a `spawn` override, but its prechecks run separately and the callback must satisfy the expected `ChildProcess` interface. Use the argument-only path in the first prototype and account explicitly for native extraction, asset preparation, Java selection, working directory and environment. Treat every input as a value in the launch plan, with Carbon retaining authority over the corresponding executable and paths. [Launch preparation and spawn](https://github.com/Voxelum/x-minecraft-launcher/blob/829c3f26c8ef635908921088812e1ef95ca76f86/packages/core/launch.ts#L654-L781)
- **Installation.** The modern Forge workflow returns download, filesystem and Java tasks, including processor commands. `executeInstallWorkflow` accepts an `InstallRuntime`, and `createNodeInstallRuntime` lets Carbon supply `download` and `runJava`. The default runtime starts Java itself. Prefer the explicit workflow and check each task's inputs and outputs. The download override controls download tasks in that runtime. Audit metadata retrieval during workflow construction and other installer helpers separately. NeoForge, legacy Forge and the convenience APIs require their own path checks. The Java discovery helper invokes the selected executable, so restrict discovery to trusted JVMs. [Forge workflow](https://github.com/Voxelum/x-minecraft-launcher/blob/829c3f26c8ef635908921088812e1ef95ca76f86/packages/installer/forgeWorkflow.ts#L70-L130) · [Execution interface](https://github.com/Voxelum/x-minecraft-launcher/blob/829c3f26c8ef635908921088812e1ef95ca76f86/packages/installer/installManifest.ts#L465-L497) · [Runtime overrides](https://github.com/Voxelum/x-minecraft-launcher/blob/829c3f26c8ef635908921088812e1ef95ca76f86/packages/installer/installManifest.ts#L630-L652) · [Java discovery](https://github.com/Voxelum/x-minecraft-launcher/blob/829c3f26c8ef635908921088812e1ef95ca76f86/packages/installer/java.ts#L43-L70)


---

# Source: docs/research/carbon-mine-desktop-launcher-reuse.md — PortableMC and other embeddable engines

### PortableMC and other embeddable engines

**PortableMC** publishes an Apache-2.0 Rust library and a CLI. The 5.0.6 release documents vanilla, Fabric-family loaders, Forge and NeoForge. Its installer returns a `Game` and `Game::command()` gives the caller a configurable process command. The Forge installation path constructs and executes its own Java process before returning the game. Its processor event reports progress and the caller cannot replace that spawn through the event. For a Rust-first design, reuse resolution and command preparation where verified and adapt the Forge executor or supply independently prepared loader profiles. Budget integration work for its synchronous API, runtime distribution and Carbon-owned instance/account state. The CLI remains useful as an offline compatibility reference. [Published Rust API](https://docs.rs/portablemc/5.0.6/portablemc/) · [Install entry point](https://github.com/theorzr/portablemc/blob/v5.0.6/portablemc/src/base/mod.rs#L301-L328) · [Game command](https://github.com/theorzr/portablemc/blob/v5.0.6/portablemc/src/base/mod.rs#L2152-L2197) · [Forge processor start](https://github.com/theorzr/portablemc/blob/v5.0.6/portablemc/src/forge/mod.rs#L1139-L1168)

**CmlLib.Core** is a NuGet library for a .NET client. Its `BuildProcessAsync` can return an unstarted game process. It documents Java runtime installation, vanilla/Fabric setup and launching existing custom versions. Its separately documented Forge installer lists tests through Minecraft 1.20.1. Treat recent Forge/NeoForge installation and its process control as a separate qualification. It becomes a plausible candidate if Carbon chooses .NET. [Core documentation](https://github.com/CmlLib/CmlLib.Core/blob/master/README.md) · [Forge installer](https://github.com/CmlLib/CmlLib.Core.Installer.Forge)

**`mc-launcher-core`** is a smaller MIT Rust SDK. It exposes structured Java command preparation and declares that its Forge and NeoForge install paths invoke Java directly. Its pinned manifest reports 0.1.2. That makes it a useful source comparison for a narrow Rust design, with the same installer seam to replace and a thinner release record to qualify. [SDK and limits](https://github.com/Star-tears/mc-launcher-core/blob/838daff3e04cfd04b77796f61a6d7d68a36b8aa6/README.md) · [Package metadata](https://github.com/Star-tears/mc-launcher-core/blob/838daff3e04cfd04b77796f61a6d7d68a36b8aa6/Cargo.toml)


---

# Source: docs/research/carbon-mine-desktop-launcher-reuse.md — Full launcher forks and native runner sources

## Full launcher forks and native runner sources


---

# Source: docs/research/carbon-mine-desktop-launcher-reuse.md — Pandora Launcher

### Pandora Launcher

The MIT-licensed native Rust desktop launcher ships Windows and Linux builds. Its v6.0.0 release provides a starting reference for multi-instance UI, Modrinth and CurseForge browsing, Java/runtime setup, account keyring integration, redacted logs and an optional sandbox. For a Carbon UI, start at the workspace `command` crate and `PandoraCommand::spawn_sandboxed`. This is a source-reuse point, with a desktop-specific integration and no independent package contract identified in this review. The caller supplies sandbox settings, including the Windows profile name. [Code and features](https://github.com/Moulberry/PandoraLauncher) · [Release](https://github.com/Moulberry/PandoraLauncher/releases/tag/v6.0.0) · [Command crate](https://github.com/Moulberry/PandoraLauncher/tree/2d83d6f22c43e804d9b544e8dc98d49d4874e3af/crates/command) · [AppContainer profile creation](https://github.com/Moulberry/PandoraLauncher/blob/2d83d6f22c43e804d9b544e8dc98d49d4874e3af/crates/command/src/windows/appcontainer.rs#L219-L240)

For a full fork, the inspected launch path runs modern Forge-like processors with a regular process before the game. The optional game sandbox passes one fixed Windows profile name, enables network access, includes shared writable paths and allows a regular launch when disabled. Its Linux implementation binds the host X11 socket and Xauthority where available. Its account argument expansion can give the game the Minecraft access token. A Carbon fork would have to redirect the installer, create unique per-install profiles, revise the mounts and service grants, and change game session handling. Evaluate the operating system code on its own merits against Carbon's tests. [Forge processor](https://github.com/Moulberry/PandoraLauncher/blob/2d83d6f22c43e804d9b544e8dc98d49d4874e3af/crates/backend/src/launch/mod.rs#L758-L798) · [Game spawn policy](https://github.com/Moulberry/PandoraLauncher/blob/2d83d6f22c43e804d9b544e8dc98d49d4874e3af/crates/backend/src/launch/mod.rs#L2242-L2289) · [Display binding](https://github.com/Moulberry/PandoraLauncher/blob/2d83d6f22c43e804d9b544e8dc98d49d4874e3af/crates/command/src/unix/linux/bwrap.rs#L319-L335) · [Game token arguments](https://github.com/Moulberry/PandoraLauncher/blob/2d83d6f22c43e804d9b544e8dc98d49d4874e3af/crates/backend/src/launch/mod.rs#L2415-L2427)


---

# Source: docs/research/carbon-mine-desktop-launcher-reuse.md — Prism Launcher

### Prism Launcher

Prism is the strongest whole-launcher comparison for Windows and Linux due to its existing multi-instance, import and loader workflows. It supports Fabric, Quilt, Forge, NeoForge and LiteLoader, with automatic Java installation in supported packages. The stable release checked was 11.1.1. Version 12 was still in prerelease. A true fork means maintaining its C++/Qt frontend and packaging, metadata dependencies and downstream integration. Its launcher code is GPL-3.0-only. Prism asks modified forks to distinguish their identity and use their own API keys or disable those features. [Project and redistribution](https://github.com/PrismLauncher/PrismLauncher#forkingredistributingcustom-builds-policy) · [Stable release](https://github.com/PrismLauncher/PrismLauncher/releases/tag/11.1.1) · [Prerelease](https://github.com/PrismLauncher/PrismLauncher/releases/tag/12.0.0-pre1) · [Loaders](https://prismlauncher.org/wiki/help-pages/loader-mods/) · [Java management](https://prismlauncher.org/wiki/getting-started/installing-java/)

The existing `--launch` command submits an instance-launch request to the desktop program, which owns accounts and lifecycle. It gives Carbon no supported interface to mediate its child process creation. In a source fork, `MinecraftInstance::createLaunchTask` assembles Java checks, pre-launch hooks, update tasks, native extraction, `LauncherPartLaunch` and post-exit hooks. Change the launch pipeline and audit each step instead of attaching a wrapper to the final JVM. The proposed Prism integration with Modrinth's sandbox was still a draft with documented implementation limitations. The Carbon Windows pilot used the adapted draft backend directly, outside a shipped Prism client. [Desktop command handler](https://github.com/PrismLauncher/PrismLauncher/blob/d2095469e22ed260cc1b2dd9121cb6e4a1069b02/launcher/Application.cpp) · [Launch task](https://github.com/PrismLauncher/PrismLauncher/blob/d2095469e22ed260cc1b2dd9121cb6e4a1069b02/launcher/minecraft/MinecraftInstance.cpp#L1199-L1270) · [Sandbox draft](https://github.com/PrismLauncher/PrismLauncher/pull/6440) · [Carbon pilot](carbon-mine-registry-and-client-feasibility.md#native-windows-pilot-results)


---

# Source: docs/research/carbon-mine-desktop-launcher-reuse.md — Modrinth App and Theseus

### Modrinth App and Theseus

Modrinth App 0.23.5 is a useful comparison for a Rust/Tauri app with Vue, SQLite, instance creation and import, install jobs and service-linked pack updates. `packages/app-lib` (`theseus`) holds core logic and exposes Rust APIs. Its consumers are built in the upstream workspace. The public Modrinth content API serves a different purpose. Reusing Theseus would mean taking on parts of its state, metadata, resources and release workflow, with a pinned source adaptation. The app wrapper and frontend carry GPLv3 licensing, and the repository gives package-specific license and branding instructions. The app-lib Cargo manifest has no license field. Confirm the notices for each extracted file before committing to reuse. [Architecture](https://docs.modrinth.com/contributing/theseus/) · [Release](https://github.com/modrinth/code/releases/tag/v0.23.5) · [Install job API](https://github.com/modrinth/code/blob/a34b3935795cd46baa23ec427db4ebb0718210bb/apps/app/src/api/install.rs#L232-L293) · [Copying guidelines](https://github.com/modrinth/code/blob/a34b3935795cd46baa23ec427db4ebb0718210bb/COPYING.md) · [App license and branding](https://github.com/modrinth/code/blob/a34b3935795cd46baa23ec427db4ebb0718210bb/apps/app/COPYING.md) · [Library manifest](https://github.com/modrinth/code/blob/a34b3935795cd46baa23ec427db4ebb0718210bb/packages/app-lib/Cargo.toml)

The inspected install path directly executes a Java processor, and the instance run path directly starts a configured pre-launch hook before game launch. Both are adaptation points. The multiplayer and service-linked workflows provide UI and lifecycle examples. The upstream sandbox proposal remains a draft. Its code can be evaluated independently of a full Modrinth fork, as Carbon's native Windows pilot did. [Installer process](https://github.com/modrinth/code/blob/a34b3935795cd46baa23ec427db4ebb0718210bb/packages/app-lib/src/launcher/mod.rs#L684-L717) · [Pre-launch hook](https://github.com/modrinth/code/blob/a34b3935795cd46baa23ec427db4ebb0718210bb/packages/app-lib/src/api/instance/run.rs#L174-L203) · [Sandbox draft](https://github.com/modrinth/code/pull/7758)


---

# Source: docs/research/carbon-mine-desktop-launcher-reuse.md — Other full-launcher and design references

### Other full-launcher and design references

| Candidate | What it offers Carbon | Decision for the shortlist |
| --- | --- | --- |
| VoxelSprout | The vendor documents a per-launch stand-in token, a constrained local proxy and explicit permission UX. It describes Windows/Linux testing, optional unprotected fallback under one setting and unavailable Realms inside its sandbox. | Design reference for an account broker. The FAQ says the client is unreleased, download unavailable, and licensing undecided. Verify its eventual implementation if released. [Sandbox and privacy](https://voxelsprout.com/launcher/wiki/sandbox-and-privacy) · [Release and license FAQ](https://voxelsprout.com/launcher/faq) |
| HMCL | GPLv3 Java launcher with a separate `HMCLCore` source module, Windows/Linux coverage and wide loader support including Forge, NeoForge, Fabric and Quilt. | Secondary Java fork candidate. Review its Gradle module boundary and JVM process creation if a Java desktop client becomes the preferred stack. [Project](https://github.com/HMCL-dev/HMCL) · [Platform matrix](https://github.com/HMCL-dev/HMCL/blob/main/docs/PLATFORM.md) · [Core launcher](https://github.com/HMCL-dev/HMCL/blob/v3.17.2/HMCLCore/src/main/java/org/jackhuang/hmcl/launch/DefaultLauncher.java) |
| ATLauncher | GPLv3 Java launcher with documented fork setup and established modpack import paths. | Useful format reference and secondary fork. Upstream's code license does not grant its CDN, assets, packs or credentials. [Fork setup and license](https://github.com/ATLauncher/ATLauncher) |
| MultiMC | The ancestor of Prism, with a maintained instance model and documented restrictions on branding, accounts and upstream operational assets. | Use as a file-format and compatibility reference. Prism brings a broader practical comparison for this project. [MultiMC source and distribution](https://github.com/MultiMC/Launcher#forkingredistributingcustom-builds-policy) |
| GDLauncher Carbon | A separate product with a Rust/SolidJS codebase and Windows/Linux builds. | Architecture reference. Its BSL 1.1 terms grant non-production use before a version-specific change date with no additional production grant. Check the exact release and license before any reuse. [Source and build notes](https://github.com/gorilla-devs/GDLauncher-Carbon) · [License](https://github.com/gorilla-devs/GDLauncher-Carbon/blob/develop/LICENSE) |


---

# Source: docs/research/carbon-mine-desktop-launcher-reuse.md — What Carbon would still own

## What Carbon would still own

1. **The verified release and update.** The client consumes the protocol resolver's pinned release and selected platform artifacts. A pack cannot set global Java paths, wrapper commands, auth endpoints or grants. Keep official game and runtime retrieval under the client's own rules. Stage the release, authenticate its files and activate it only after installation completes. Instance IDs and writable saves survive updates. An independent install receives a separate ID and process policy. Save backups and release rollback state live outside the pack's write scope.
2. **All runner calls.** Define a launcher-internal process request carrying the local instance ID, verified release, approved executable, argument vector, working directory, clean environment and phase. A process request never grants its own access. The native runner applies the local policy before launch and supervises the process tree. The same policy governs Java processors, game bootstrap and gameplay. Keep caches containing shared executables read-only to the process tree. Treat inability to apply the policy as an installation or launch failure, with a clear status for the player.
3. **Entitlement and online play.** Carbon needs its own Microsoft application registration and Minecraft Java game service approval. Existing launcher OAuth IDs, provider keys and account data do not transfer with source. Keep long-lived credentials in trusted storage and qualify a narrow per-session sign-in interface with a dedicated test account. A restricted filesystem and a keyring do not protect a live Minecraft bearer passed to the game's JVM from mods inside that JVM. For catalog access, acquire provider permissions separately and respect per-artifact distribution rights. [Mojang Java API review](https://help.minecraft.net/hc/es-es/articles/16254801392141-New-Java-Edition-Game-Service-API-Review-or-Application-Process) · [Minecraft EULA](https://www.minecraft.net/en-us/eula) · [CurseForge third-party API terms](https://support.curseforge.com/en/support/solutions/articles/9000207405-curse-forge-3rd-party-api-terms-and-conditions) · [CurseForge distribution controls](https://support.curseforge.com/en/support/solutions/articles/9000207877)


---

# Source: docs/research/carbon-mine-desktop-launcher-reuse.md — Prototype decision

## Prototype decision

1. Pin the XMCL packages above. Use an authorized vanilla fixture for Java and launch-plan preparation. Exercise one modern Forge fixture whose Java processor must call Carbon's runner, then qualify NeoForge and Fabric independently. Record every subprocess and which policy starts it. A missing runner must stop the same path before the first fixture instruction runs.
2. Run a representative published pack under the native runner on Windows and then desktop Linux. Compare with unprotected Prism on the same pack and hardware for installation compatibility and gameplay. Use harmless host-verified probes for instance separation, read-only runtime, permitted output, and failure or rollback behavior. The [registry feasibility brief](carbon-mine-registry-and-client-feasibility.md#experiments-that-decide-whether-to-ship) defines the wider gameplay and account gates.
3. Compare an on-demand XMCL helper plus the native runner with a Rust-only launcher backend under the same minimal UI and runner. On the same Windows and Linux test machines, record cold and warm time to an interactive window, whole-launcher idle memory and CPU, installer size and installed footprint, cached Play-to-game-window time, and sync/apply time for the same changed files. Include sidecars and UI runtime in launcher measurements. Record JVM and game performance separately. Shared Java, game files and pack downloads should be counted identically on both routes. Retain XMCL if its integration savings justify any measured footprint or latency. Advance the Rust route if the packaged measurements show a material cost and its installer can meet the same containment and compatibility gates.
4. Measure maintenance across a game or loader update. Check whether the unmodified package APIs still cover installation and game preparation, and track the patches a pinned PortableMC adapter or a Prism source fork would have to carry. Select the integration that passes the same install, launch, update and recovery tests with the smallest ongoing maintenance burden.

The package inspection verified API availability. No launcher was built, signed in to, or run for this source review. No candidate has yet demonstrated Carbon's complete install-to-game policy in runtime tests.


---

# Source: docs/research/staged-update-application.md

<!--
SPDX-License-Identifier: MPL-2.0
This Source Code Form is subject to the terms of the Mozilla Public
License, v. 2.0. If a copy of the MPL was not distributed with this
file, You can obtain one at https://mozilla.org/MPL/2.0/.
-->

# Staging and applying Minecraft server changes

Date: 2026-10-28. Branch read: `feat/lifecycle-reliability` (includes `origin/main`). Primary sources are this tree's Go, proto, and Svelte. `docs/research/minecraft-sleep-deep-sleep.md` (2026-09-17) and `docs/runbook-sleep-baseline.md` are cited where they still match the code, and called out where this branch has moved on.


---

# Source: docs/research/staged-update-application.md — Question

## Question

How can an admin stage updates to a Minecraft server's config, mods, datapacks, and other mutable server state without accidentally restarting, and later apply them on a schedule or after the server has been idle for X minutes, including while the server is in deep sleep or freeze mode?


---

# Source: docs/research/staged-update-application.md — 1. Staged ServerConfig records

### 1. Staged ServerConfig records

`StagedConfigChange` is a SQLite row (`internal/db/migrations.go` auto-migrates `&StagedConfigChange{}`). The model is `internal/db/models.go` `StagedConfigChange`:

- `Payload` is a JSON object of `ServerConfig` JSON names to new values. The struct comment says it is the diff against the live config at stage time, one-shot.
- `PreviousPayload` is filled at apply time with the previous values of those keys (`Store.ApplyStagedConfigChange` in `internal/db/staged_config.go`). `RolledBackAt` records a later rollback. This is the SCH-1 snapshot described in `docs/issues/016-SCH-1-staged-config-rollback.md`.
- `ApplyMode` is only `on_restart` (`StagedApplyOnRestart`) or `scheduled` (`StagedApplyScheduled`).
- `CronExpr` is required for `scheduled`. `ValidateCronExpr` accepts a 5-field cron expression (`internal/db/staged_config.go`).
- `Status` constants are `staged`, `applied`, `discarded`, and `rolled_back`. Apply and rollback also write the literals `"applying"` and `"rolling_back"` as in-transaction claims. Those two strings are not `StagedStatus` constants. The claim and the config merge share one GORM transaction, so a failed apply returns the row to `staged` (`TestStagedConfigChange` corrupt-payload case in `internal/db/staged_config_test.go`).

`Store.StageConfigChange` inserts the diff and returns. Its comment says it works regardless of operational state and applies nothing. It rejects an empty diff, an unknown mode, a bad cron expression, a missing server, unknown keys, and the identity keys `id` and `serverId` (`validateStagedConfigFields`). Any other key present on a JSON rendering of `ServerConfig` is allowed. That includes MOTD, difficulty, JVM flags (`jvmOpts`, `jvmXxOpts`, `jvmDdOpts`), memory env fields, `serverPort`, CurseForge and Modrinth fields, `pauseWhenEmptySeconds`, whitelist, and RCON. It does not include `Server` columns (Docker image, host port, mod loader, memory allocation, Docker overrides).

The only production caller of `StageConfigChange` is `StagedConfigHandler.handleStage` (`internal/rpc/handlers/staged_config.go`). Routes, mounted in `internal/rpc/server.go` at `/api/v1/staged-config/`:

| Method | Path | Store call |
| --- | --- | --- |
| GET | `/{serverID}/staged` | `ListStagedConfigChanges` |
| POST | `/{serverID}/staged` | `StageConfigChange` (default mode `on_restart`) |
| POST | `/{serverID}/staged/{id}/apply` | `ApplyStagedConfigChange` |
| POST | `/{serverID}/staged/{id}/rollback` | `RollbackStagedConfigChange` |
| DELETE | `/{serverID}/staged/{id}` | `DiscardStagedConfigChange` (only from `staged`) |

There is no staged-config message in `proto/`. A search of `proto/**/*.proto` for `staged` returns no matches. Auth on the HTTP handler, when any auth is enabled, checks `rbac.ResourceServerConfig`: read for GET, create for every other method. The model comment lists RBAC-gated approvals and audit linkage as remaining work. The handler does not write an activity-log event.

`ApplyStagedConfigChange` merges the payload onto the live `ServerConfig` and sets `applied`. The comment says container recreation stays the caller's job. Rollback restores `PreviousPayload` onto the live row and sets `rolled_back`. Rollback's HTTP handler does not call Docker. The model comment says per-field conflict detection (live config moved since staging) is remaining work: apply overwrites the keys in the payload with no comparison against the values observed at stage time. `PreviousPayload` is the live values at apply time, not a copy taken at stage time.

`ListStagedConfigChanges` orders `created_at DESC`. `applyStagedByMode` (`internal/scheduler/staged_config.go`) walks that list and applies each matching mode in turn, stopping on the first error. When two `on_restart` rows touch the same key, the older row is merged last.

`StagedConfigView` (`web/carbon-panel/src/lib/components/staged-config-view.svelte`) posts those HTTP routes. Its own comment says it is not wired by default. A search of `web/**/*.{svelte,ts}` for `StagedConfigView` and `staged-config-view` hits only that file. The settings editor (`server-configuration.svelte` `handleSave`) calls `ConfigService.UpdateServerConfig` instead.


---

# Source: docs/research/staged-update-application.md — What triggers an apply

### What triggers an apply

`on_restart` rows are applied by `ApplyOnRestartStagedConfigRecords`, which calls `applyStagedByMode` for that mode only. Call sites:

- `ServerService.StartServer` and `RestartServer` (`internal/rpc/services/server.go`). If any row was applied, or `HasPendingRestartStagedConfigRecreate` is true, and a container id exists, they call `RecreateContainer`. `HasPendingRestartStagedConfigRecreate` is true when an `on_restart` row is `applied` with `AppliedAt` after `Server.LastStarted` (or `LastStarted` is nil). It ignores `scheduled` rows.
- Scheduler `executeStartTask`, `executeRestartTask`, and `StartServerForBoot` call `recreateForPendingStagedConfig` (`internal/scheduler/scheduler.go`). That helper applies `on_restart` rows, and if any were applied or a pending recreate remains, recreates. `startReplacement` and `markStarted` are true for those three callers, so a stopped replacement is started and `LastStarted` advances.
- `DeepSleepManager.WakeServer` calls the installed `WakePreparer` before `StartContainer`. `cmd/carbon-panel/main.go` sets that to `Scheduler.PrepareDeepSleepWake`, which calls `recreateForPendingStagedConfig` with both flags false: replace the stopped container, do not start it, do not advance `LastStarted`. `WakeServer` then starts it and sets `LastStarted`.

`ServerService.RecreateServer` recreates from the current `ServerConfig` and does not call `ApplyOnRestartStagedConfigRecords`. A recreate therefore leaves `on_restart` rows staged. The next start or restart applies them and can recreate again.

`scheduled` rows are applied by `Scheduler.applyDueStagedConfigs`, invoked at the start of every `checkAndRunDueTasks` tick (`internal/scheduler/scheduler.go`). `ListDueScheduledStagedChanges` selects `staged` + `scheduled` rows whose first cron fire after `CreatedAt` is not after now. The tick calls `ApplyStagedConfigChange` and releases a process-local transition. It does not recreate, start, or restart. The struct comment says a scheduled change applies once, then stays `applied`. Recurring schedules are listed as remaining work.

`ConfigService.UpdateServerConfig` (`internal/rpc/services/config.go`) is a different path. It writes the live `ServerConfig` immediately. If `Server.ContainerID` is non-empty it calls `recreateContainer` in the same RPC. `CreateContainer` (`internal/docker/client.go`) builds the process environment with `buildEnvFromConfig`, which emits every `ServerConfig` field that has an `env` tag, and always sets `DUMP_SERVER_PROPERTIES=true`. A plain `RestartContainer` stops and starts the same container id. It does not read `ServerConfig`.

The settings UI disables edits and save while `server.status === RUNNING` and shows "Server must be stopped to modify configuration. Changes will take effect after restart." (`server-configuration.svelte`). The RPC itself has no running-status guard: any caller that hits `UpdateServerConfig` while a container id exists recreates. Paused and deep-sleep statuses are not `RUNNING`, so the form allows save. `statusAfterContainerRecreation` (`internal/rpc/services/server.go`) keeps `deepsleep` when the replacement was not running, and maps every other non-running previous status, including `paused`, to `stopped`.

Auto-rollback of the rows just applied runs when recreate or the following start fails, in `StartServer`, `RestartServer`, and `recreateForPendingStagedConfig`. A successful recreate is not rolled back by those paths. A later HTTP rollback restores the database row only.

`ClearEphemeralConfigFields` (`internal/db/store.go`) clears only `CFForceReinstallModloader`, and the start/restart/recreate-for-staged paths call it after a successful start. The `ServerConfig` tag marks that field `ephemeral:"true"`.


---

# Source: docs/research/staged-update-application.md — 2. Restart, recreate, start, stop, freeze, deep sleep, wake

### 2. Restart, recreate, start, stop, freeze, deep sleep, wake

ADR 0006 (`docs/adr/0006-idle-modes-are-data.md`, accepted 2026-10-25) says freeze and deep sleep share `idleTracker`, `idleMode`, and `idleRunner` (`internal/docker/idle.go`). The modes differ in which column opts in, the timeout, and the container action: pause/unpause versus stop/start. It explicitly did not merge those container operations.

| Word in this code | What the function does |
| --- | --- |
| Start | `StartServer`: unpause in place when status is `paused` and no `on_restart` recreate is needed; otherwise start the existing container, or recreate first when staged `on_restart` work is pending. Panel boot skips servers already in `deepsleep` (`main.go`) and uses `StartServerForBoot`, which unpauses a Docker-paused container or starts a stopped one, after the staged recreate check. |
| Stop | `StopServer`: if status is `paused`, unpause, persist `stopping`, then `StopContainerWithin`. End status is `stopped`, not `deepsleep`. |
| Restart | `RestartServer`: if status is `paused`, unpause before the staged-recreate branch. With pending `on_restart` work, `RecreateContainer`. Otherwise `RestartContainer`, which is stop then start of the same id (`Client.RestartContainer`). |
| Recreate | `RecreateContainer` (`internal/docker/client.go`): preflight ports and image, stop a running, unhealthy, or paused container, rename the old container aside, `CreateContainer` from the current `Server` and `ServerConfig`, start the replacement only when the old one was running or unhealthy. A paused container is treated as not-running, so the replacement stays stopped. `RecreateServer` always starts a stopped replacement afterward. |
| Freeze | `HibernationManager.HibernateServer`: `PauseContainer` (Docker cgroup freeze), require Docker status `paused`, persist `StatusPaused`. `WakeServer` unpauses and persists `running`. It does not call `PrepareDeepSleepWake`. Sweep interval in `main.go` is 30s. Eligible when `Server.AutoHibernate` is set. Timeout is `IdleTimeoutMinutes`, default 10 (`HibernationManager.idleMode`). |
| Deep sleep | `DeepSleepManager.SleepServer`: persist `StatusDeepSleep` and refresh the proxy route before the stop, set Docker restart policy to `no`, RCON `save-all` then RCON `stop`, wait, then `StopContainer` if still running. `WakeServer` runs `WakePreparer`, restores `DefaultRestartPolicy` (`on-failure`, maximum 5, `internal/docker/restart_policy_test.go`), starts, waits until Docker reports running, persists `running` and `LastStarted`. Sweep interval in `main.go` is 60s. Eligible when `AutoDeepSleep` is set. Timeout is `DeepSleepTimeoutMinutes`, default 30. |

`docs/runbook-sleep-baseline.md` says status becomes `deepsleep` only after the container exits. `SleepServer` writes `StatusDeepSleep` before the stop so the reconciler will not treat the exit as an unexpected stop (comment in that function). The same runbook says auto-hibernate and auto-deep-sleep have no UI toggle. `web/carbon-panel/src/lib/components/server-settings.svelte` has checkboxes and timeout fields for both, and `UpdateServer` persists them without setting `needsRecreation`.

`docs/research/minecraft-sleep-deep-sleep.md` describes an earlier tree: wake on any handshake, `RecordActivity` with no callers, and `NewHibernationManager` unwired. On this branch `main.go` constructs both managers, points their player-count providers at the metrics collector, and registers proxy wake and activity handlers. `internal/proxy/minecraft.go` wakes and records activity only for login intent (`isLoginIntent`: handshake next-state 2 or 3). Status pings (next-state 1) get a cached MOTD and do not wake. `TCPProxy.SetRouteHibernated` and `UDPProxy.SetRouteHibernated` are no-ops (`internal/proxy/tcp.go`, `udp.go`).

Native tick pause is a third mechanism. `ServerConfig.PauseWhenEmptySeconds` is env `PAUSE_WHEN_EMPTY_SECONDS`, default 60 (`internal/db/models.go`). The runbook says new servers receive that value and that it is the JVM pausing itself, not a cgroup freeze. The September research note's `ENABLE_AUTOPAUSE` / `AUTOSTOP` passthrough is gone from Go sources: a search of `*.go` for `ENABLE_AUTOPAUSE` and `AUTOSTOP` returns no matches. The runbook says that family was removed.

ADR 0005 (`docs/adr/0005-lifecycle-transitions.md`) is the in-process lease `docker.TryBeginServerTransition`. It is not the database operation journal. Freeze, deep sleep, start/stop/restart RPCs, config update, and `applyDueStagedConfigs` take that lease. Claims are process-local.


---

# Source: docs/research/staged-update-application.md — 3. Mods, datapacks, files, properties, JVM flags, image, port, env, modules

### 3. Mods, datapacks, files, properties, JVM flags, image, port, env, modules

`StageConfigChange` is not called from mod, datapack, file, module, or `UpdateServer` code. A search of `*.go` for `StageConfigChange` hits the store, the HTTP handler, and tests.

| Mutation | What the code does | Restart? |
| --- | --- | --- |
| `ServerConfig` via `UpdateServerConfig` | Saves the row. Recreates when a container id exists. Env is applied only by `CreateContainer` / `buildEnvFromConfig`. | Recreate, and the replacement is started when the old container was running or unhealthy. |
| `ServerConfig` via stage + `on_restart` | DB diff until start, restart, boot, scheduler start/restart, or deep-sleep wake preparation, which then recreate. | One recreate on that path when a container id exists. |
| `ServerConfig` via stage + `scheduled`, or HTTP "apply now" | DB merge on the cron tick or on POST `.../apply`. | No Docker call. |
| JVM flags | `jvmOpts` / `jvmXxOpts` / `jvmDdOpts` are `ServerConfig` fields. `applyConfigUpdates` rejects values that fail `docker.ValidateJVMOptions`. They become container env at create time. | Same as other `ServerConfig` env: recreate, not an in-place restart. |
| Properties file | `server-configuration.svelte` labels the screen "Minecraft server environment variables". The image is told `DUMP_SERVER_PROPERTIES=true` at create. `FileService.UpdateFile` writes bytes through the node storage accessor and returns. No status check, no RCON, no recreate. | The file RPC does not restart. Whether the running JVM reloads `server.properties` is not decided in this code. |
| Docker image, host port, memory, mod loader, MC version, extra ports, Docker overrides (including `environment` on `DockerOverrides` in `proto/carbonpanel/v1/common.proto`) | `UpdateServer` sets `needsRecreation` and calls `RecreateContainer` in the same RPC. Proxy-enabled servers cannot change port. | Recreate now. Not stageable: these are `Server` fields, not `StagedConfigChange` keys. Idle flags and timeouts on `UpdateServer` do not set `needsRecreation`. |
| Mods and plugins | `ModService.ImportUploadedMod`, `UpdateMod`, and `DeleteMod` (`internal/rpc/services/mod.go`) move or delete files under `minecraft.GetModsPath`. `GetModLoaderInfo` (`internal/minecraft/modloader.go`): vanilla has an empty mods directory and the import rejects that; Forge, NeoForge, Fabric, and Quilt use `mods/` and `.jar`; Bukkit, Spigot, Paper, Purpur, Pufferfish, and Folia use `plugins/` and `.jar`. `InspectModSide` reads Fabric/Quilt `environment` and rejects `client`. Its comment says Forge and NeoForge have no reliable equivalent, so those return `SideUnknown` and are installed anyway. | No restart and no RCON in these RPCs. |
| Datapacks | `DatapackService.InstallDatapack`, `UploadDatapack`, and `DeleteDatapack` write or remove a zip under `GetDatapacksPath`, which is `{data}/{level}/datapacks` (default level `world`). The comment says datapacks are world data, not mods. | No restart and no reload command in `datapack.go`. |
| Modpack file sync | `executeModpackUpdateTask` rsyncs (or copies) the git tree into `server.DataPath` before it decides whether to restart. `StageConfigUpdates` writes `.carbon-panel_modpack_staged/staged_manifest.json` and then still syncs. A search for `staged_manifest` hits that writer, the snapshot exclude list, and `modpack_update_test.go` (which expects the synced file on disk and the manifest). Restart is `RestartImmediately`, or a maintenance cron if `isWithinMaintenanceWindow` (the previous fire of that cron within 30 minutes). Graceful restart sends `say` warnings and `save-all` at the 5-second mark, then `executeRestartTask`. | Optional restart after the files are already copied. |
| Modules | `ModuleService.CreateModule` starts a module container in the background. `UpdateModule` recreates the module container when env, volumes, memory, ports, command, uid, or gid change. | The module container, not the Minecraft server, and not via `StagedConfigChange`. |


---

# Source: docs/research/staged-update-application.md — 4. Scheduler tasks

### 4. Scheduler tasks

`TaskType` (`internal/db/models.go`) is `command`, `backup`, `restart`, `start`, `stop`, `script`, `webhook`, `modpack_update`, and `chunky_pregen`. `Scheduler.runTaskType` switches on those and returns an error for anything else. There is no "apply staged changes" task type.

`ScheduleType` is `cron`, `interval`, `once`, and `event`. That is separate from a staged row's cron. A staged `scheduled` row is not a `ScheduledTask`.

`executeTaskAtDepth` skips the executor when `RequireOnline` is set and `Server.Status != running`, and records `skipped` / `server offline`. `TaskService` create forces `RequireOnline` for `TASK_TYPE_COMMAND` only (`internal/rpc/services/task.go`). Other types keep the request's bool, which is false when unset. Paused and deep-sleep statuses are not `running`, so a require-online task is skipped for both. A restart or start task with `RequireOnline` false still runs `executeRestartTask` / `executeStartTask`. Those functions do not branch on `deepsleep` or `paused` (the only `StatusPaused` check in `internal/scheduler/scheduler.go` is inside `StartServerForBoot`). A restart task with pending `on_restart` config recreates. Without it, the task stop-then-starts the same container. `executeStopTask` persists `stopped`, including over a server that was `deepsleep`.

`applyDueStagedConfigs` does not read server status. It takes `TryBeginServerTransition` per row and skips the row until the next tick if the lease is held. It does not start or unpause the container.

A restart task is the closest existing "apply then restart": `executeRestartTask` calls `recreateForPendingStagedConfig`, which applies every pending `on_restart` row and recreates once. `scheduled` rows are not part of that call. If none are pending, the task does not recreate, so a `ServerConfig` that was merged earlier by the cron tick stays out of the container environment.

While the server is deep sleeping, the cron tick can still merge `scheduled` rows into the database. The container stays stopped. The next cold wake recreates only when an `on_restart` row is pending (`PrepareDeepSleepWake`). A `scheduled` row that is already `applied` does not make that helper recreate. Freeze wake never calls `PrepareDeepSleepWake`; `HibernationManager.WakeServer` only unpauses.


---

# Source: docs/research/staged-update-application.md — 5. How the panel decides a server is idle

### 5. How the panel decides a server is idle

There is no `last_join`, `idle_since`, or similar column. A search of `*.go` and `*.proto` for `last_join`, `LastJoin`, `idle_since`, `IdleSince`, and `last_player` hits only `idleTracker.markIdleSince`, whose comment says tests use it to backdate the clock.

`Server.PlayersOnline` is `gorm:"-"`. The idle sweep does not read a stored count. `idleTracker.OnlinePlayers` uses the provider installed in `main.go`: `metrics.Collector.GetMetrics`, or 0 when metrics are missing. The collector's RCON loop (`collectRCONData`) skips containers whose Docker status is not `running`. When a recent SLP sample exists it keeps that player count; otherwise it sends RCON `list`. SLP ping (`collectSLPData`) also writes `PlayersOnline`. `collectLifecycleEvents` emits `PLAYER_JOIN` / `PLAYER_LEAVE` from the metrics roster and clears that baseline when Docker status is not running, unhealthy, or starting. Nothing in the idle managers subscribes to those events. `RecordActivity` callers are the proxy activity handler and the ends of hibernate, freeze-wake, deep-sleep, and deep-wake.

`idleTracker.sweep` forgets the clock unless status is `running`, a container id is set, and the mode's `Eligible` is true. A positive player count also forgets the clock. The first zero-player observation only starts the clock (`idleFor` returns false). A later observation sleeps when the duration reaches the mode timeout. `RecordActivity` deletes the clock. Proxy login intent therefore resets both managers; a status ping does not (`minecraft.go`).

`ServerConfig.PlayerIdleTimeout` is env `PLAYER_IDLE_TIMEOUT` (Minecraft's own kick-idle-players setting, default 0). It is not read by `idleTracker`.

So "idle for X minutes" exists only as this in-memory clock, and only for a running server that opted into freeze or deep sleep. It is not consulted by the scheduler. It does not advance while the server is paused or deeply asleep, because those statuses fail the `StatusRunning` check and the clock is deleted. A missing metrics snapshot counts as zero players, which starts the clock.


---

# Source: docs/research/staged-update-application.md — 6. Lifecycle journal and the operation lock

### 6. Lifecycle journal and the operation lock

`operation.RunJournaled` (`internal/operation/journal.go`) persists a `ServerOperation` before the mutation. `BeginServerOperation` (`internal/db/server_operation.go`) stores `request_id` plus kind as `RequestKey` (`StorageKey`). A completed key does not run the mutation again. A failed key requires a new id. An empty request id is unique per call. `ActiveServer` is a unique index, so one server has one active journal row. The function comment says that lock is the coordinator: two lifecycle mutations of one world must not interleave, and a failure to store the intent means the mutation must not run.

`ServerService.runJournaledMutation` wraps that. Kinds used from `server.go` include `create`, `start`, `start_unpause`, `stop`, `restart`, `restart_create`, `restart_start`, `delete`, and `migrate`. Backup restore uses kind `restore`. Snapshot rollback uses `snapshot-rollback`.

The staged recreate inside `StartServer` calls `RecreateContainer` and, when the replacement was not running, `StartContainer` without `runJournaledMutation`. The following plain start is journaled only when `stagedContainerStarted` is false. `RestartServer` journals `restart_start` for a staged replacement that was not already running, and journals `restart` for the non-staged `RestartContainer` path. `recreateForPendingStagedConfig`, `applyDueStagedConfigs`, `UpdateServerConfig`'s recreate, and `RecreateServer` do not call `RunJournaled`. They do take the ADR 0005 process-local transition when they run under `beginServerLifecycleTransition` or their own `TryBeginServerTransition` (the scheduled-apply tick and the scheduler start/restart/boot helpers). `ApplyStagedConfigChange` itself is a database transaction with no journal row and no `request_id`.

`knowledge/operations/lifecycle-journal.md` states the same rules: persist intent before Docker, do not release the lock when the container cannot be read, and do not let `-operations resolve` stop or remove containers. It does not mention staged config.


---

# Source: docs/research/staged-update-application.md — 8. Minecraft-specific behavior the code and the sleep docs already state

### 8. Minecraft-specific behavior the code and the sleep docs already state

- Mods and plugins are files dropped into a loader-specific directory while the panel does not restart the JVM or send a reload (`ModService`). Datapacks are files dropped into the world directory with the same absence of reload (`DatapackService`). Doing that while the world is running is whatever the write does; this repo does not add a flush or a restart around it.
- Loader split that the code states: Forge, NeoForge, Fabric, and Quilt jars under `mods/`; Paper, Spigot, Bukkit, and the Paper forks under `plugins/`; vanilla has no mods directory. Fabric and Quilt client-only jars are rejected. Forge and NeoForge side metadata is treated as unknown (`InspectModSide`).
- World save before a panel stop is not one shared helper. `applyStopLadder` (`internal/docker/stop.go`) runs `rcon-cli stop` (or the injected game-stop hook), then Docker stop, waiting `StopDuration` seconds (default 60, cap 180) before SIGKILL. It does not send `save-all`. Deep sleep does send RCON `save-all` and then RCON `stop` before the Docker backstop (`SleepServer`). The modpack graceful restart sends `save-all` once, at five seconds remaining. Snapshot quiesce (`internal/snapshot/quiesce.go`) sends `save-off`, `save-all flush`, and later `save-on`. Migrate sends `save-all flush` (`migrate_transfer.go`).
- Freeze is a paused container: RAM stays resident. The September research note and `docs/runbook-sleep-baseline.md` say a freeze makes one tick span the pause, and that Paper/Purpur need `max-tick-time=-1` and `JVM_DD_OPTS=disable.watchdog:true` or the watchdog can kill the server on resume. Those flags are operator `ServerConfig` values, not something `HibernateServer` sets. The runbook also says not to freeze while players are online. The sweep enforces that by player count. `HibernateServer` itself does not send `save-all` before `PauseContainer`.
- Deep sleep is a stopped container. The runbook calls that zero RAM and CPU. `SleepServer` refuses a status other than `running`. The sweep will not select a server with a positive player count. Players already online therefore block the automatic transition. A direct TCP or UDP route does not carry hibernation or the activity callback, so a join that never hits `MinecraftProxy` resets the idle clock only when a later RCON or SLP sample reports players.
- `PAUSE_WHEN_EMPTY_SECONDS` is inside the JVM and is independent of both panel idle modes. The runbook says it pauses ticking about 60 seconds after the last player leaves, keeps RAM, and does not involve the watchdog.


---

# Source: docs/research/staged-update-application.md — What is explicitly absent

## What is explicitly absent

Searches below were run on this branch. "No matches" means the search returned none.

- No staged record for mods, datapacks, plugins, loose files, modpack file trees, Docker image, host port, `Server.Memory`, mod loader, MC version, Docker overrides, or modules. `StageConfigChange` callers are the HTTP handler and tests. `ModService`, `DatapackService`, `FileService`, `ModuleService`, and `UpdateServer` do not call it.
- No proto RPC for staging. `proto/**/*.proto` has no `staged`.
- `StagedConfigView` is not imported by another Svelte file. The settings screen saves through `UpdateServerConfig`.
- No apply mode other than `on_restart` and `scheduled`. `StageConfigChange` rejects any other mode string (test `"sometimes"`).
- No task type that means "apply staged changes then restart". `runTaskType` has no such case. A restart task only recreates when `on_restart` rows are pending.
- No idle-duration predicate on `ScheduledTask` or on `StagedConfigChange`. No persisted last-join or idle-since column (`Server` struct in `internal/db/models.go`; the `last_join` / `idle_since` search above).
- `scheduled` apply does not recreate. `applyDueStagedConfigs` has no `RecreateContainer` call. `HasPendingRestartStagedConfigRecreate` requires `ApplyMode == on_restart`.
- HTTP apply and HTTP rollback do not recreate. `handleApply` and `handleRollback` call the store only.
- Freeze wake does not apply staged config. `HibernationManager.WakeServer` has no `WakePreparer`.
- `RecreateServer` does not apply `on_restart` rows.
- The modpack manifest is not an apply queue. Nothing reads `staged_manifest.json` except the test that checks it was written. The file sync always follows the write.
- `knowledge/` does not describe staging. A search of `knowledge/**/*.md` for `staged`, `StageConfig`, and `on_restart` returns no matches. `knowledge/architecture/scheduler.md` lists cron and start, stop, restart, and backup. `knowledge/operations/deep-sleep.md` points at `freezer.go`, `sleep.go`, `idle.go`, and the sleep runbooks. `knowledge/operations/lifecycle-journal.md` describes the operation lock and does not mention staged config. `knowledge/glossary/terms.md` does not define a staged change or an idle mode.
- The September research note's "hibernation unwired" and "autopause env still passed through" claims are not true of this branch (`main.go` wiring; no `ENABLE_AUTOPAUSE` in `*.go`). The runbook's "no UI toggle" and "deepsleep status only after exit" sentences do not match `server-settings.svelte` and `SleepServer`.


---

# Source: docs/research/staged-update-application.md — Constraints the code already enforces

## Constraints the code already enforces

- A stage insert does not start, stop, unpause, or recreate. `StageConfigChange` only writes a row after checking the server exists.
- Only `ServerConfig` JSON fields can be staged, and not `id` or `serverId`. The diff must differ from the live row.
- `on_restart` rows in `staged` stay staged until start, restart, scheduler start/restart, panel boot, or deep-sleep wake preparation. Those paths recreate when a container id exists, and they roll the newly applied rows back if that recreate or the following start fails.
- `scheduled` rows become live `ServerConfig` at the first cron fire and are not re-applied. They do not by themselves replace the container.
- Container env and `DUMP_SERVER_PROPERTIES` are fixed at `CreateContainer`. `RestartContainer` reuses the container.
- Automatic freeze and deep sleep run only for `StatusRunning`, opted-in servers, with a zero player count from the metrics provider, after a full timeout measured from the second consecutive idle observation.
- Login intent on the Minecraft proxy resets both idle clocks and is the only handshake state that wakes. Status pings do not.
- Deep sleep sets restart policy to `no` before stopping and restores `on-failure:5` only inside `WakeServer`. Other start paths do not call `SetRestartPolicy`.
- One process-local transition per server (`TryBeginServerTransition`). One active database operation row per server (`ActiveServer`). Staged database apply takes the first and not the second. Several container replacements that exist to publish staged config also skip the database journal (listed in section 6).
- The journal's own rule is that a Docker lifecycle mutation persists intent first and holds the per-server lock until the outcome is known (`RunJournaled`).


---

# Source: docs/research/staged-update-application.md — Implications for a later plan

## Implications for a later plan

These are consequences of the paths above, not a design.

- An admin can record a `ServerConfig` diff during deep sleep or freeze without the stage call waking the server, because that call does not touch Docker. Publishing that diff into the running or stopped container is a different call, and today only the `on_restart` apply sites recreate.
- A cron fire of a `scheduled` row changes the database while the existing container keeps the environment it was created with. A later stop/start restart does not reload that environment. Deep-sleep wake recreates only for pending `on_restart` rows. Freeze wake does not recreate at all.
- Mods, datapacks, plugins, and file edits are already on disk when their RPCs return. There is no holding area that a single later restart could apply as a batch. The modpack task copies first and may restart after, including while a require-online-false task runs against a non-running server.
- `on_restart` rows that are still `staged` are applied together, in `created_at DESC` order, inside one recreate on the start/restart/wake-preparer paths. `scheduled` rows, file writes, and `UpdateServer` recreates are not in that batch. `RecreateServer` can restart once and leave the staged rows for a second recreate.
- There is no stored "idle for X minutes" that remains valid while the server is frozen or deeply asleep. The only duration is the in-memory sweep clock, and the sweep deletes it when status is not `running`. Player-count samples are also not refreshed while Docker status is not `running`.
- A container replacement that publishes config is a lifecycle mutation of the same world the journal comment says must take the active lock. The current staged recreate paths do not all take it. The process-local transition is the lock they do take, and ADR 0005 says that lease does not coordinate multiple controllers.
- Rollback after a successful apply restores `ServerConfig` in the database and leaves the container that was created from the applied values in place, until some other recreate runs.
- `PrepareDeepSleepWake` is the existing hook that runs before a cold start and can replace the container without the stage call itself having woken the server. `HibernationManager.WakeServer` has no equivalent hook. `SleepServer` already issues `save-all` before a deep-sleep stop. `HibernateServer` and the generic stop ladder do not.


---

# Source: docs/research/staged-update-application.md — Implementation note

## Implementation note

2026-10-28, after the notes above. On `feat/staged-config-batch`, `UpdateServerConfig` with `stage=true` records the diff on one open `ServerUpdateBatch` and does not recreate the container. `at_time` and `idle` rows stay staged across start and restart. `Scheduler.applyDueStagedConfigs` no longer merges a due cron row into the live config.

On `feat/stage-content-files`, `ImportUploadedMod`, `UploadDatapack`, `InstallDatapack`, `UpdateFile`, and `DeleteFile` accept `stage=true`. Install and replace bytes are written through node storage at `.carbon-panel/staged/<id>/`. The live mods directory, datapacks directory, world, and server status stay as they are, including while the server is frozen or in deep sleep. A staged delete records the path and does not remove the live file. Discard removes the staged bytes. Client-only jars and non-datapack archives are rejected before a staged file is kept. A remote node without reachable storage refuses the stage. The sentences above that say mods, datapacks, and files land on the live tree describe the code before this branch.

On `feat/stage-apply-window`, the scheduler publishes an open batch when its UTC timestamp has passed, including a timestamp missed while the panel was down, or when the stored idle stretch reaches its minutes with zero players. A missing player-count provider does not start or fire that stretch. An incidental restart publishes only a next-restart batch. Deep sleep does not start the JVM. Running and frozen servers are restarted once, after `save-all` when the server is running and RCON accepts it. A failed publish restores the previous files and config. Modpack and module updates are still outside the batch (OSS-287).

On `feat/stage-batch-ui`, the server configuration screen lists the open batch, discards one item or the whole batch, and sends the chosen window with a staged config save: next restart, a UTC timestamp taken from the admin's local time, or a number of idle minutes.

On `feat/stage-modpack-batch`, a modpack task with `stage_into_batch` copies the fetched tree into the open batch and does not write the live pack or restart. A module config or container-spec change can join that same batch and leaves the live module row alone until the window. The window still publishes the rest of the batch once. A task or module update that does not ask to stage keeps the immediate behavior.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md

<!--
SPDX-License-Identifier: MPL-2.0
This Source Code Form is subject to the terms of the Mozilla Public
License, v. 2.0. If a copy of the MPL was not distributed with this
file, You can obtain one at https://mozilla.org/MPL/2.0/.
-->


# Sleep vs Deep Sleep for Minecraft servers — research + proposal

Date: 2026-09-17. Context: DiscoPanel `autopause` wake-loop log + carbon-panel `MINE-18` cgroup-freezer hibernation (`internal/docker/freezer.go`, `internal/proxy/minecraft.go`).


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — TL;DR proposal

## TL;DR proposal

- **Sleep = stay in RAM, burn ~0 CPU, wake in ms.** Implement as: vanilla `pause-when-empty-seconds` (cooperative tick-freeze, free) + optional cgroup-freeze **only** as a CPU saver, woken **only on real login intent** (handshake `next-state=2` / Login Start), never on status pings. Do not sell freezer as RAM saving — it saves no RAM.
- **Deep sleep = zero RAM, wake in seconds from disk.** Implement as: full graceful `docker stop` + always-on tiny Go proxy on :25565 that answers pings from cache, starts the container on login intent (single-flight), and holds/kicks the client with a "starting…" message until the backend health-gates green. This is the only design that hits "ideally not use any RAM".
- Drop the `knockd`-on-any-SYN wake model (the root cause of the log loop). Discriminate at L7 in the proxy you already own.
- Skip CRIU checkpoint/restore for HotSpot Minecraft (experimental, no RAM/latency win in practice). Treat JVM heap-shrink flags as hygiene, not a sleep mechanism.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 1. What the DiscoPanel log is actually showing

## 1. What the DiscoPanel log is actually showing

Repeating 2-minute cycle, verbatim pattern from the report:

```
[Autopause loop] Server was knocked - waiting for clients or timeout
[Autopause loop] No client connected since startup / knocked - pausing
[Server thread/INFO]: System chat: [Rcon: Saved the game]
[Autopause] Pausing Java process
[Server thread/WARN]: Can't keep up! Is the server overloaded? Running 12275ms or 245 ticks behind
```

Plus the screenshot: `MEMORY 1.92 / 2.0 GB, 96.0% used` while "paused", `CPU 0.2%`.

Diagnosis, confirmed against itzg upstream docs/discussions:

1. **Wake happens on any TCP knock, including server-list pings and internet scanners.** itzg autopause wakes via `knockd` at the network-interface level (`AUTOPAUSE_KNOCK_INTERFACE`, default `eth0`); the knocked timeout (`AUTOPAUSE_TIMEOUT_KN`, default 120s) exists precisely because "knocking of the port (e.g. by the main menu ping)" is a known false-wake source. A public 25565 receives constant background scanning, so pause → knock → pause loops every ~2 min forever. A parallel upstream report (#3873, GTNH + `itzg/minecraft-server:java25`) shows the identical loop shape and concludes autopause "wakes the server on any inbound TCP activity, including unauthenticated status/handshake probes, even when no player actually joins", making it "ineffective for publicly exposed servers".
2. **`Can't keep up! N ticks behind` on every resume is inherent to STOP/freeze.** itzg docs state pausing "causes a single tick to take as long as the process is stopped", so the watchdog must be disabled (`MAX_TICK_TIME=-1`, and `-Ddisable.watchdog=true` / `JVM_DD_OPTS=disable.watchdog:true` on Paper). The shrinking-then-growing behind-values in the log (12275ms → 9641ms → 14379ms sawtooth) are the wall-clock debt accumulated while frozen being observed on unfreeze.
3. **RAM never drops because freezer/SIGSTOP cannot free RAM.** `docker pause` (cgroup freezer v1 `freezer.subsystem` / v2 `cgroup.freeze`) only stops scheduling threads so quiesced tasks can be checkpointed; pages stay resident. Swap-out happens only under host memory pressure, slowly. So `1.92/2.0 GB` while paused is expected, not a bug.
4. **The pre-pause `Rcon: Saved the game` line is the autopause flush, not the waker.** In #3873 the maintainer clarifies "Rcon is used immediately before pausing to flush the world data to disk" — the reporter saw `Rcon connection from: /::1` + `Saved the world` immediately before each pause. If panel-side RCON polling (`list`, `save-all`) runs against a frozen JVM it can additionally look like "activity" to naive idle detectors.
5. **`pause-when-empty` deprecation context.** itzg docs now state: "As of 1.21.2 it is not recommended to use this feature since Minecraft server natively auto-pauses when the server is empty… configured via `PAUSE_WHEN_EMPTY_SECONDS`". Carbon-panel still passes the old `ENABLE_AUTOPAUSE/AUTOSTOP` env set through (`internal/db/models.go:261-274`, `internal/rpc/services/config.go:609-614`) — running both layers invites stop→start→freeze flapping ("auto-stop servers keep restarting" symptom: a stopped container that still has a proxy route + a watchdog that sees "no ping response" as "should start", or overlapping autostop/autopause timers fighting).


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 2. Why the same symptoms transfer to carbon-panel's current code

## 2. Why the same symptoms transfer to carbon-panel's current code

From in-repo inspection (no changes made):

- **Wake on any handshake.** `internal/proxy/minecraft.go:235-251` fires the wake callback for any valid handshake with a matching `ServerAddress` **before any `NextState` check**, and the hibernation test itself wakes on `NextState: 1` (status ping). So server-list refreshes and scanners unfreeze the container — same flaw as `knockd`, one layer up the stack.
- **Idle signal is not yet trustworthy.** `HibernationManager.CheckIdleServers` (`freezer.go:99-157`) gates on `srv.PlayersOnline == 0`, but `PlayersOnline` is `gorm:"-"` (never persisted) and the freezer's `ListServers` path returns raw DB rows; real counts live in `internal/metrics/collector.go` (RCON `list` + SLP ping) and are overlaid only in the RPC layer. `RecordActivity()` has zero callers and `NewHibernationManager` has no production caller outside tests — the loop is scaffolded but unwired, which is actually good news: fix the policy *before* wiring it.
- **Only `MinecraftProxy` honors hibernation.** `TCPProxy`/`UDPProxy.SetRouteHibernated` are no-ops; direct-port connections neither track nor trigger wake. Any deep-sleep design must route everything through the hostname-aware proxy or track TCP connection counts per backend.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 3. Surveyed approaches (with RAM / wake / stability)

## 3. Surveyed approaches (with RAM / wake / stability)


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 3a. itzg autopause/autostop (STOP/CONT + knockd) — the status quo to move off

### 3a. itzg autopause/autostop (STOP/CONT + knockd) — the status quo to move off

- RAM while paused: **~100% retained**. Wake: ms. Requires `max-tick-time=-1` + Paper watchdog disable + `AUTOPAUSE_KNOCK_INTERFACE` correct + `CAP_NET_RAW` when rootless.
- Verdict: CPU saver only; deprecated upstream for ≥1.21.2 in favor of native pause-when-empty. Keep the env passthrough for legacy images, but do not build new sleep on it.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 3b. Vanilla `pause-when-empty-seconds` (1.21.2+, default 60) — the free Sleep baseline

### 3b. Vanilla `pause-when-empty-seconds` (1.21.2+, default 60) — the free Sleep baseline

- Mojang-native: after N s with zero players the server stops ticking (entities/redstone/daylight) but stays up, keeps answering pings/joins; first join resumes in a tick or two. No watchdog issue (cooperative, not a freeze). `server.properties` default file confirms `pause-when-empty-seconds=60`.
- RAM: unchanged. CPU: ~idle. Wake: ~instant. Verdict: **enable everywhere** (`PAUSE_WHEN_EMPTY_SECONDS`); it composes with everything below and is the only "sleep" that needs no proxy work.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 3c. `itzg/mc-router` autoscale (Go, closest prior art to carbon-panel's proxy)

### 3c. `itzg/mc-router` autoscale (Go, closest prior art to carbon-panel's proxy)

- Raw TCP proxy routing by handshake hostname; `IN_DOCKER` discovery via the Docker event stream (`mc-router.host` label); `-auto-scale-up` starts/unpauses stopped containers on access, `-auto-scale-down` gracefully stops after `-auto-scale-down-after` (default 10m); `-auto-scale-asleep-motd` / `-auto-scale-loading-motd` answer pings while down/booting; `-auto-scale-wait-timeout` default 60s **with the explicit caveat "Since the Minecraft Java client has a strict connection timeout of 30 seconds, configuring this value above 30s is not recommended for player join connections"**.
- Webhook scaler mode (`-auto-scale-webhook-url`, `{"action":"up/down"}`, optional `{"backend":...}` override) lets a **separate control plane own Docker** while the proxy stays least-privilege (no socket/mount) — the exact shape carbon-panel wants (proxy → Go backend → Docker). `-webhook-require-user` = scale only on real logins, not pings; `-webhook-wake-timeout` default 60s; `-connection-rate-limit` default 1/s; allow/deny lists per server.
- RAM scaled-to-zero: **0**. Wake: full cold boot. Verdict: **copy this contract** (asleep/loading MOTD, wait-timeout ≤30s for joins, webhook split, rate-limit, require-user).


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 3d. `timvisee/lazymc` (Rust, second-closest prior art) — the hold-pattern reference

### 3d. `timvisee/lazymc` (Rust, second-closest prior art) — the hold-pattern reference

- Proxy binds the public port, "handles all incoming status connections until the server is started and then transparently relays/proxies the rest. All without them noticing"; ~3 KB idle; client-occupation modes **Hold** (hold clients while the server starts, relay when ready), Kick (starting message), Forward, experimental Lobby; graceful sleep via RCON/`SIGTERM`; `PROXY`-header real-IP support.
- Verdict: **read its protocol handling before writing Go equivalents**; Hold ≤30s covers vanilla/Paper boots with zero extra RAM.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 3e. Velocity + Limbo hold (for slow/modded boots past the 30s client timeout)

### 3e. Velocity + Limbo hold (for slow/modded boots past the 30s client timeout)

- `LimboAutoServer` (Velocity plugin on `LimboAPI`): on login, ping backend; if offline, park the fully-logged-in player in a proxy-side virtual world ("waiting room"), run the backend `start` command, release all waiters together when responsive; `autoShutdownDelay` stops the backend after last leave. Fixes `AutoServer`'s flaw of denying the first connection (client stuck in login timeout on slow Fabric starts).
- Independent field report (spelk.de "Minecraft Server on Demand", 2025-09): always-on Limbo lobby + Velocity `try=[limbo, main]` + 1s transfer check + Python `mcstatus`/`mcrcon` power loop with `save-all` → `stop` → power-off and grace periods — seamless to players, hardware fully off when idle.
- Cost: one shared always-on proxy JVM (~200–400 MB), not per-server. Per-backend idle RAM: **0**. Verdict: **optional Tier-B hold** for modpacks; not needed for vanilla/Paper ≤30s.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 3f. Distinguishing ping from login (the core proxy policy fix)

### 3f. Distinguishing ping from login (the core proxy policy fix)

- Java handshake carries `protocol version, server address, port, next-state`: **1 = status, 2 = login**. List refresh = handshake(1) + Status Request (+Ping/Pong), then disconnect. Join = handshake(2) → Login Start (username/UUID → encryption/profile).
- Policy every reference implementation converges on: **next-state 1 → answer from cache/config, never touch Docker; next-state 2 / Login Start → start/unpause, hold, forward when healthy.** mc-router (`-webhook-require-user`), lazymc (status handled while down), LimboAutoServer (act on login path) all do this. Carbon-panel's proxy already parses the handshake — the work is purely this branch + a ping cache.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 3g. JVM heap shrink (hygiene, not sleep)

### 3g. JVM heap shrink (hygiene, not sleep)

- Collectors can uncommit free heap after GC (G1 periodic GC/JEP 346 Java 12+, ZGC/JEP 351, Shenandoah; Serial needs full GCs; Parallel reluctant). Knobs: `-XX:MaxHeapFreeRatio/MinHeapFreeRatio`, `-XX:-ShrinkHeapInSteps`, `G1PeriodicGCInterval`, or `jcmd <pid> GC.run`. Native `malloc_trim`/jemalloc threads are marginal (heap dominates).
- Hard limits: only heap uncommits (Metaspace/stacks/code-cache/direct buffers stay); **if `-Xms == -Xmx`, shrinking is disabled by construction** — set `-Xms` low (e.g. 512M) with `-Xmx` high. Realistic idle floor for Paper: still hundreds of MB. Verdict: combine with pause-when-empty for running servers; never call it sleep.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 3h. CRIU checkpoint/restore ("wake from disk") — not viable for MC Java now

### 3h. CRIU checkpoint/restore ("wake from disk") — not viable for MC Java now

- CRIU dumps anon memory/fds/threads to image files; `docker checkpoint create / docker start --checkpoint` remains **experimental** (daemon `experimental:true`, host CRIU, `--security-opt seccomp:unconfined`, no TTY, established-TCP restore needs out-of-band `tcp-established` config; Podman is the recommended frontend). The freezer's documented purpose is exactly to quiesce tasks *so checkpoint code can walk /proc* — freeze and checkpoint are companions, not alternatives.
- HotSpot reality: fails on eventpoll/timers/sockets/JNI-mapped natives; images ≈ heap size (GBs) so restore page-faults everything back in — barely faster than boot. The viable branch is **CRaC** (checkpoint at a defined point, e.g. post-boot pre-accept; cooperative socket close/reopen) on CRaC-enabled JDKs — no mainstream Paper/Purpur support. Player TCP cannot usefully survive across stop/start anyway (new netns/ports); the proxy must re-accept regardless. Verdict: **skip**; full-stop + proxy-hold dominates on simplicity.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 3i. Full-stop + on-demand start behind a holding proxy (the Deep Sleep)

### 3i. Full-stop + on-demand start behind a holding proxy (the Deep Sleep)

- Idle RAM: **0** (no process; only world files + image layers on disk). CPU 0. Cold start reality (vanilla/Paper, SSD, warm image): **10–30s** JVM + world + plugins; heavy modpacks 1–3+ min; first-join chunk I/O adds seconds.
- Two hold tiers (from §3c–3e): **Tier A** (Go proxy, zero extra RAM): asleep/loading MOTD + hold-or-kick-with-retry for ≤30s boots. **Tier B** (Velocity+Limbo, ~300 MB shared): completes login at proxy, parks players, transfers on ready — only tier that hides slow boots.
- Stability non-negotiables: graceful stop (`save-all` → `stop` via RCON or `docker stop` with adequate `stop_grace_period`; verify `session.lock` release) or trade RAM for corruption; never auto-stop with any connection (including RCON/query) active; single-flight start per server (concurrent joiners share one boot); forward only on SLP/health success, not TCP-open; serialize start/stop; cap wait-timeout at 30s for Tier A.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 4. Recommended architecture for carbon-panel

## 4. Recommended architecture for carbon-panel

```
                    ┌─ ping (next-state 1) → cached MOTD, never wakes ─┐
Internet → :25565 → Go proxy ─┤                                         ├→ per-server backend
 (single port)      (handshake parse,   └─ join (next-state 2/Login) → control plane ─┘   (docker run/
                     rate-limit, ping                               single-flight docker start,    pause/full-stop,
                     cache, hold/kick)                              health-gate, then relay)       RCON save+stop)
```

- **Sleep (default on, per server):** `pauseWhenEmptySeconds=60` on every server + `-Xms` low hygiene. Optionally cgroup-freeze after N min idle for CPU, woken only by §3f login intent. Expected: CPU ~0, RAM full, wake ms, no `Can't keep up` if native pause is the primary (freeze still needs `max-tick-time=-1` + Paper watchdog off while frozen).
- **Deep sleep (opt-in per server):** `docker stop` (graceful) after M min with zero *join-intent* connections; proxy serves asleep MOTD ("Server is asleep — join to wake"); on login intent: `docker start` (single-flight), loading MOTD, hold ≤30s (Tier A). Optional Tier-B Velocity+Limbo sidecar for modded fleets.
- **Idle source of truth:** proxy connection/join counts + RCON `list`, not container pingability. A frozen/stopped server being unreachable must mean "asleep", never "dead → restart" (kills the auto-stop restart loop). Remove or gate the legacy itzg `AUTOPAUSE/AUTOSTOP` env passthrough so only one layer owns lifecycle.
- **Stop/start serialization:** one in-flight transition per server; joiners during boot share it; stop requires zero players *and* zero in-flight logins *and* expired grace; health-gate = successful SLP status (or RCON `list`) before relay.
- **What not to build:** RAM-saving freezer, HotSpot CRIU, heap-shrink-as-sleep, knockd/SYN wake, wake-on-ping.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — 5. Suggested build order (small, stable increments)

## 5. Suggested build order (small, stable increments)

1. Proxy policy (§3f): ping-cache + wake-only-on-login-intent + rate-limit/debounce. Fixes the log loop even before any lifecycle change.
2. Baseline Sleep: default `pauseWhenEmptySeconds`, `-Xms` guidance, `max-tick-time`/watchdog runbook for any remaining freeze path.
3. Deep sleep Tier A: graceful stop + single-flight start + asleep/loading MOTD + 30s hold/kick + health-gate. One server type first (vanilla/Paper).
4. Idle-truth + anti-flap: proxy/RCON-sourced idleness, stopped ≠ dead, legacy env passthrough gated off.
5. Tier-B limbo sidecar only if modded boots exceed 30s in practice. Revisit CRaC only when Paper-family ships support.


---

# Source: docs/research/minecraft-sleep-deep-sleep.md — Sources (primary first)

## Sources (primary first)

- itzg autopause doc (timeouts KN/EST/INIT, knock interface, watchdog `MAX_TICK_TIME=-1`, Paper `-Ddisable.watchdog=true`, 1.21.2 native-pause note): https://github.com/itzg/docker-minecraft-server/blob/master/docs/misc/autopause-autostop/autopause.md
- itzg discussion #3873 (pause/knock loop, RCON flush-before-pause, any-inbound-TCP wakes, public-server ineffectiveness): https://github.com/itzg/docker-minecraft-server/discussions/3873
- itzg/mc-router (autoscale up/down, asleep/loading MOTD, wait-timeout + 30s client-timeout caveat, webhook scaler `{"action":"up/down"}`, `-webhook-require-user`, rate-limit, Docker event discovery): https://github.com/itzg/mc-router
- timvisee/lazymc (status-handling while down, Hold/Kick/Forward/Lobby occupation, RCON/SIGTERM graceful sleep): https://github.com/timvisee/lazymc
- LimboAutoServer (login-path lazy start, limbo waiting room, shared startup, `autoShutdownDelay`): https://modrinth.com/plugin/limboautoserver
- Velocity on-demand field report (limbo → main transfer, `try=[limbo, main]`, mcstatus/RCON power loop, save-all → stop → power-off): https://blog.spelk.de/posts/2025-09-22-minecraft-mcboot/
- `server.properties` / `pause-when-empty-seconds=60` default: https://minecraft.wiki/w/Server.properties
- Kernel cgroup freezer purpose (quiesce tasks so checkpoint code can inspect them; SIGSTOP sequences "not always sufficient"): https://www.kernel.org/doc/Documentation/cgroup-v1/freezer-subsystem.txt
- CRIU checkpoint/restore design + Docker-experimental status (host CRIU, unconfined seccomp, no TTY, established-TCP caveats): https://criu.org/Checkpoint/Restore and https://forums.docker.com/t/using-criu-for-checkpointing-docker-containers/149448


---

# Source: docs/plans/carbon-mine-modpack-registry.md

<!-- SPDX-License-Identifier: MPL-2.0 -->

# carbonmine mod and modpack registry

Product and feasibility proposal · 26 November 2026

A server owner shares a link once. Months later, a returning player can open their launcher, see exactly which pack the community is playing, update and join. The same self-hosted registry gives authors a home for their own mods and helps owners find mods, modpacks and server plugins from other registries. The long-term aim is a useful Carbon page for every project an instance can lawfully cover, with its author and source visible. Start with communities that maintain custom packs and regularly help players through updates.


---

# Source: docs/plans/carbon-mine-modpack-registry.md — The experience to build

## The experience to build

**Server owner.** Open the community pack in Modpack Studio, prepare a release and preview the files players will receive. For example, a release might update a shared mod, add a client performance mod and leave a server administration mod out. Include only explicitly selected pack files. Worlds, credentials and server administration files stay outside the publication input. Test the release, deploy the matching server version through the usual process, then mark that release current and share the community link. Preparing the next release leaves subscribers on the current one. If the server returns to an older build, the owner can recommend the matching earlier player release through the same link.

**Player.** Open the link in Carbon Desktop, review the community, publisher, Minecraft and loader versions, content and download size, then install and join. On returning, see what changed since the installed release and choose when to update. Desktop downloads missing files, switches after verification and preserves player-owned settings and saves. If a required mod disappears upstream, the player sees its name and the previous installation stays usable where compatible. The server decides which clients may join.

**Mod author.** Publish a versioned mod on a chosen Carbon instance, credit contributors, specify supported Minecraft versions and loaders, and state the terms for its files and page materials. A pack owner can pin that exact version and review later releases. An author who already publishes elsewhere can supply a link to their original project or explicitly authorize a Carbon publication. Only an authorized publication appears as published on Carbon.

**Browsing the catalog.** Search the sources enabled on this instance, filter by content type and game version, and open a stable Carbon project page. Show the author, original project link, publication source, compatible releases, source of each download, and when the information was last checked. A page can also show which local packs use the mod and which release each has pinned. A new upstream release prompts the owner to review it. Subscribers receive it when the owner promotes a new pack release. Server and proxy plugins belong in the server workflow.


---

# Source: docs/plans/carbon-mine-modpack-registry.md — What already exists

## What already exists

| Implementation | What it shows | Implication for Carbon |
| --- | --- | --- |
| Modrinth Server Projects and Hosting | A server project can name a published pack or an uploaded custom pack. The app installs a linked instance and receives updates. Modrinth Hosting also offers player/server content selection, invitations and an export for other launchers. | This is the closest player and owner experience. A community happy with Modrinth has a ready-made option. Carbon has to earn adoption through operator-controlled hosting and the owner's release workflow. [Server Projects](https://modrinth.com/news/article/introducing-server-projects/) · [Hosting player sync](https://modrinth.com/news/article/server-play/) |
| packwiz | An owner serves the pack over HTTP(S). Players import a prepared launcher instance whose pre-launch installer checks for updates. It supports client-only and optional mods. | Start here for a community comfortable preparing an instance. Compare Carbon against this working self-hosted workflow in the pilot. [packwiz distribution guide](https://packwiz.infra.link/tutorials/installing/packwiz-installer/) |
| Technic Solder and SKCraft | Solder exposes separate recommended and latest builds and supports per-mod cache reuse. SKCraft can publish a package list and manifests to a static website. | Keep a deliberate owner-controlled current release. Ordinary static hosting can serve a first version. [Solder build selection](https://docs.solder.io/api/read/modpacks/) · [Solder downloads](https://docs.solder.io/) · [SKCraft publishing](https://github.com/SKCraft/Launcher/wiki/Creating-Modpacks) |
| AutoModpack | With its mod installed on both server and client, players can connect and sync the server's pack. | A good existing choice for groups happy to install that mod. Carbon's launcher can prepare the instance before the first game launch, even while the server is offline. [AutoModpack workflow](https://github.com/Skidamek/AutoModpack#%EF%B8%8F-how-the-magic-happens) |
| Prism Launcher | Prism imports a hosted `.mrpack`. Version 11 added a user-triggered update from a URL for compatible local packs. A server owner separately requested automatic updates from a single community link. | A portable archive gives existing players an immediate option. Automatic following of Carbon releases requires a launcher integration. The request gives us a pilot use case, with demand still to measure. [Prism import](https://prismlauncher.org/wiki/help-pages/zip-import/) · [Update implementation](https://github.com/PrismLauncher/PrismLauncher/pull/4474) · [Owner request](https://github.com/PrismLauncher/PrismLauncher/issues/4378) |
| Modpack Index and Repology | Modpack Index's Sodium page links both upstream registries, lists loaders and shows pack usage. Repology gives one software project a page comparing versions across repositories. | Carbon can add community-specific value by identifying the packs an update affects. These examples demonstrate the user experience. Each operator's access and redistribution rights depend on its own arrangements. [Sodium on Modpack Index](https://www.modpackindex.com/mod/17335/sodium) · [zlib on Repology](https://repology.org/project/zlib/versions) |


---

# Source: docs/plans/carbon-mine-modpack-registry.md — First version and division of responsibility

## First version and division of responsibility

- **Publisher and registry.** Start with one Java pack, one qualified loader, one publisher and one current release per community link. Let Studio call a small publisher that can also run independently of Panel. Have it write immutable, validated player releases, release notes and a signed record naming the current release and its digest to a directory an ordinary HTTPS host can serve. Publish the selection last so an interrupted upload keeps the previous release current. An owner can withdraw a bad release and explicitly select an earlier one. That changes what is offered to players. Server deployment and world recovery remain operator actions.
- **Carbon Desktop.** Desktop owns publisher trust on first use, verification, local file reuse, update consent, recovery, Microsoft sign-in and containment of setup code, mods and game processes. A publisher signature identifies who approved a set of bytes. Only the launcher and player grant local permissions. Another launcher consuming the registry owns its own execution policy. [Carbon Desktop requirements](../research/carbon-desktop-requirements-and-development-plan.md) · [Client isolation plan](carbon-mine-client-isolation.md)
- **Other launchers.** Start with a valid client-side `.mrpack` as the release payload wherever it represents the pack. It already describes Minecraft, loader, files, sources, hashes and overrides. Document the small, versioned public read interface and share example releases with the Desktop team. Test the archive and its real download URLs in Prism, since launchers can restrict download hosts. Read the current release with a tiny independent client. Public reads should work without a Carbon account, Panel session or running game server. Revisit a standalone sync standard when a second launcher has real integration needs. [Modrinth pack format](https://support.modrinth.com/en/articles/8802351-modrinth-modpack-format-mrpack)


---

# Source: docs/plans/carbon-mine-modpack-registry.md — Self-hosting, mirrors and registry modules

### Self-hosting, mirrors and registry modules

Anyone can run an independent Carbon instance, choose its publishers and sources, and operate without the main Carbon instance. A read-only mirror can serve authorized copies of specific releases. Preserve the original publisher, release signature and digest, and identify the serving mirror separately. An independent operator can publish their own releases under their own identity.

Give each external registry its own optional module. Record which content it supplies and whether it supports project links, live search and display, update checks, metadata caching, history retention, upstream downloads, and mirroring. Enable each operation only to the extent the provider terms and applicable content rights allow. Keep source project and release identifiers distinct. Combine cross-posted projects only when the author or an authoritative link confirms the match. When a provider is unavailable, show which results are missing or stale and keep the native catalog usable.


---

# Source: docs/plans/carbon-mine-modpack-registry.md — Licensing and source coverage

### Licensing and source coverage

| Source | Proposed first integration | What needs to be settled before expansion |
| --- | --- | --- |
| Carbon authors | Allow trusted authors to publish mods and packs. Keep the author, license or grant, notices, scope and version with each release. Distinguish publishing on one instance from permission for third-party mirrors. | Cover descriptions, artwork, third-party assets and compiled files under their applicable terms. Offer a correction, withdrawal and takedown path. Open uploads to the public when an operator can handle those requests and moderate submissions. |
| Modrinth | Use stable project references and the official API for the proposed on-demand display of project and release details. Link to the author and upstream download. Modrinth grants conditional API query and display rights and recommends stable IDs for long-lived references. | The API grant is revocable and cannot be sublicensed. The general terms restrict automated copying and describe use as personal and non-commercial. I found no published cache duration for descriptions or blanket grant for copying the catalog. Ask about commercial instances, bulk update tracking, field-level retention and onward distribution before relying on them. [Terms](https://modrinth.com/legal/terms/) · [Developer guidance](https://docs.modrinth.com/api/) |
| CurseForge | Start with project-page links supplied by the author or pack owner. Its published third-party API terms prohibit caching API-derived data and using the API to build a competing service. Authors can also disable third-party distribution. | Seek separate written terms for a Carbon registry integration before enabling API-backed search or indexing. Establish what independent operators may do and how author opt-outs affect availability. An author can separately supply their own files directly to Carbon under an appropriate grant. [API terms](https://support.curseforge.com/support/solutions/articles/9000207405-curseforge-3rd-party-api-terms-and-conditions) · [Author controls](https://support.curseforge.com/support/solutions/articles/9000207877) |
| PaperMC Hangar | Use Hangar as the second module to evaluate. Show a server or proxy plugin with its supported platform and an action to open the upstream project. Hangar documents an API and supports platform-specific releases. | Review permitted metadata use, update checks and retention before enabling them. Hangar's terms give it rights to distribute through its service, and authors retain rights in their work. Check the specific grant for copying descriptions, artwork or plugin files to Carbon and its mirrors. [Hangar overview](https://papermc.io/news/hangar-papermcs-plugin-repository/) · [Hangar terms](https://hangar.papermc.io/terms) |

**What to agree with each provider.** Explain that independent operators will run public searchable catalogs with permanent project URLs and optional mirrors. Seek written clarification where existing terms leave gaps. Record which fields can be displayed, cached temporarily, retained as history or redistributed to another operator. Cover descriptions, changelogs, images, release metadata and file downloads separately. Agree how to refresh data, handle edits and deletions, credit creators and respond to withdrawals. Record the source and review date for each permission, including applicable author licenses. Attribution remains visible regardless of the permitted storage method.

**Default while rights are unclear.** Keep Carbon's own records of the community's choices, including authorized project references and pinned versions. For permitted on-demand display, respect response cache directives and replace or remove stale descriptions when the source changes. A missing cache lifetime supplies no grant to retain a permanent copy. Use original or author-supplied page content where appropriate. For an external file, offer an authorized upstream download or an upstream project link. Enable mirror storage only for releases with documented redistribution rights, observing attribution, notices and any further license obligations.


---

# Source: docs/plans/carbon-mine-modpack-registry.md — Feasibility and operating costs

## Feasibility and operating costs

The cheapest useful experiment serves signed pack releases over static HTTPS. Live provider search, scheduled update tracking and moderation add operating costs as an instance enables them. Keep pack installation independent of the catalog search service. The owner needs a durable address, backups of releases and signing material, and a recovery procedure for a lost or changed key. Use an established update-signing implementation and exercise trust, freshness and recovery with Desktop. Retain authorized releases for retries and deliberate rollback. Access-controlled distribution also requires authenticating reads to protected metadata and files. [Update security model](https://theupdateframework.io/docs/security/)

**Content availability is the main publishing constraint.** Prefer authorized upstream downloads pinned to exact bytes. Host community-authored configs and files the operator may redistribute. CurseForge authors can disable third-party distribution. Flag an unavailable required file by name before promotion and keep the previous release current. A provider can also remove a file after publication. An illustrative cold install of 1 GB of operator-hosted content by 50 players costs about 50 GB of operator egress before retries. Provider-direct files and reuse of unchanged files reduce that bill. [CurseForge distribution controls](https://support.curseforge.com/en/support/solutions/articles/9000207877)

**Studio gives Carbon an authoring path, but its export needs qualification.** In the reviewed main revision, the exporter can omit entries with no download URL, and the per-file hash helper returns at most one digest. The published `.mrpack` definition requires both SHA-1 and SHA-512 for downloaded files. Validate the intended player file list against the export and verify the actual bytes before offering an install. [Reviewed exporter](https://github.com/athNdev/carbon-panel/blob/33650c5e59eea7f6fa3db0b1ac2aaef4dd5318d2/internal/packwiz/packwiz.go#L1085-L1141) · [Hash handling](https://github.com/athNdev/carbon-panel/blob/33650c5e59eea7f6fa3db0b1ac2aaef4dd5318d2/internal/packwiz/packwiz.go#L988-L1011) · [Archive requirements](https://support.modrinth.com/en/articles/8802351-modrinth-modpack-format-mrpack)


---

# Source: docs/plans/carbon-mine-modpack-registry.md — What would justify shipping it?

## What would justify shipping it?

Start the registry and Desktop together with two releases of a real community pack and one deliberately unavailable dependency. Compare two ordinary update cycles with the community's current method. Record owner minutes per release, players who join without help, update-related support requests, and how many players will use Desktop again. Demonstrate a clean install and multiplayer join, an update through the original link, a failed download that preserves the prior instance, an owner-directed return to the earlier release, and a Prism import of the same player content.

**Pilot.** Include a trusted author's own mod and an externally referenced project in the pack. Test a permanent page for each, an owner-selected update and installation from an independently hosted registry. Exercise a permitted mirror with the author's release and check that the launcher still identifies its original publisher. Expand pack delivery if owners can publish unaided and players need less support than with their current workflow. If a simple export works as well, direct pack delivery investment there.

**Catalog expansion.** Add a second provider with a different content type, starting with Hangar once its permitted uses are established. Demonstrate a search across enabled sources and a useful project page when a source is offline, edited or withdrawn. Expand toward full permitted coverage as sources authorize indexing and history. Measure whether maintainers discover compatible updates and identify affected packs. Wider mirror networks, open public submissions and a standalone sync standard each need separate evidence of demand.


---

# Source: docs/plans/carbon-mine-modpack-registry.md — Decisions for the owner

## Decisions for the owner

1. **Which community and pack should go first?** Prefer a group maintaining a customized Java pack that updates regularly. Its actual mod sources, loader and current launcher determine how representative the pilot is.
2. **Can anyone with the link download the player pack, or must downloads be restricted to members?** Start with an unlisted, publicly readable link if the pilot permits it. Member-only access changes hosting, invitations and third-party launcher compatibility. The game's allowlist remains a separate decision.
3. **Should the intended provider agreements cover commercial operators from the start?** I would ask for both community and commercial self-hosting, including the right for independent operators to serve approved metadata. The answer may affect which sources an operator can enable.


---

# Source: docs/plans/carbon-mine-client-isolation.md

# carbonmine client isolation implementation plan

**Proposed desktop architecture · 26 November 2026**

Build a protected Minecraft Java launcher for Windows first, then desktop Linux.
The first deliverable installs a signed test pack, runs its bootstrap and game
under one instance boundary, and saves a playable world in a native game window.


---

# Source: docs/plans/carbon-mine-client-isolation.md — Trust boundary

## Trust boundary

~~~text
Self-hosted registry → Carbon Desktop verifies and stages → OS runner starts instance
                                                            â””â”€ bootstrap, loader, game and children
Carbon Desktop retains account state, network policy and protected save snapshots.
~~~

Carbon Desktop owns release resolution, downloads, updates and process
supervision. Authentication, network and save brokers run on the host outside
the pack’s process tree. Registry responses, archives and all pack code are
untrusted input. A valid signature identifies the publisher and release bytes.
Carbon and the local user determine the permissions.

- **One boundary per installed instance.** Generate and persist a random local
  instance ID on install. Cloning or installing the same pack again creates a
  new ID, filesystem root and OS isolation identity. Each launch gets a fresh
  process tree and scratch space. Updating retains the installed ID, saves and
  grants. Wider access requires a new explicit local grant.
- **Verify before activation.** Resolve the channel to a signed, immutable
  release authenticated against a locally trusted publisher key and freshness
  policy. Resolve platform-specific digests. Bound artifact count, network
  time and bytes, and archive expansion. Validate URLs, redirects and output
  paths. Reject path traversal, ambiguous platform paths and symlink or reparse
  targets that cross the staging root. Verify size and digest before atomically
  publishing files to a launcher-owned cache exposed read-only to instances.
- **Contain the first instruction.** Establish the filesystem, process, display,
  IPC and network policy before starting any pack-directed code. This includes
  setup scripts, Forge installers, KubeJS, native libraries and descendants.
  Pass a clean environment and only the handles, descriptors and broker
  endpoints the launch needs. Keep generated loader files inside the instance.


---

# Source: docs/plans/carbon-mine-client-isolation.md — Runner contract

## Runner contract

Both backends probe host support, prepare and start an instance, report
readiness and exit, stop its process tree, and remove its resources on explicit
request. A launch request carries the local ID, verified release digest, resolved
paths, entry point and locally approved capabilities. The runner reports the
effective policy and unavailable capabilities. If a required policy cannot be
applied or verified, stop before executing pack code and explain the blocker.

| Backend | Enforcement and presentation |
| --- | --- |
| Windows | Bind the install to a unique AppContainer profile and scope ACL grants to its directories and file roles. Start the root process with the AppContainer token and place it in a Job Object before it can run. Restrict inherited handles, prevent job breakaway and use job limits and teardown for the full tree. Qualify native window, graphics, input and audio access under that profile. |
| Linux | Use bubblewrap with private mount, PID, user and network namespaces, a minimal root, seccomp and explicit read-only and writable mounts. Each launch builds fresh namespaces from its persistent instance policy. Use scoped Wayland access or a private per-instance Xwayland display. Pass only required device, audio and IPC resources. Use cgroups where supported and report the limits actually applied. |

Use Pandora’s MIT-licensed implementation as a reference. Before vendoring the
Modrinth draft, confirm reusable licensing for the pinned code and dependencies
and identify who will maintain the integration. [Pandora license](https://github.com/Moulberry/PandoraLauncher/blob/2d83d6f22c43e804d9b544e8dc98d49d4874e3af/LICENSE) · [Modrinth sandbox draft](https://github.com/modrinth/code/pull/7758)


---

# Source: docs/plans/carbon-mine-client-isolation.md — Connections and saves

## Connections and saves

**Default to offline.** Block raw host network access and allow internal
loopback only where the sandbox can scope it to the instance. For multiplayer,
broker only approved game-server routes with local destination rules and a
per-launch identity. Revalidate resolved destinations before connecting and
require an explicit grant for LAN access. Keep long-lived Microsoft tokens and reusable Minecraft
bearers in the trusted launcher. Give the game short-lived, scoped access to
the minimum session operations it needs. Mods share the game session’s authority
and can send data the instance can read to any permitted destination.

| Data | Lifetime and access |
| --- | --- |
| Verified releases and runtimes | Shared immutable cache. Carbon writes verified entries. The instance reads its selected release and runtime. |
| Temporary files and pipes | Private to the launch. Close and clean up after the tree exits. |
| Saves, settings and generated loader files | Writable by that instance. Preserve across launches and updates. |
| Save snapshots and credentials | Stored outside instance access. Carbon brokers explicit backup, restore, import or export. |

Hold one writable launch lease per instance. Stage updates beside the active
release and switch the release pointer atomically while the instance is stopped.
Take a protected, restorable snapshot before a world migration. An interrupted
update leaves the last verified release active if local policy still permits it.
Check world format compatibility before rollback. On shutdown, allow a bounded
normal save, then terminate leftover children, close broker access and clean up
scratch space. Reconcile interrupted operations on restart. Reclaim persistent
profiles and grants on explicit removal or disposable-instance teardown. Make
keeping, exporting or deleting saves an explicit choice.


---

# Source: docs/plans/carbon-mine-client-isolation.md — Build sequence and acceptance gates

## Build sequence and acceptance gates

| Milestone | Deliverable and gate |
| --- | --- |
| 1. Windows developer slice | Implement the common runner contract and Windows backend. Use a developer-signed static registry fixture with approved Minecraft assets, a benign bootstrap that spawns a child, and an offline demo. Install the same release twice. Verify distinct AppContainer identities, inherited containment, own-instance writes, sibling and read-only artifact denials, and a successful save and relaunch in a normal window. Bad signatures, unsafe paths and unavailable isolation must stop the launch. Interrupted updates must preserve existing data. |
| 2. Native Linux and loader compatibility | Run the same contract suite on supported native Linux desktops. Qualify display, input, audio and process cleanup. Exercise representative Forge setup, KubeJS and JNI fixtures on both OSes, plus concurrent instances, crashes, grant changes and save restoration. |
| 3. Brokered online play | Verify approved online-mode joins and reconnects, then test denied host, LAN and Internet routes unless explicitly permitted. Check the game, descendants, logs and crash output for reusable credentials. Qualify secure chat, Realms and mod-specific services individually before advertising them. |
| 4. Release qualification | Test clean installs, updates and rollback across the supported OS, driver and compositor matrix. Record effective controls, negative probes, frame pacing and input and audio results. Publish profile capabilities and release only profiles that pass their claimed gates. |


---

# Source: docs/plans/carbon-mine-client-isolation.md — Pilot evidence

## Pilot evidence

- **Windows.** The direct Modrinth harness used revision 3582fb7. Two
  AppContainer identities passed child-inheritance, own-instance, sibling and
  read-only file probes. Network evidence covers a disposable loopback listener.
  Minecraft Java 1.21.11 opened a normal window and saved a demo world. The player
  reported smooth gameplay and working audio. FPS was unmeasured. The Prism
  draft built after path adjustments and passed a version smoke test. The live
  game ran through the harness. [Windows evidence](../research/carbon-mine-registry-and-client-feasibility.md#native-windows-pilot-results) · [Backend revision](https://github.com/modrinth/code/commit/3582fb7583a94c58ee0a4ed67ffc9d45102d2de3)
- **Linux.** Two upstream bubblewrap instances under WSL2 passed targeted file
  and child-process checks. Native Linux desktop gameplay is deferred. [Linux evidence](../research/carbon-mine-registry-and-client-feasibility.md#linux-filesystem-pilot)


---

# Source: docs/runbook-server-operations.md

# Server lifecycle operations

The panel records a journal row before it creates, starts, stops, restarts,
deletes, or migrates a server container. The row holds a per-server lock until
the mutation finishes or startup has observed the container.

A repeat of the same client `request_id` for the same server and action does
not run that mutation twice. A new attempt after a failure uses a new
`request_id`.


---

# Source: docs/runbook-server-operations.md — When a server stays locked

## When a server stays locked

If the panel restarts while a mutation is in progress, startup reads the
container from Docker and releases the lock when that read succeeds. If the
daemon cannot be reached, the lock stays and the panel retries the read until
the daemon answers. Nothing is deleted while the outcome is unknown.


---

# Source: docs/runbook-server-operations.md — List and release a lock

## List and release a lock

Both commands open the panel database and exit. They do not start the API and
they do not change containers.

```sh
carbon-panel -config config.yaml -operations list
carbon-panel -config config.yaml -operations resolve -operation-id <id> -operation-note "container was already stopped"
```

`resolve` is the operator escape hatch when the daemon will not return and the
container has been checked by hand. It records the note, marks the row
recovered, and clears the lock. It does not stop, remove, or prune containers.


---

# Source: docs/runbook-server-operations.md — Release a port left by detach

## Release a port left by detach

Detaching a server removes its panel row and leaves the container, the world,
and the host port lease. After the container is stopped by hand, release the
lease so another server can use the port:

```sh
carbon-panel -config config.yaml -operations ports
carbon-panel -config config.yaml -operations release-port -server-id <server-id>
```

`release-port` refuses while that server row still exists. It does not stop
the container or delete the world.

Finished rows are deleted after 30 days. A row that still holds a lock is kept.


---

# Source: docs/runbook-sleep-baseline.md

<!--
SPDX-License-Identifier: MPL-2.0
This Source Code Form is subject to the terms of the Mozilla Public
License, v. 2.0. If a copy of the MPL was not distributed with this
file, You can obtain one at https://mozilla.org/MPL/2.0/.
-->


# Sleep baseline runbook — pause-when-empty + freeze watchdog (MINE-119)


---

# Source: docs/runbook-sleep-baseline.md — Sleep baseline (default on for new servers)

## Sleep baseline (default on for new servers)

- New servers get `PAUSE_WHEN_EMPTY_SECONDS=60` (`internal/db/store.go`
  `CreateDefaultServerConfig`, UI default in `internal/db/models.go`).
  Vanilla 1.21.2+ then stops ticking ~60s after the last player leaves:
  ~0 CPU, full RAM, instant wake on join, no watchdog involvement
  (cooperative pause, not a freeze).
- Override per server (`pauseWhenEmptySeconds`) or fleet-wide via global
  settings; `0` disables native pause.
- Keep `-Xms` low (e.g. 512M) with `-Xmx` high so the JVM can uncommit idle
  heap; `Xms == Xmx` disables shrinking by construction.


---

# Source: docs/runbook-sleep-baseline.md — Freeze path watchdog (only if cgroup-freeze hibernation is used)

## Freeze path watchdog (only if cgroup-freeze hibernation is used)

Freezing stops the JVM clock while wall-clock advances, so on resume the
tick loop observes one giant delta. Without these, the watchdog treats the
freeze as a crashed tick and force-kills the server (exit 1) — surfacing as
`Can't keep up! … ticks behind` followed by restarts:

- `MAX_TICK_TIME=-1` (`max-tick-time` in `server.properties`).
- Paper/Purpur: `-Ddisable.watchdog=true` (`JVM_DD_OPTS=disable.watchdog:true`
  on itzg images).
- Never freeze while players are online; never run freeze timers and native
  pause against each other — native pause is the primary, freeze is CPU garnish.

Background: `docs/research/minecraft-sleep-deep-sleep.md`.


---

# Source: docs/runbook-sleep-baseline.md — Deep sleep (MINE-121, opt-in per server)

## Deep sleep (MINE-121, opt-in per server)

Zero RAM/CPU idle: the container is fully stopped, the proxy retains the
route and serves a cached MOTD (`Server is asleep - join to wake it up!`,
`Server is waking up - join to connect!` while booting). Status pings never
boot; a real join boots the container (single-flight, concurrent joiners
share one boot), holds the client up to ~25s, and relays once the SLP health
gate passes. Past the budget the client is hung up and retries (pings show
the loading MOTD meanwhile).

- Opt in: `auto_deep_sleep=true`, `deep_sleep_timeout_minutes` (default 30).
  Like `auto_hibernate`, these are operator/DB-set (no UI toggle yet).
- Sleep is graceful: RCON `save-all` → RCON `stop` → wait for JVM exit
  (`session.lock` released) → docker-stop backstop. Status becomes
  `deepsleep` only after the container exits.
- Wake: container start → Docker running → status `running` → route refresh
  → proxy SLP gate → relay. The reconciler treats `deepsleep` as stable and
  never heals it; `stopped` still means "operator-stopped, no route".
- Slow/modded boots past ~25s need Tier-B limbo hold (MINE-123); Tier A
  covers vanilla/Paper. On hold timeout the client gets a Login Disconnect
  message ("still waking up, join again") instead of a bare hangup.


---

# Source: docs/runbook-sleep-baseline.md — Tier-B limbo: deferred, with trigger criteria (MINE-123)

## Tier-B limbo: deferred, with trigger criteria (MINE-123)

A Velocity+Limbo sidecar (LimboAutoServer pattern) would hold logins past
the ~30s client timeout for slow boots, but costs an always-on JVM (~300MB
shared), forwarding-secret trust changes on every backend
(`online-mode=false` behind the proxy), and a new container type to operate.
Deferred: no measured slow-boot need in this fleet, and Tier A (25s hold +
loading MOTD + messaged retry) covers vanilla/Paper boots. Revisit when
p95 cold boots exceed ~20s for two consecutive releases or a modded fleet
lands — the proxy's `SleepWakeHandler` seam is where a limbo backend would
plug in (hold there instead of hang up).


---

# Source: docs/runbook-sleep-baseline.md — Anti-flap (MINE-122)

## Anti-flap (MINE-122)

- **Restart policy is `on-failure:5`, not `unless-stopped`.** Docker
  resurrects every clean exit (code 0) under `unless-stopped` — operator
  stops, RCON stops, itzg autostop, deep-sleep stops all came back as
  stop→boot→stop loops. Now Docker restarts only real crashes (≤5 tries);
  intentional states belong to the panel: the reconciler self-heals
  *missing* containers and reports exited ones. Override per server via
  DockerOverrides if you truly need different semantics.
- **Legacy itzg autopause/autostop is removed, not gated.** The
  `ENABLE_AUTOPAUSE/AUTOSTOP` family of ServerConfig fields, their
  Auto-Pause/Auto-Stop UI categories, and the example YAML block are gone:
  one layer owns idleness now (native pause + panel sleep). Containers
  created before the removal keep stale env vars until recreated, which is
  harmless (the image flags default off).
- **Asleep is stable, not dead.** `paused` (freezer) and `deepsleep`
  (stopped) never trigger restart/heal: the reconciler treats `deepsleep`
  as terminal-by-design, and the metrics collector skips non-running
  containers instead of marking them failed.


---

# Source: docs/runbook-panel-db-restore.md

# Panel database backup and restore

How to back up and restore the Carbon Panel database (`database.path`, the
SQLite file that holds servers, nodes, users and operation state).


---

# Source: docs/runbook-panel-db-restore.md — Durability model

## Durability model

What the panel promises, and what it does not:

- The database runs in **WAL mode with `synchronous=NORMAL`**. A hard crash
  (power loss, kernel panic) may lose the most recent writes. This is a
  deliberate durability/throughput trade-off.
- **Daily snapshots** (`database.panel_backup: daily`) are taken with
  `VACUUM INTO`, so each snapshot is a *crash-consistent* copy of a live
  database, integrity-checked before it replaces the previous snapshot. A
  restore therefore bounds data loss to the last snapshot.
- In-flight Docker operations are journaled separately: after any restore or
  crash, startup recovery reconciles interrupted mutations before releasing
  server lifecycle locks.

There is **no automatic restore**. Snapshots are not shipped off the host by
this mechanism (this is not Litestream); use the encrypted offsite backup
system for worlds, and ship panel snapshots with your own tooling if needed.


---

# Source: docs/runbook-panel-db-restore.md — Restoring

## Restoring

1. **Stop the panel.** The restore swaps database files and must not race a
   running process.

2. **Restore from a snapshot:**

   ```sh
   carbon-panel -config config.yaml -restore-panel-backup /path/to/backups/panel-YYYYMMDD.sqlite
   ```

   The command:
   - refuses to install a snapshot that fails `PRAGMA integrity_check`;
   - keeps the previous database at `<database.path>.pre-restore`;
   - removes stale `-wal` / `-shm` sidecars left by the previous database
     (a leftover `-wal` would be replayed over the restored file and corrupt
     it on the next start);
   - re-checks the installed file before exiting.

3. **Start the panel** and verify: log in, check the dashboard loads and the
   server list matches the snapshot date.

If the restore command reports that a stale sidecar could not be removed,
delete `<database.path>-wal` and `<database.path>-shm` manually **before**
starting the panel.


---

# Source: docs/runbook-panel-db-restore.md — Manual fallback

### Manual fallback

If the binary cannot run on the host: stop the panel, verify the snapshot
(`sqlite3 snapshot "PRAGMA integrity_check"` → `ok`), move the current
database aside, copy the snapshot to `database.path`, and delete
`database.path-wal` and `database.path-shm`. Never skip the sidecar cleanup.


---

# Source: docs/runbook-panel-db-restore.md — Rolling back a mistaken restore

## Rolling back a mistaken restore

The replaced database is kept at `<database.path>.pre-restore`. Stop the
panel, move it back to `database.path`, and remove any `-wal` / `-shm`
sidecars again.


---

# Source: docs/runbook-panel-db-restore.md — Verifying snapshots without restoring

## Verifying snapshots without restoring

```sh
sqlite3 /path/to/backups/panel-YYYYMMDD.sqlite "PRAGMA integrity_check;"
```

Snapshots older than `database.panel_backup_keep` days are pruned
automatically at the next backup.


---

# Source: docs/deep-sleep-tier-b.md

# Deep sleep Tier-B limbo hold (MINE-120)

Optional. Only if modded boots exceed the 30s Java client timeout. Uses a shared
Velocity+Limbo hold (LimboAutoServer pattern) that completes login at the proxy
and parks players until the backend is ready. Tier A (current) remains default.


---

# Source: docs/carbon-panel/src/content/docs/api.mdx

---
title: API Reference
description: Interactive Carbon Panel API documentation powered by Scalar.
tableOfContents: false
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


This spec is auto-generated from the protobuf definitions and stays in sync with the latest release.

<style>{`
  :root {
    --sl-content-width: 100%;
  }
  .api-frame-wrapper {
    width: 100%;
    height: 85vh;
    min-height: 600px;
    overflow: hidden;
    border-radius: 8px;
    border: 1px solid hsl(0 0% 50% / 0.2);
  }
  .api-frame-wrapper iframe {
    width: 100%;
    height: 100%;
    border: 0;
  }
`}</style>

<div class="api-frame-wrapper">
  <iframe src="/api-reference.html" title="Carbon Panel API Reference"></iframe>
</div>


---

# Source: docs/carbon-panel/src/content/docs/changelog.md

---
title: Changelog
description: Release history for Carbon Panel.
---

# Changelog

See the project [CHANGELOG.md](https://github.com/athNdev/carbon-panel/blob/main/CHANGELOG.md) for the full release history.


---

# Source: docs/carbon-panel/src/content/docs/changelog.md — Unreleased

## Unreleased

- Global error boundary with retry/home affordances.
- Server list error state with retry.
- ConnectRPC `buf breaking` CI check.
- Accessibility and robustness improvements.


---

# Source: docs/carbon-panel/src/content/docs/changelog.md — 3.0.0-beta.3

## 3.0.0-beta.3

- Deep-sleep / wake-on-connect.
- Scheduler backup pruning and snapshot rollback safety.
- Remote node and proxy hardening.


---

# Source: docs/carbon-panel/src/content/docs/changelog.md — 2.0.15

## 2.0.15

- Multi-node clustering and remote Docker management.
- OIDC authentication.
- Modpack import/export.


---

# Source: docs/carbon-panel/src/content/docs/changelog.md — 1.0.38

## 1.0.38

- Initial single-node server management.
- Carbon Design System web UI.


---

# Source: docs/carbon-panel/src/content/docs/configuration.mdx

---
title: Configuration
description: Carbon Panel settings, config files, and environment variables.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


import { Code } from '@astrojs/starlight/components';
import configExample from '../../../../../config.example.yaml?raw';

Carbon Panel can be configured via a YAML config file, environment variables, or both. Environment variables take precedence over the config file.

For Minecraft server-specific configuration (server.properties, JVM flags, mod loader settings, etc.), see the [itzg/minecraft-server docs](https://docker-minecraft-server.readthedocs.io/).


---

# Source: docs/carbon-panel/src/content/docs/configuration.mdx — Config file

## Config file

Carbon Panel looks for `config.yaml` in these locations (in order):

1. Path passed via `-config` flag
2. Current working directory (`./`)
3. `./config/`
4. `/etc/carbon-panel/`

If no config file is found, defaults are used.


---

# Source: docs/carbon-panel/src/content/docs/configuration.mdx — Environment variables

## Environment variables

Every config option can be set via an environment variable with the `CARBONPANEL_` prefix. Nested keys are separated by underscores:

```yaml
server:
  port: "8080"
```

is equivalent to:

```bash
CARBONPANEL_SERVER_PORT="8080"
```


---

# Source: docs/carbon-panel/src/content/docs/configuration.mdx — All options

## All options

<Code code={configExample} lang="yaml" title="config.example.yaml" />


---

# Source: docs/carbon-panel/src/content/docs/contributing.md

---
title: Contributing
description: Guidelines for contributing to Carbon Panel.
---
<!--
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
-->


Guidelines for developers making pull requests to Carbon Panel.

*This section is a work in progress.*


---

# Source: docs/carbon-panel/src/content/docs/faq.mdx

---
title: FAQ
description: Frequently asked questions.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


Answers to the questions that get asked over and over.

<details>
  <summary>How do I update Carbon Panel?</summary>

  <details>
    <summary>Docker Compose</summary>

In the folder where your `compose.yml` file is, run:

1. `docker compose down`
2. `docker pull nickheyer/carbon-panel`
3. `docker compose up -d`

  </details>

  <details>
    <summary>Proxmox Helper Script</summary>

Open the console for the container and enter `update`.

  </details>

  <details>
    <summary>Source</summary>

Download the new binary and run it.

*Needs more specific documentation.*

  </details>
</details>

<details>
  <summary>I'm using host networking but something is already on port 8080. How do I change the port?</summary>

If you're using `config.yaml`, set this option:

```yaml
server:
  port: "8080"
```

Or set the `CARBONPANEL_SERVER_PORT` environment variable to whatever port you want.

</details>

<details>
  <summary>How do I set up the proxy for my servers?</summary>

*TODO*

</details>

<details>
  <summary>How do I back up my servers?</summary>

Create a **Backup** task in your server's Tasks tab. It archives your world data on a schedule (safely, even while the server is running) and prunes old backups based on the retention rules you set. See the [Server Backups guide](/guides/backups/) for full details, including how to restore.

</details>

<details>
  <summary>How do I get an API key from Curseforge?</summary>

Go to https://console.curseforge.com/#/api-keys

</details>

<details>
  <summary>Why can't I change my RAM allocation in the server JVM config?</summary>

RAM maximums are adjusted via the Memory field in the overview section. It is done this way so that the minecraft docker container can have some amount of RAM available to handle all the other things it needs to do other than just run a minecraft server. The JVM allocation is then computed from the Memory value it is given to have enough space.

</details>

<details>
  <summary>Where do I find my logs?</summary>

In Settings → Logs.

</details>

<details>
  <summary>I'm using Simple Voice Chat or Square/Dynmap and I want to expose that port. How do I do that?</summary>

This is best done using the 'Additional Ports' section of the overview tab of the server you want to adjust. At current there is no reverse proxy built into Carbon Panel for these, but Simple Voice Chat does have its own implementation that you should check out.

</details>

<details>
  <summary>How do I stop Carbon Panel from updating my servers?</summary>

  <details>
    <summary>Curseforge</summary>

Jump to the Curseforge config options of the desired server and edit the `CF_URL`, `CF_FILE_ID`, or `CF_FILENAME_MATCHER` fields to pin a specific version.

For example, to pin ATM10 to v2.42:
- `CF_URL`: `https://www.curseforge.com/minecraft/modpacks/all-the-mods-10/files/6378501`
- `CF_FILE_ID`: `6378501`
- `CF_FILENAME_MATCHER`: `2.42`

More info in the [itzg/docker-minecraft docs](https://docker-minecraft-server.readthedocs.io/en/latest/).

  </details>

  <details>
    <summary>Modrinth</summary>

Refer to the [itzg/docker-minecraft docs](https://docker-minecraft-server.readthedocs.io/en/latest/types-and-platforms/mod-platforms/modrinth-modpacks/#modpack-version).

  </details>
</details>

<details>
  <summary>Carbon Panel keeps deleting the mods I upload. How do I stop it?</summary>

  <details>
    <summary>Curseforge</summary>

If you're uploading a new mod, you can do it via:

- A download repo via the `CF_DOWNLOADS_REPO` environment variable — just download the mods you want to that folder.
- The `CURSEFORGE_FILES` environment variable using the project ID and file ID for the mod you want.
  - For example, to add Distant Horizons v2.45-b, you would set `508933:7375285`.

Both options are configured in the **Docker Container Overrides** section of the Overview tab. They are not currently exposed in the normal config options but are useful nonetheless.

  </details>

  <details>
    <summary>Modrinth</summary>
    Check [here](https://docker-minecraft-server.readthedocs.io/en/latest/types-and-platforms/mod-platforms/modrinth-modpacks/).
  </details>
</details>

<details>
  <summary>Failed to start server: [failed_precondition] ... etc</summary>

This is usually a permissions issue. Carbon Panel runs Minecraft server containers as `PUID:GID 1000:1000` by default, so if that user/group doesn't have access to Carbon Panel's install directory, you'll hit this error. Use `ls -la` to check permissions, `chown` to change ownership, and `chmod` to adjust permissions.

</details>

<details>
  <summary>Issues related to Fuego, Curseforge API, or download errors in the server console</summary>

These are likely not something we can help with. Either your DNS isn't working properly, Curseforge's API is having issues, or your connection to Curseforge is otherwise blocked (e.g. by a firewall).

</details>

<details>
  <summary>My curseforge API key isn't working.</summary>

Sometimes it takes a day or two for the key to start working in Carbon Panel when it works fine via curl or Postman. Sometimes it helps remaking the key once or twice too.
</details>

<details>
  <summary>Carbon Panel ran out of memory or failed when uploading a file</summary>

Try uploading the file using `scp` or `ftp` to move it directly into the folder it needs to be in.

**Make sure the file has the right permissions so Carbon Panel can read and write to it.**

</details>

<details>
  <summary>Does Carbon Panel have a widget?</summary>

Yep! We have a Glance widget. It's in the community repo but not yet merged at time of writing.

[Found here](https://github.com/glanceapp/community-widgets/pull/263)

See the community widget link above for its current appearance and setup instructions.

</details>

*This section is a work in progress.*


---

# Source: docs/carbon-panel/src/content/docs/getting-started/build-from-source.mdx

---
title: Building from Source
description: Build Carbon Panel from source code.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


---

# Source: docs/carbon-panel/src/content/docs/getting-started/build-from-source.mdx — Prerequisites

## Prerequisites

Carbon Panel manages Minecraft servers as Docker containers, so Docker is required both at build time and runtime.

- **Go** 1.24+
- **Bun** 1.2+
- **Docker** (also used to run [buf](https://buf.build/) for protobuf code generation)
- **Make**


---

# Source: docs/carbon-panel/src/content/docs/getting-started/build-from-source.mdx — Build steps

## Build steps

```bash
# Clone the repo
git clone https://github.com/athNdev/carbon-panel.git
cd carbon-panel

# Generate protobuf code (Go + TypeScript) via Docker buf
make gen

# Install frontend dependencies and build
cd web/carbon-panel && bun install && bun run build && cd ../..

# Build the Go binary with embedded frontend
go build -o carbon-panel cmd/carbon-panel/main.go
```

The `//go:embed` directives bake the frontend build into the binary so it serves the UI without a separate web server.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/build-from-source.mdx — Live Development (Hot Reloading)

## Live Development (Hot Reloading)

For active development with live reload for both backend and frontend:

```bash
# Using Bun (Recommended):
bun run dev

# Or using Make:
make dev

# Or Windows (PowerShell):
.\scripts\dev.ps1

# Or Linux/macOS (Bash):
./scripts/dev.sh
```

- **Frontend (Vite HMR)**: `http://localhost:5174`
- **Backend API**: `http://localhost:8080`


---

# Source: docs/carbon-panel/src/content/docs/getting-started/build-from-source.mdx — Running

## Running

```bash
# Using default config (./config.yaml if it exists, otherwise defaults)
./carbon-panel

# Or point to a specific config file
./carbon-panel -config /path/to/config.yaml
```

All config options can also be set via environment variables with the `CARBONPANEL_` prefix. For example, `server.port` becomes `CARBONPANEL_SERVER_PORT`. Environment variables take precedence over the config file.

:::tip[Host path mapping]
When running the binary directly on a host (not in a Docker container), no path translation is needed: the Docker daemon sees the same filesystem the panel does, and the directories are used as-is. `CARBONPANEL_DATA_DIR` and `CARBONPANEL_HOST_DATA_PATH` are legacy overrides and are not required.

To change where Carbon Panel stores its database and server data, set `CARBONPANEL_STORAGE_DATA_DIR` or configure it in your config file:

```yaml
storage:
  data_dir: /your/path  # Default: ./data (relative to working directory)
```
:::

For all available configuration options, see [Configuration](/configuration/).


---

# Source: docs/carbon-panel/src/content/docs/getting-started/docker-compose.mdx

---
title: Docker Compose
description: Deploy Carbon Panel using Docker Compose.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


import { Code } from '@astrojs/starlight/components';
import dockerCompose from '../../../../../../docker-compose.yml?raw';


---

# Source: docs/carbon-panel/src/content/docs/getting-started/docker-compose.mdx — Prerequisites

## Prerequisites

Carbon Panel manages Minecraft servers as Docker containers, so Docker is required.

- [Docker Engine](https://docs.docker.com/engine/install/) with Docker Compose


---

# Source: docs/carbon-panel/src/content/docs/getting-started/docker-compose.mdx — Compose file

## Compose file

The recommended way to run Carbon Panel. Create a `docker-compose.yml` or use the one from the repo:

<Code code={dockerCompose} lang="yaml" title="docker-compose.yml" />

Spin up your service:

```bash
docker compose up -d
```


---

# Source: docs/carbon-panel/src/content/docs/getting-started/docker-compose.mdx — Volume paths

## Volume paths

Carbon Panel creates a Docker bind mount for each managed Minecraft server, and the Docker daemon interprets those paths on the host, not inside the panel's container.

There is nothing to configure for this. At startup the panel reads the mount table of its own container and works out the host path behind `/app/data`. Your compose file is the only place that mapping exists:

```yaml
volumes:
  - /srv/minecraft/data:/app/data
```

With that entry, a server directory the panel sees at `/app/data/servers/x` is requested from the daemon as `/srv/minecraft/data/servers/x`.

Startup validates the mapping before anything writes to it. It stops with a message naming the directory when:

- no volume is mounted at the data directory (worlds would land in the container's own filesystem and disappear on recreate),
- the volume is mounted read-only,
- the data directory is a `tmpfs`,
- the container user cannot write to it (`no write permission on the mount dir`),
- a `CARBONPANEL_HOST_DATA_PATH` override is set to a relative path (`mount path should be absolute`).

`CARBONPANEL_HOST_DATA_PATH` and `CARBONPANEL_DATA_DIR` are no longer needed. Both are still read for backwards compatibility when the panel cannot read its own mount table (for example behind a Docker socket proxy that forbids container reads), and setting `CARBONPANEL_HOST_DATA_PATH` is reported in the log as deprecated.

:::caution[SELinux]
On Fedora, RHEL, CentOS, etc., append `:z` to volume mounts:
```yaml
- /var/run/docker.sock:/var/run/docker.sock:z
```
:::

Once running, open **http://\<your-host\>:8080** and create your admin account.

For all available configuration options, see [Configuration](/configuration/).


---

# Source: docs/carbon-panel/src/content/docs/getting-started/prebuilt-binaries.mdx

---
title: Prebuilt Binaries
description: Install Carbon Panel from prebuilt release binaries.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


---

# Source: docs/carbon-panel/src/content/docs/getting-started/prebuilt-binaries.mdx — Prerequisites

## Prerequisites

Carbon Panel manages Minecraft servers as Docker containers, so Docker is required.

- [Docker Engine](https://docs.docker.com/engine/install/)


---

# Source: docs/carbon-panel/src/content/docs/getting-started/prebuilt-binaries.mdx — Download

## Download

Grab a release from the [releases page](https://github.com/athNdev/carbon-panel/releases). Packages are available for each platform:

```
carbon-panel-darwin-amd64.tar.gz
carbon-panel-darwin-arm64.tar.gz
carbon-panel-linux-amd64.tar.gz
carbon-panel-linux-arm64.tar.gz
carbon-panel-windows-amd64.exe.zip
```

:::note
Darwin is the platform name for macOS. Only Linux is fully supported and tested — Windows installations may have issues.
:::

Extract the archive and run it:


---

# Source: docs/carbon-panel/src/content/docs/getting-started/prebuilt-binaries.mdx — Running

## Running

```bash
# Using default config (./config.yaml if it exists, otherwise defaults)
./carbon-panel

# Or point to a specific config file
./carbon-panel -config /path/to/config.yaml
```

All config options can also be set via environment variables with the `CARBONPANEL_` prefix. For example, `server.port` becomes `CARBONPANEL_SERVER_PORT`. Environment variables take precedence over the config file.

:::tip[Host path mapping]
When running the binary directly on a host (not in a Docker container), no path translation is needed: the Docker daemon sees the same filesystem the panel does, and the directories are used as-is. `CARBONPANEL_DATA_DIR` and `CARBONPANEL_HOST_DATA_PATH` are legacy overrides and are not required.

To change where Carbon Panel stores its database and server data, set `CARBONPANEL_STORAGE_DATA_DIR` or configure it in your config file:

```yaml
storage:
  data_dir: /your/path  # Default: ./data (relative to working directory)
```
:::

For all available configuration options, see [Configuration](/configuration/).


---

# Source: docs/carbon-panel/src/content/docs/getting-started/proxmox.mdx

---
title: Proxmox LXC
description: Deploy Carbon Panel in a Proxmox LXC container using the community helper script.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


---

# Source: docs/carbon-panel/src/content/docs/getting-started/proxmox.mdx — Prerequisites

## Prerequisites

- A [Proxmox VE](https://www.proxmox.com/en/proxmox-virtual-environment/overview) host


---

# Source: docs/carbon-panel/src/content/docs/getting-started/proxmox.mdx — Installation

## Installation

The [Proxmox VE Community Scripts](https://community-scripts.github.io/ProxmoxVE/) project maintains a [Carbon Panel helper script](https://community-scripts.github.io/ProxmoxVE/scripts?id=carbon-panel) that creates a Debian 13 LXC container with everything pre-installed (Docker, Go, Node.js, Carbon Panel built from source) and managed as a systemd service.

From your **Proxmox host shell**:

```bash
bash -c "$(curl -fsSL https://raw.githubusercontent.com/community-scripts/ProxmoxVE/main/ct/carbon-panel.sh)"
```

The interactive wizard lets you adjust the default container resources. Set these based on what you expect your servers to need.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/proxmox.mdx — Sizing guidance

## Sizing guidance

**CPU** — A single Minecraft server (vanilla or modded) rarely exceeds 400% (4 cores). While up to 4 cores per server is recommended for optimal performance, you can start with the default of `4` and increase as needed.

**RAM** — Vanilla servers may only need a few GB, but heavily modded servers average 10 GB+ per instance, especially with multiple players. You can safely allocate most of your available RAM — Proxmox doesn't strictly reserve it, so other LXCs and the host OS can still use whatever Carbon Panel isn't actively consuming.

**Disk** — Entirely depends on what you plan to run and for how long. 40–80 GB is a reasonable starting point and can be expanded later.


---

# Source: docs/carbon-panel/src/content/docs/getting-started/proxmox.mdx — Paths

## Paths

Since Carbon Panel runs directly on the host here (not inside a Docker container), file paths are straightforward: the panel and the Docker daemon see the same filesystem, so no translation or extra variable is involved. The default `./data` relative to `/opt/carbon-panel` works out of the box.

Once complete, Carbon Panel is accessible at **http://\<container-ip\>:8080**.

For all available configuration options, see [Configuration](/configuration/).


---

# Source: docs/carbon-panel/src/content/docs/guides/backups.mdx

---
title: Server Backups
description: Schedule automatic world backups with retention policies using the built-in Backup task.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


import { Aside } from '@astrojs/starlight/components';

Carbon Panel has built-in server backups via the **Backup** task type. Backups run on a schedule (or on demand), safely archive your world data while the server is running, and clean up old backups automatically based on the retention rules you set.


---

# Source: docs/carbon-panel/src/content/docs/guides/backups.mdx — Creating a backup task

## Creating a backup task

1. Open your server and go to the **Tasks** tab.
2. Click **New Task** and select the **Backup** task type.
3. Configure what to back up and how long to keep backups (see below).
4. Pick a schedule — a cron expression (e.g. `0 0 * * *` for daily at midnight), a fixed interval, or a one-time run.
5. Create the task. You can also trigger it immediately with the **Run Now** button.

Every run is recorded in the task's execution history, including the archive name, file count, size, duration, and how many old backups were pruned.


---

# Source: docs/carbon-panel/src/content/docs/guides/backups.mdx — What gets backed up

## What gets backed up

By default (with **Paths to Include** left empty), Carbon Panel backs up the server's **world directory**. On Paper, Spigot, and other Bukkit-based servers, the separate `world_nether` and `world_the_end` dimension folders are included automatically. On vanilla and Forge/Fabric servers, the nether and end already live inside the world folder, so they're covered either way.

To back up more than the world — or a custom layout — list paths explicitly, comma-separated and relative to the server directory:

```
world, world_nether, world_the_end, server.properties, config
```

Paths that don't exist yet (for example, a dimension that hasn't generated) are skipped and noted in the task output rather than failing the backup.

<Aside type="note">
If the server is running, Carbon Panel pauses world saving (`save-off`), flushes pending writes to disk (`save-all flush`), creates the archive, and then re-enables saving (`save-on`) — so the backup is consistent and your server keeps running. Servers that are offline can be backed up too; just disable **Require Server Online** in the task's Advanced section.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/backups.mdx — Backup options

## Backup options

| Option | What it does |
|---|---|
| **Backup Name** | Filename prefix for the archives. Defaults to the task name. |
| **Paths to Include** | Comma-separated paths relative to the server directory. Empty = world directory. |
| **Compress Archive** | Compresses archive contents. Disable for faster backups that use more disk. |
| **Retention (days)** | Backups older than this are deleted after each run. `0` = keep forever. |
| **Min Backups** | Age-based expiry never reduces the backup count below this. The most recent backup is always kept. |
| **Max Backups** | Hard cap on the number of backups, oldest deleted first. `0` = unlimited. Takes precedence over Min Backups. |

The retention rules combine like this: **Retention (days)** expires old backups, **Min Backups** stops that expiry from leaving you with too few (useful for servers that back up rarely or sit idle), and **Max Backups** is an absolute ceiling on disk usage.

Retention is scoped to the task's backup name, so multiple backup tasks for the same server (e.g. an hourly world backup and a weekly full backup) never prune each other's archives.


---

# Source: docs/carbon-panel/src/content/docs/guides/backups.mdx — Where backups are stored

## Where backups are stored

Backups are written as `.zip` files to Carbon Panel's backup directory, grouped per server:

```
<backup_dir>/<server_folder>/<backup_name>_<timestamp>.zip
```

The backup directory is set by `storage.backup_dir` in `config.yaml` (default `./backups`), or the `CARBONPANEL_STORAGE_BACKUP_DIR` environment variable. If you run Carbon Panel in Docker, make sure it's mounted as a volume so backups survive container recreation:

```yaml
volumes:
  - ./backups:/app/backups
```

<Aside type="caution">
Keep your backup directory on different storage than your server data if you can — a backup on the same failing disk isn't much of a backup.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/backups.mdx — Restoring a backup

## Restoring a backup

1. **Stop the server.**
2. Locate the backup `.zip` in your backup directory on the host.
3. In the server's **Files** tab, delete (or rename) the world folder(s) you're restoring, then upload the backup archive and extract it. Alternatively, extract it directly into the server's data directory on the host.
4. Start the server.

<Aside type="note">
Backups created with default settings contain the world folder(s) at the archive root, so extracting into the server directory puts everything back where it belongs.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authelia.mdx

---
title: Authelia (OIDC)
description: Set up Carbon Panel with Authelia as an OpenID Connect identity provider.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


import { Code, Aside } from '@astrojs/starlight/components';
import composeFile from '../../../../../../../oidc/authelia/docker-compose.yaml?raw';
import configYml from '../../../../../../../oidc/authelia/config/configuration.yml?raw';
import usersYml from '../../../../../../../oidc/authelia/config/users_database.yml?raw';

This guide walks through running Carbon Panel with [Authelia](https://www.authelia.com/) as an OIDC identity provider using a ready-made Docker Compose stack. Authelia provides a file-based user store, so no external database is needed.

<Aside>
Authelia is typically deployed behind a reverse proxy like Traefik. The included configuration uses self-signed TLS certificates and the `traefik.me` wildcard domain for development. See the [Authelia docs](https://www.authelia.com/integration/proxies/) for production proxy integration.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authelia.mdx — Prerequisites

## Prerequisites

- Docker and Docker Compose


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authelia.mdx — Docker Compose

## Docker Compose

Clone the repo and navigate to the `oidc/authelia/` directory, then start the stack:

```bash
cd oidc/authelia
docker compose up -d
```

<Code code={composeFile} lang="yaml" title="oidc/authelia/docker-compose.yaml" />


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authelia.mdx — Key environment variables

### Key environment variables

| Variable | Purpose |
|---|---|
| `CARBONPANEL_AUTH_OIDC_ENABLED` | Enables OIDC authentication |
| `CARBONPANEL_AUTH_OIDC_ISSUER_URI` | Authelia's OIDC issuer URL — must match the `session.cookies` domain in `configuration.yml` |
| `CARBONPANEL_AUTH_OIDC_CLIENT_ID` | Must match the `client_id` in `configuration.yml` |
| `CARBONPANEL_AUTH_OIDC_CLIENT_SECRET` | The **plaintext** secret — the hashed version is stored in `configuration.yml` |
| `CARBONPANEL_AUTH_OIDC_REDIRECT_URL` | The callback URL — update `localhost:8080` to your public domain |
| `CARBONPANEL_AUTH_OIDC_ROLE_CLAIM` | Set to `groups` to read Authelia group membership as Carbon Panel roles |
| `CARBONPANEL_AUTH_OIDC_SKIP_TLS_VERIFY` | Set to `true` because the included TLS certs are self-signed — **remove this when using real certs** |


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authelia.mdx — Authelia configuration

## Authelia configuration

<Code code={configYml} lang="yaml" title="oidc/authelia/config/configuration.yml" />


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authelia.mdx — Notable sections

### Notable sections

- **`identity_providers.oidc.clients`**: the Carbon Panel OIDC client — `client_secret` is a PBKDF2-SHA512 hash of the plaintext secret
- **`claims_policies.carbon-panel`**: puts `groups` directly in the ID token so Carbon Panel can read roles without a separate UserInfo call
- **`identity_providers.oidc.jwks`**: an RSA key pair used for signing tokens — generate your own for production
- **`session.cookies.domain`**: set to `traefik.me` for development — change to your actual domain


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authelia.mdx — User database

## User database

Authelia stores users in a YAML file. The default config includes a single admin user.

<Code code={usersYml} lang="yaml" title="oidc/authelia/config/users_database.yml" />


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authelia.mdx — Generating password hashes

### Generating password hashes

To add or change users, generate an Argon2id hash:

```bash
docker run --rm authelia/authelia:latest \
  authelia crypto hash generate argon2 \
  --password 'your-password-here'
```


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authelia.mdx — Default credentials

## Default credentials

| Service | URL | Username | Password |
|---|---|---|---|
| Carbon Panel | [http://localhost:8080](http://localhost:8080) | — | Log in via OIDC |
| Authelia login portal | [https://authelia.traefik.me:9091](https://authelia.traefik.me:9091) | `admin` | `admin` |


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/authelia.mdx — Production notes

## Production notes

<Aside type="caution">
The included configuration uses development secrets and self-signed certificates. Before deploying to production:
</Aside>

- **Use real TLS certificates**: replace `tls.crt` and `tls.key`, then remove `CARBONPANEL_AUTH_OIDC_SKIP_TLS_VERIFY`
- **Change all secrets**: the HMAC secret, session secret, storage encryption key, JWT reset secret, and the OIDC client secret (both the hash in `configuration.yml` and the plaintext in the compose file)
- **Generate new JWKS keys**: replace the RSA key pair in `configuration.yml`
- **Update the session domain**: change `traefik.me` to your actual domain
- **Update redirect URIs**: change `localhost` entries to your actual domain
- **Disable local auth** (optional): set `CARBONPANEL_AUTH_LOCAL_ENABLED=false` if you want OIDC-only login


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/discord.mdx

---
title: Discord (OIDC)
description: Set up Carbon Panel with Discord as an OpenID Connect identity provider.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


import { Code, Aside, Steps } from '@astrojs/starlight/components';
import composeFile from '../../../../../../../oidc/discord/docker-compose.yaml?raw';

This guide walks through running Carbon Panel with [Discord](https://discord.com/developers/docs/topics/oauth2) as an OIDC identity provider. Discord supports OpenID Connect natively — no IdP container is needed.

<Aside>
By default, any Discord user can log in. To restrict access to members of a specific server, see [Guild restriction](#guild-restriction) below.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/discord.mdx — Prerequisites

## Prerequisites

- Docker and Docker Compose
- A Discord account


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/discord.mdx — Create a Discord application

## Create a Discord application

<Steps>
1. Go to the [Discord Developer Portal — Applications](https://discord.com/developers/applications)

2. Click **New Application**, give it a name, and save

3. In the left sidebar, click **OAuth2**

4. Under **Redirects**, click **Add Redirect** and enter `http://localhost:8080/api/v1/auth/oidc/callback`
   - For production: use your public URL with HTTPS, e.g. `https://panel.example.com/api/v1/auth/oidc/callback`

5. Copy the **Client ID** and **Client Secret** (click "Reset Secret" if you don't have one yet)
</Steps>


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/discord.mdx — Docker Compose

## Docker Compose

Paste your Client ID and Client Secret into the compose file, then start the stack:

```bash
cd oidc/discord
docker compose up -d
```

<Code code={composeFile} lang="yaml" title="oidc/discord/docker-compose.yaml" />


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/discord.mdx — Key environment variables

### Key environment variables

| Variable | Purpose |
|---|---|
| `CARBONPANEL_AUTH_OIDC_ENABLED` | Enables OIDC authentication |
| `CARBONPANEL_AUTH_OIDC_ISSUER_URI` | Always `https://discord.com` — do not change |
| `CARBONPANEL_AUTH_OIDC_CLIENT_ID` | Your Application ID from the Discord Developer Portal |
| `CARBONPANEL_AUTH_OIDC_CLIENT_SECRET` | Your Client Secret from the Discord Developer Portal |
| `CARBONPANEL_AUTH_OIDC_REDIRECT_URL` | The callback URL — must match exactly what you entered under Redirects |
| `CARBONPANEL_AUTH_OIDC_SCOPES` | Must include `openid`, `identify`, and `email`. Add `guilds` or `guilds.members.read` for server restrictions |


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/discord.mdx — Guild restriction

## Guild restriction

Discord's OIDC tokens don't include server membership data, but the access token can fetch it from Discord's API. Carbon Panel supports this through the **extra claims** mechanism — a generic feature that fetches additional user data from a provider endpoint during login.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/discord.mdx — Restrict to a specific server

### Restrict to a specific server

Add `guilds` to your scopes and configure the extra claims to pull guild membership:

```yaml
- CARBONPANEL_AUTH_OIDC_SCOPES=openid,identify,email,guilds
- CARBONPANEL_AUTH_OIDC_EXTRA_CLAIMS_URL=https://discord.com/api/users/@me/guilds
- CARBONPANEL_AUTH_OIDC_EXTRA_CLAIMS_KEY=#.id
- CARBONPANEL_AUTH_OIDC_EXTRA_CLAIMS_NAME=guilds
- CARBONPANEL_AUTH_OIDC_REQUIRED_CLAIM=guilds
- CARBONPANEL_AUTH_OIDC_REQUIRED_VALUES=YOUR_GUILD_ID
```

Replace `YOUR_GUILD_ID` with your Discord server's ID. To find it: enable Developer Mode in Discord settings, then right-click the server name and select **Copy Server ID**.

`EXTRA_CLAIMS_KEY` is a [gjson path](https://github.com/tidwall/gjson/blob/master/SYNTAX.md) — `#.id` extracts the `id` field from each object in the array. The result is stored as the `guilds` claim, and `REQUIRED_CLAIM` + `REQUIRED_VALUES` gate login on whether the guild ID is present.

Users who aren't in the server will be turned away at login.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/discord.mdx — Map Discord roles to Carbon Panel roles

### Map Discord roles to Carbon Panel roles

If you want login restricted to a server **and** want Discord roles to translate to Carbon Panel roles, use the guild member endpoint instead. This requires:

1. Adding `guilds.members.read` to your scopes
2. Installing your Discord application in the server (OAuth2 → URL Generator → select `bot` → use the invite link)

```yaml
- CARBONPANEL_AUTH_OIDC_SCOPES=openid,identify,email,guilds.members.read
- CARBONPANEL_AUTH_OIDC_EXTRA_CLAIMS_URL=https://discord.com/api/users/@me/guilds/YOUR_GUILD_ID/member
- CARBONPANEL_AUTH_OIDC_EXTRA_CLAIMS_KEY=roles
- CARBONPANEL_AUTH_OIDC_EXTRA_CLAIMS_NAME=discord_roles
- CARBONPANEL_AUTH_OIDC_ROLE_CLAIM=discord_roles
- CARBONPANEL_AUTH_OIDC_ROLE_MAPPING={"DISCORD_ROLE_ID":"admin","OTHER_ROLE_ID":"moderator"}
- CARBONPANEL_AUTH_OIDC_REJECT_UNMAPPED=true
```

`EXTRA_CLAIMS_KEY=roles` pulls the `roles` array from the member response and stores it as the `discord_roles` claim. The role mapping then translates Discord role IDs to Carbon Panel roles. `REJECT_UNMAPPED=true` means users whose Discord roles don't match any mapping entry are denied login.

Non-members are also rejected — Discord's API returns a 403 for users who aren't in the guild.

To find role IDs: go to Server Settings → Roles, right-click a role, and select **Copy Role ID** (requires Developer Mode).


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/discord.mdx — Default credentials

## Default credentials

| Service | URL | Login |
|---|---|---|
| Carbon Panel | [http://localhost:8080](http://localhost:8080) | Log in via Discord |


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/discord.mdx — Production notes

## Production notes

<Aside type="caution">
Before deploying to production:
</Aside>

- **Update the redirect URI**: change `localhost:8080` to your public domain in both the compose file and the Discord Developer Portal
- **HTTPS**: Discord allows `http://localhost` for development, but production deployments should use HTTPS
- **Disable local auth** (optional): set `CARBONPANEL_AUTH_LOCAL_ENABLED=false` if you want OIDC-only login


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/google.mdx

---
title: Google (OIDC)
description: Set up Carbon Panel with Google as an OpenID Connect identity provider.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


import { Code, Aside, Steps } from '@astrojs/starlight/components';
import composeFile from '../../../../../../../oidc/google/docker-compose.yaml?raw';

This guide walks through running Carbon Panel with [Google](https://developers.google.com/identity/openid-connect/openid-connect) as an OIDC identity provider. Unlike Keycloak or Authelia, Google is an external cloud provider — no IdP container is needed.

<Aside>
Google does not include a `groups` claim in its OIDC tokens. Users are assigned Carbon Panel's default roles on first login and can be promoted to admin via the Carbon Panel UI. See [Role mapping](#role-mapping) below for Google Workspace options.
</Aside>


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/google.mdx — Prerequisites

## Prerequisites

- Docker and Docker Compose
- A Google account (or Google Workspace organization)


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/google.mdx — Create Google OAuth credentials

## Create Google OAuth credentials

<Steps>
1. Go to the [Google Cloud Console — Credentials](https://console.cloud.google.com/apis/credentials)

2. Create or select a project

3. If you haven't already, configure the **OAuth consent screen**:
   - User type: **External** (or **Internal** if using Google Workspace and you only want org users)
   - App name, support email, and developer email are required
   - Scopes: add `openid`, `profile`, and `email`
   - For external apps: add test users while in "Testing" status, or publish the app for general access

4. Click **Create Credentials** → **OAuth client ID**
   - Application type: **Web application**
   - Authorized redirect URIs: add `http://localhost:8080/api/v1/auth/oidc/callback`
   - For production: add your public URL (must be HTTPS), e.g. `https://panel.example.com/api/v1/auth/oidc/callback`

5. Copy the **Client ID** and **Client Secret**
</Steps>


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/google.mdx — Docker Compose

## Docker Compose

Paste your Client ID and Client Secret into the compose file, then start the stack:

```bash
cd oidc/google
docker compose up -d
```

<Code code={composeFile} lang="yaml" title="oidc/google/docker-compose.yaml" />


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/google.mdx — Key environment variables

### Key environment variables

| Variable | Purpose |
|---|---|
| `CARBONPANEL_AUTH_OIDC_ENABLED` | Enables OIDC authentication |
| `CARBONPANEL_AUTH_OIDC_ISSUER_URI` | Always `https://accounts.google.com` — do not change |
| `CARBONPANEL_AUTH_OIDC_CLIENT_ID` | Your OAuth Client ID from Google Cloud Console |
| `CARBONPANEL_AUTH_OIDC_CLIENT_SECRET` | Your OAuth Client Secret from Google Cloud Console |
| `CARBONPANEL_AUTH_OIDC_REDIRECT_URL` | The callback URL — must match exactly what you entered in Google Cloud Console |
| `CARBONPANEL_AUTH_OIDC_ROLE_CLAIM` | Leave empty for Google — see [Role mapping](#role-mapping) below |


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/google.mdx — Role mapping

## Role mapping

Google's OIDC tokens include standard claims (`sub`, `email`, `name`, `picture`, `hd`) but **not** a `groups` claim. This means automatic group-to-role mapping isn't available out of the box.

**For most setups**: leave `CARBONPANEL_AUTH_OIDC_ROLE_CLAIM` empty. Users get default roles on first login, and an admin can promote them in the Carbon Panel UI.

**For Google Workspace organizations**: you can use the `hd` (hosted domain) claim to map an entire domain to a role:

```yaml
- CARBONPANEL_AUTH_OIDC_ROLE_CLAIM=hd
- CARBONPANEL_AUTH_OIDC_ROLE_MAPPING={"yourdomain.com":"admin"}
```

This assigns the `admin` role to everyone who logs in from `yourdomain.com`.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/google.mdx — Default credentials

## Default credentials

| Service | URL | Login |
|---|---|---|
| Carbon Panel | [http://localhost:8080](http://localhost:8080) | Log in via Google |


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/google.mdx — Production notes

## Production notes

<Aside type="caution">
Before deploying to production:
</Aside>

- **Use HTTPS**: Google requires HTTPS redirect URIs for non-localhost deployments
- **Update the redirect URI**: change `localhost:8080` to your public domain in both the compose file and Google Cloud Console
- **Publish the OAuth consent screen**: while in "Testing" status, only manually added test users can log in
- **Restrict by organization** (optional): set the consent screen to **Internal** in Google Workspace to limit login to your org
- **Disable local auth** (optional): set `CARBONPANEL_AUTH_LOCAL_ENABLED=false` if you want OIDC-only login


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/keycloak.mdx

---
title: Keycloak (OIDC)
description: Set up Carbon Panel with Keycloak as an OpenID Connect identity provider.
---
{/*
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
*/}


import { Code, Aside } from '@astrojs/starlight/components';
import composeFile from '../../../../../../../oidc/keycloak/docker-compose.yaml?raw';
import realmJson from '../../../../../../../oidc/keycloak/config/realm.json?raw';

This guide walks through running Carbon Panel with [Keycloak](https://www.keycloak.org/) as an OIDC identity provider using a ready-made Docker Compose stack. The included realm config pre-creates a client, roles, groups, protocol mappers, and a default admin user so everything works out of the box.


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/keycloak.mdx — Prerequisites

## Prerequisites

- Docker and Docker Compose


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/keycloak.mdx — Docker Compose

## Docker Compose

Clone the repo and navigate to the `oidc/keycloak/` directory, then start the stack:

```bash
cd oidc/keycloak
docker compose up -d
```

Keycloak takes 30–60 seconds to start. Carbon Panel waits for it via a health check.

<Code code={composeFile} lang="yaml" title="oidc/keycloak/docker-compose.yaml" />


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/keycloak.mdx — Key environment variables

### Key environment variables

| Variable | Purpose |
|---|---|
| `CARBONPANEL_AUTH_OIDC_ENABLED` | Enables OIDC authentication |
| `CARBONPANEL_AUTH_OIDC_ISSUER_URI` | Keycloak realm URL — change if hosting on another machine or using a different realm name |
| `CARBONPANEL_AUTH_OIDC_CLIENT_ID` | Must match the `clientId` in the realm config |
| `CARBONPANEL_AUTH_OIDC_CLIENT_SECRET` | Must match the `secret` in the realm config — **change this for production** |
| `CARBONPANEL_AUTH_OIDC_REDIRECT_URL` | The callback URL — update `localhost:8080` to your public domain |
| `CARBONPANEL_AUTH_OIDC_ROLE_CLAIM` | Set to `groups` to read Keycloak group membership as Carbon Panel roles |


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/keycloak.mdx — Realm configuration

## Realm configuration

The included realm JSON is imported automatically on first start via `--import-realm`. It configures:

- **Client** (`CARBONPANEL`): confidential client with standard (authorization code) flow
- **Roles**: `admin` and `user` realm roles
- **Groups**: `admin` and `user` groups mapped to their respective roles — new users are added to the `user` group by default
- **Protocol mappers**: a `groups` mapper that puts group membership into the `groups` claim on all tokens, and a `realm-roles` mapper for the `roles` claim
- **Default user**: `admin` / `admin` with both `admin` and `user` groups

<Code code={realmJson} lang="json" title="oidc/keycloak/config/realm.json" />


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/keycloak.mdx — Default credentials

## Default credentials

| Service | URL | Username | Password |
|---|---|---|---|
| Carbon Panel | [http://localhost:8080](http://localhost:8080) | — | Log in via OIDC |
| Keycloak Admin Console | [http://localhost:8180/admin](http://localhost:8180/admin) | `admin` | `admin` |
| Keycloak OIDC user | — | `admin` | `admin` |


---

# Source: docs/carbon-panel/src/content/docs/guides/oidc/keycloak.mdx — Production notes

## Production notes

<Aside type="caution">
The included configuration uses development secrets and has no TLS. Before deploying to production:
</Aside>

- **Change all secrets**: `CARBONPANEL_AUTH_OIDC_CLIENT_SECRET`, `KC_BOOTSTRAP_ADMIN_PASSWORD`, the client `secret` in realm.json, and the Postgres password
- **Enable TLS**: put Keycloak behind a reverse proxy with a real certificate and update `CARBONPANEL_AUTH_OIDC_ISSUER_URI` to `https://`
- **Update redirect URIs**: change `localhost` entries in both the compose file and realm.json to your actual domain
- **Disable local auth** (optional): set `CARBONPANEL_AUTH_LOCAL_ENABLED=false` if you want OIDC-only login


---

# Source: docs/carbon-panel/src/content/docs/index.mdx

---
title: Documentation
description: Set up Carbon Panel, configure your installation, and find help.
tableOfContents: false
---
{/* SPDX-License-Identifier: MPL-2.0 */}
import { CardGrid, LinkCard } from '@astrojs/starlight/components';

<p class="docs-lead">Your worlds. Your infrastructure.<br />A guide to getting it running.</p>

Install the panel on infrastructure you manage, configure it for your setup, and find the reference you need along the way.


---

# Source: docs/carbon-panel/src/content/docs/index.mdx — Start here

## Start here

<CardGrid>
  <LinkCard title="Understand Carbon Panel" description="What the panel does and how it fits your Minecraft setup." href="/introduction/" />
  <LinkCard title="Install with Docker Compose" description="Requirements, the Compose file, data paths, and first startup." href="/getting-started/docker-compose/" />
  <LinkCard title="Configure your installation" description="Configuration files, environment variables, and available settings." href="/configuration/" />
  <LinkCard title="Find an answer" description="Common questions and the first checks to make when something goes wrong." href="/troubleshooting/" />
</CardGrid>


---

# Source: docs/carbon-panel/src/content/docs/index.mdx — Keep it running

## Keep it running

<CardGrid>
  <LinkCard title="Back up your servers" description="Create backups, set retention, and understand the restore workflow." href="/guides/backups/" />
  <LinkCard title="Set up single sign-on" description="Connect an identity provider. Start with Keycloak or choose a provider in the sidebar." href="/guides/oidc/keycloak/" />
  <LinkCard title="Explore the API" description="Browse the API schema generated from the same application snapshot as these docs." href="/api/" />
  <LinkCard title="Check the docs version" description="See exactly which application commit this documentation describes." href="/versions/" />
</CardGrid>

These pages come from the Carbon Panel repository. The version label above identifies the application snapshot; it does not imply that a stable release has been published.


---

# Source: docs/carbon-panel/src/content/docs/introduction.md

---
title: Introduction
description: What Carbon Panel is and what it does.
---
<!--
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
-->


Carbon Panel is a self-hosted, Docker-powered Minecraft server manager. It handles server creation, modpack installation, proxy routing, backups, and multi-user access control through a web interface.

For a full feature overview, see the [project README](https://github.com/athNdev/carbon-panel).


---

# Source: docs/carbon-panel/src/content/docs/troubleshooting.md

---
title: Troubleshooting
description: Common issues and how to report bugs.
---
<!--
SPDX-License-Identifier: MIT AND MPL-2.0
This file includes DiscoPanel material under the MIT License,
Copyright (c) 2025 Nicholas W. Heyer. The MIT license text is in LICENSE
and still applies to that inherited material.
Maintainer changes are licensed under the Mozilla Public License, v. 2.0.
If a copy of the MPL was not distributed with this file, You can obtain
one at https://mozilla.org/MPL/2.0/.
-->


Common errors, known quirks (like CurseForge API keys randomly invalidating), and steps to try before reporting an issue.


---

# Source: docs/carbon-panel/src/content/docs/troubleshooting.md — Reporting Issues

### Reporting Issues

Before opening a GitHub issue:

1. Check this page and the [FAQ](/faq/) first
2. Try the latest version of Carbon Panel
3. Include your Docker/compose version, Carbon Panel version, and relevant logs
4. Open an issue at [github.com/athNdev/carbon-panel/issues](https://github.com/athNdev/carbon-panel/issues)

For quicker help, ask in the [Discord](https://discord.gg/6Z9yKTbsrP).

*This section is a work in progress.*


---

# Source: docs/carbon-panel/src/content/docs/versions.mdx

---
title: Documentation version
description: The application snapshot used to build this documentation.
---
{/* SPDX-License-Identifier: MPL-2.0 */}
import version from '../../../../website-source.json';


---

# Source: docs/carbon-panel/src/content/docs/versions.mdx — Current documentation

## Current documentation

<p><strong>{version.label}</strong></p>
<p>Application commit: <a href={version.repository + '/tree/' + version.revision}><code>{version.revision}</code></a></p>

The guides, configuration examples, Compose files, identity-provider examples, and generated API schema are taken from this exact commit. The website's navigation and visual theme can be updated independently.

This is a development snapshot. Carbon Panel had no published GitHub releases when this pin was selected. Older tags, including prerelease tags, are not presented as a release of this snapshot.


---

# Source: docs/carbon-panel/src/content/docs/versions.mdx — Match your installation

## Match your installation

Check the version or commit used to build your installation before following a guide. Later development changes may differ from the snapshot documented here.

The API reference describes the pinned schema. Your running panel remains the authority for the API it actually serves.


---

# Source: docs/carbon-panel/src/content/docs/versions.mdx — Updating the pin

## Updating the pin

Maintainers update `docs/website-source.json` deliberately, review the guides and examples against that commit, and rebuild the complete website. The site build checks links and generates its API reference from the same source.

Repository pages linked from these docs use the pinned commit where an exact file version is needed.


---

# Source: ../carbon-desktop-public/README.md

<!-- SPDX-License-Identifier: MPL-2.0 -->

<div align="center">
  <h1>Carbon Desktop</h1>
  <p><strong>A native Minecraft Java launcher in development for Windows, Linux, and macOS.</strong></p>
  <p>Organize local instances, review what each version needs, and prepare its game files and Java runtime from one desktop workspace.</p>
  <p>
    <a href="#quick-start">Quick start</a> ·
    <a href="#what-you-can-do">Features</a> ·
    <a href="#project-status">Project status</a> ·
    <a href="LICENSE">MPL 2.0</a>
  </p>
</div>

![Carbon Desktop on Windows with a 100-instance library, a selected Vanilla survival instance, and its Review install action](docs/images/gpui-library.png)

*A disposable library in the GPUI edition. The selected instance shows its Minecraft version, Java requirement, and next setup action.*


---

# Source: ../carbon-desktop-public/README.md — What you can do

## What you can do

- **Organize your instances.** Create, edit, and clone vanilla profiles. Search the local library, set memory and starting window size, and open an instance’s private game folder.
- **Review and prepare an installation.** Review the download size first, then fetch the version’s game files directly from Mojang and install a matching Eclipse Temurin JDK in Carbon’s application storage. Follow progress, cancel, or verify prepared files offline.
- **Import a local modpack.** Review a Modrinth `.mrpack` before creating its own instance. Carbon copies the reviewed overrides and records any loader or dependencies still required.
- **Use a desktop workspace.** The library and selected instance sit side by side in wide windows. At narrow widths, Back to library and Escape return to the instance list. The GPUI edition has native file pickers, keyboard navigation, and System, Light, and Dark appearance settings.

<table>
  <tr>
    <td><img src="docs/images/gpui-narrow-library.png" width="390" alt="A narrow Carbon Desktop window showing search and the populated local instance list"></td>
    <td><img src="docs/images/gpui-narrow-instance.png" width="390" alt="The same narrow window showing the selected Vanilla survival instance, Back to library, and Review install"></td>
  </tr>
  <tr>
    <td align="center">Search and select an instance.</td>
    <td align="center">Review setup in the selected instance.</td>
  </tr>
</table>


---

# Source: ../carbon-desktop-public/README.md — Native GPUI edition

### Native GPUI edition

Use a stable Rust toolchain. On Windows, install the MSVC C++ build tools and Windows SDK. On Windows x64, a JDK with `javac` enables the optional protected Java sample. On Linux, use a graphical session with Vulkan support and install the C toolchain, `pkg-config`, and OpenSSL, fontconfig, FreeType, XCB, and XKB development libraries.

On macOS, install Xcode with its Metal compiler and CMake. The [CI guide](docs/ci.md) lists the native prerequisites and toolchain versions for each target.

From this repository, run:

```sh
cargo run --locked -p carbon-desktop-gpui -- --comparison-review
```

The comparison flag opens a temporary library with sample profiles. Run without the flag to keep changes in your normal Carbon Desktop library.

Select an instance, then choose **Review install** to inspect its download plan. **Install instance** prepares the reviewed files and the required JDK. **Verify game files** checks the result offline.


---

# Source: ../carbon-desktop-public/README.md — Svelte/Tauri edition

### Svelte/Tauri edition

The secondary interface uses the same Rust core and maintains its own local library. Install Bun and the system dependencies for Tauri. [Tauri prerequisites](https://v2.tauri.app/start/prerequisites/)

```sh
bun install --frozen-lockfile
bun run tauri dev
```


---

# Source: ../carbon-desktop-public/README.md — Project status

## Project status

Carbon Desktop is a development preview. Vanilla setup and offline verification are available. The Play action leads to setup and account requirements. Protected Minecraft launch, authenticated multiplayer, and full mod-loader installation are still in development. Microsoft sign-in requires an approved application registration.

The project targets x64 and ARM64 on all three operating systems. The current managed JDKs and private game installations support Windows x64 and Linux x64. macOS and ARM64 are build targets while their runtime setup and gameplay are in development. See the [CI matrix](docs/ci.md) and [runtime qualification](docs/runtime.md).

On macOS, GPUI's File and View menus and native accessibility adapter are still pending. The Svelte/Tauri edition also needs native macOS instance editors, confirmations, and notices. Interactive macOS qualification remains open for both editions.

The [GPUI application](crates/gpui-launcher) is the primary desktop frontend. The [Svelte interface](src) and [Tauri shell](src-tauri) remain available for comparison. Shared Rust code owns [profiles](crates/profiles), [Java runtime preparation](crates/runtime), [vanilla installation](crates/vanilla), and [pack import](crates/pack).


---

# Source: ../carbon-desktop-public/README.md — License

## License

Carbon Desktop source is available under the [Mozilla Public License 2.0](LICENSE). Bundled and inherited material retains its own license and notices. See the [third-party notices](third_party) and [inherited design assets](design-system/inherited).
