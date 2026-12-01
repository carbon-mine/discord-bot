export const commands = [
  { name: 'carbonmine', description: 'Overview of the carbonmine project' },
  { name: 'panel', description: 'About Carbon Panel' },
  { name: 'desktop', description: 'About Carbon Desktop' },
  { name: 'registry', description: 'About Carbon Mod Registry' },
  { name: 'docs', description: 'Links to carbonmine documentation' },
  { name: 'links', description: 'All carbonmine links' },
  { name: 'releases', description: 'Latest releases across carbonmine projects' },
  { name: 'roadmap', description: 'Current carbonmine roadmap' },
  { name: 'status', description: 'Current focus and known work across carbonmine projects' },
  {
    name: 'ask',
    description: 'Ask the carbonmine AI a question about the products and projects',
    options: [
      {
        type: 3,
        name: 'question',
        description: 'Your question',
        required: true,
      },
    ],
  },
];
