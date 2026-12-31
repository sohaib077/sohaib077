// Every word and date drawn in the SVGs lives here. Edit, then run `npm run build`.

export const hero = {
  name: 'Sohaib Mahmoud',
  role: 'SOFTWARE ENGINEER',
  // *word* takes the client colour, _word_ the server colour.
  headline: ['I build *both* _sides_', 'of the request.'],
  headlineNarrow: ['I build', '*both* _sides_', 'of the request.'],
  // A real call from AL-YOUSR, in the order the code runs it.
  tap: 'tap Approve',
  request: 'POST /api/expenses/{id}/approve',
  response: '200 OK',
  client: { label: 'FLUTTER', nodes: ['cubit', 'repo'] },
  server: {
    label: 'JAVA SPRING BOOT',
    nodes: ['rate limit', 'JWT filter', 'controller', 'service'],
    serviceNote: 'version check',
  },
  database: 'PostgreSQL',
};

export const cards = {
  rkz: {
    name: 'RKZ',
    kind: 'TRIVIA PLATFORM',
    stat: '20,000+ PLAYERS',
    title: 'New backend, same UI',
    text: 'Moved from Firebase to REST behind one interface.',
  },
  alyousr: {
    name: 'AL-YOUSR',
    kind: 'EXPENSE SYSTEM',
    stat: '60+ ENDPOINTS',
    title: 'Two reviewers, one expense',
    text: 'The first approval wins. The second gets a 409.',
  },
  elmarwa: {
    name: 'EL-MARWA',
    kind: 'E-LEARNING',
    stat: '6,000+ STUDENTS',
    title: 'Paid files stay in the app',
    text: 'PDFs are encrypted on disk, opened only in memory.',
  },
  mobiwall: {
    name: 'MOBI-WALL',
    kind: 'PARENTAL CONTROL',
    stat: 'GRADE A+',
    title: 'Where Flutter stops, Java starts',
    text: 'A native service blocks restricted apps as they open.',
  },
  shalah: {
    name: 'SHALAH',
    kind: '2V2 CARD GAME',
    stat: 'REAL TIME',
    title: 'Four phones, no game server',
    text: 'One phone hosts. If it leaves, another takes over.',
  },
  shehub: {
    name: 'SHE-HUB',
    kind: 'CORPORATE E-LEARNING',
    stat: 'ON GOOGLE PLAY',
    title: 'Close the app, keep your place',
    text: 'Progress is saved on the device, so videos resume.',
  },
};

// Months are 1-12. `end: null` means present.
export const trace = [
  {
    org: 'Fayoum University',
    role: 'B.Sc. Computer and Systems Engineering',
    start: [2020, 9],
    end: [2025, 7],
    dates: 'Sep 2020 – Jul 2025',
    muted: true,
  },
  {
    org: 'Codex Technologies',
    role: 'Software Engineer, freelance',
    start: [2023, 5],
    end: [2025, 1],
    dates: 'May 2023 – Jan 2025',
  },
  {
    org: 'Slash Hub',
    role: 'Software Engineer Intern',
    start: [2024, 7],
    end: [2024, 10],
    dates: 'Jul 2024 – Oct 2024',
  },
  {
    org: 'Hatching Ducks',
    role: 'Software Engineer',
    start: [2025, 1],
    end: null,
    dates: 'Jan 2025 – Present',
  },
  {
    org: 'Future of Egypt',
    role: 'Software Engineer, part-time',
    start: [2025, 11],
    end: [2026, 12],
    dates: 'Nov 2025 – Dec 2026',
  },
];

// Four columns, in the order a request meets them. [name, icon, lead?] Icons come from icons.mjs.
export const stack = [
  {
    label: 'CLIENT',
    voice: 'client',
    items: [
      ['Flutter', 'flutter', true],
      ['Dart', 'dart', true],
      ['BLoC/Cubit', 'bloc'],
      ['RxDart', 'streams'],
      ['Flutter Web', 'globe'],
      ['Android', 'android'],
      ['iOS', 'apple'],
      ['Kotlin', 'kotlin'],
    ],
  },
  {
    label: 'SERVER',
    voice: 'server',
    items: [
      ['Java', 'java', true],
      ['Spring Boot', 'leaf', true],
      ['Spring Security', 'shield'],
      ['JWT', 'key'],
      ['Node.js', 'node'],
      ['REST', 'rest'],
      ['WebSockets', 'socket'],
      ['Server-Sent Events', 'sse'],
    ],
  },
  {
    label: 'DATA',
    voice: 'server',
    items: [
      ['PostgreSQL', 'database', true],
      ['SQL Server', 'server'],
      ['Hibernate', 'layers'],
      ['Flyway', 'route'],
      ['Firebase', 'firebase'],
      ['Supabase', 'supabase'],
      ['SQLite', 'feather'],
      ['Hive', 'hexagon'],
    ],
  },
  {
    label: 'DELIVERY',
    voice: 'server',
    items: [
      ['Docker', 'docker', true],
      ['GitHub Actions', 'actions'],
      ['JUnit', 'flask'],
      ['Testcontainers', 'container'],
      ['bloc_test', 'tube'],
      ['fastlane', 'fastlane'],
      ['Shorebird', 'bird'],
      ['Sentry', 'sentry'],
    ],
  },
];

// A strip under the columns: used to build the work, not part of a request.
export const ai = {
  label: 'GENERATIVE AI',
  items: [
    ['Claude Code', 'terminal'],
    ['MCP', 'plug'],
    ['Prompt Engineering', 'prompt'],
  ],
};

// Large buttons: `solid` is the one to press first.
export const buttons = {
  portfolio: { label: 'Portfolio', icon: 'globe', solid: true },
  linkedin: { label: 'LinkedIn', icon: 'linkedin' },
  email: { label: 'Email', icon: 'mail' },
  hello: { label: 'Say hello', icon: 'send', solid: true },
};

// Small links under the project cards. On phones only the icon is shown.
export const links = {
  googleplay: { label: 'Google Play', icon: 'googleplay', voice: 'client' },
  appstore: { label: 'App Store', icon: 'appstore', voice: 'client' },
  video: { label: 'Video', icon: 'play', voice: 'client' },
  demo: { label: 'Live demo', icon: 'globe', voice: 'client' },
  code: { label: 'Code', icon: 'code', voice: 'server' },
  docs: { label: 'API docs', icon: 'docs', voice: 'server' },
};
