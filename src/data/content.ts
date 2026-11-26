export interface WorkItemData {
  title: string;
  body: string;
}

export interface ProjectData {
  title: string;
  body: string;
  linkLabel?: string;
  linkHref?: string;
  image?: string;
  imageAlt?: string;
  status?: string;
}

export interface LinkData {
  label: string;
  href: string;
}

export const profile = {
  name: 'Stephanie Coffey',
  tagline: 'Senior Full Stack Developer',
  location: 'Fernie, British Columbia',
};

export const aboutParagraphs: string[] = [
  'I am a senior software engineer working on a large-scale web platform ' +
    'used by hundreds of thousands of customers. My recent work centres on ' +
    'platform and integration problems: connecting systems, moving content ' +
    'between them without loss, and opening products up to AI tools safely. ' +
    'Before that I built ecommerce checkout and fulfillment for more than ' +
    '1,600 winery customers at WineDirect, and at Coinfield I was the sole ' +
    'developer responsible for a customer relationship management system ' +
    'built in Ruby on Rails.',
  'Ruby on Rails and Node.js behind the services; TypeScript and React in front ' +
    'of them.',
];

export const workItems: WorkItemData[] = [
  {
    title: 'MCP support for AI tooling',
    body:
      'I wrote the specification for connecting a page-building product to ' +
      'AI tools through the Model Context Protocol: catalog discovery, ' +
      'plan-aware routing, and targeted edits that never overwrite a ' +
      "teammate's changes. Internal teams were building real pages with it " +
      'within weeks.',
  },
  {
    title: 'Page migration importer',
    body:
      'A tool that converts customer pages between two generations of a ' +
      'page builder: converters for content that does not translate ' +
      'directly, a cloud deployment with infrastructure as code, and a ' +
      'rendering harness that compares every converted page against the ' +
      'original so nothing is lost silently. In development.',
  },
  {
    title: 'Multi-step forms',
    body:
      'From a hackweek prototype to a full launch to all customers: step ' +
      'management in the editor, and navigation, a progress bar, field ' +
      'validation, and submission on the published page, released behind a ' +
      'feature flag with event tracking.',
  },
  {
    title: 'Plan-level feature gating',
    body:
      'The feature gating a new pricing tier needed before it could ' +
      'launch: gates for custom code features, feature flags across two ' +
      'applications, and an override path for support staff.',
  },
];

export const navLinks: LinkData[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/projects' },
];

export const beyondWorkParagraphs: string[] = [
  'Outside of work I sew and embroider on a Brother SE700, making everything ' +
    'from book sleeves to a hand-filled advent calendar. I live in Fernie, ' +
    'British Columbia, and spend as much of the year as I can outside: mountain ' +
    'biking and trail time in the summer, Nordic skiing and downhill in the ' +
    'winter. Trivia nights are a standing favourite, which surprises nobody ' +
    'who has seen the size of my book collection.',
  'I have fostered dogs over the years, alongside two big dogs of my own, ' +
    'so a good chunk of life happens out on walks and trails with a dog ' +
    'attached.',
];

export const siteProjects: ProjectData[] = [
  {
    title: 'The Library',
    body:
      'A Ruby on Rails app for lending my real book collection to friends. ' +
      'The catalogue holds the books on my actual shelves; members can browse, ' +
      'request to borrow, keep reading lists, and recommend books to each ' +
      'other, with overdue reminders by email. Hosted on Render with a ' +
      'Postgres database.',
    linkLabel: 'library.stephcoffey.ca',
    linkHref: 'https://library.stephcoffey.ca',
    image: '/library-screenshot.png',
    imageAlt: 'The Library app home page, showing the collection totals',
  },
  {
    title: 'Desk robot',
    body:
      'A small desk robot with animated eyes, built from an Arduino UNO R3 ' +
      'starter kit: an LED matrix face, motion and distance sensors, and a ' +
      'servo so it can turn its head and react to people. A Raspberry Pi brain ' +
      'for camera and voice is planned for later.',
  },
  {
    title: 'This website',
    body:
      'A React and TypeScript single-page app with client-side routing, ' +
      'deployed as a static site. Plain files, no server, nothing to sleep.',
  },
];

export interface SidebarInfoItem {
  label: string;
  value: string;
  href?: string;
}

export const sidebarInfo: SidebarInfoItem[] = [
  { label: 'Location', value: 'Fernie, BC, Canada' },
  { label: 'GitHub', value: 'github.com/SjS16', href: 'https://github.com/SjS16' },
  { label: 'LinkedIn', value: 'LinkedIn', href: 'https://www.linkedin.com/in/sjs16/' },
];

export interface LanguageStat {
  name: string;
  percent: number;
}

// Snapshot of Steph's public GitHub (account SjS16, her own repos only),
// pulled Nov 26, 2026. Public repos only: her day-job work is private, so
// TypeScript reads lower here than in her actual work. Edit freely.
export const languages: LanguageStat[] = [
  { name: 'Ruby', percent: 36 },
  { name: 'JavaScript', percent: 32 },
  { name: 'HTML', percent: 19 },
  { name: 'TypeScript', percent: 9 },
  { name: 'CSS', percent: 3 },
];

export interface StatItem {
  value: string;
  label: string;
}

export const stats: StatItem[] = [
  { value: '8+', label: 'Years Experience' },
  { value: '100K+', label: 'End Users' },
  { value: '1,600+', label: 'Winery Customers' },
];

export const hero = {
  headline: 'I build platforms, and the tools that connect them.',
  codeLine: 'TypeScript · Ruby on Rails · React · MCP',
  intro:
    'Senior full stack developer in Fernie, BC. I work on platform, ' +
    'integrations, and AI tooling for a large-scale web platform, and ' +
    'build smaller things for fun on the side.',
  buttonLabel: 'See my projects',
  buttonHref: '/projects',
};

export const skillCards: WorkItemData[] = [
  {
    title: 'Full-Stack Development',
    body:
      'End-to-end product work in Rails, Node, and TypeScript: data models, ' +
      'services, and the interfaces in front of them, shipped behind flags ' +
      'with tracking.',
  },
  {
    title: 'Platform & APIs',
    body:
      'The shared surfaces other teams build on: plan-level feature gating ' +
      'across applications, plan-aware routing, and analytics pipelines ' +
      'that hold up at scale.',
  },
  {
    title: 'Integrations',
    body:
      'Connecting systems that were not designed for each other: checkout and ' +
      'fulfillment integrations, event pipelines, and a converter that moves ' +
      'pages between two builders without loss.',
  },
  {
    title: 'AI Tooling & MCP',
    body:
      'Designed and built Model Context Protocol support that lets AI tools ' +
      'list, read, and edit real product data through a controlled surface. ' +
      'Now in use by internal teams.',
  },
  {
    title: 'Frontend Engineering',
    body:
      'React and TypeScript interfaces for tools people use all day, ' +
      'including complex form flows taken from a hackweek prototype to a ' +
      'full customer launch.',
  },
  {
    title: 'Reliability & Delivery',
    body:
      'Alert audits and runbooks, upgrades across services, and CI/CD ' +
      'pipelines: the unglamorous work that keeps shipped software healthy.',
  },
];

export interface ExperienceItem {
  range: string;
  title: string;
  body: string;
}

export const experience: ExperienceItem[] = [
  {
    range: '2021–now',
    title: 'Senior Software Engineer, Unbounce',
    body:
      'Senior engineer on a large-scale web platform, and the lead engineer ' +
      'for its legacy page builder. The work: platform, integrations, and ' +
      'AI tooling.',
  },
  {
    range: '2019–2021',
    title: 'Developer, WineDirect',
    body:
      'Ecommerce for more than 1,600 winery customers: checkout, fulfillment, ' +
      'and the shipping and mapping integrations behind them.',
  },
  {
    range: '2018',
    title: 'Developer, Coinfield',
    body:
      'First development job: the only developer responsible for a customer ' +
      'relationship management system built in Ruby on Rails.',
  },
];

export const alsoLine =
  'Fernie, BC. Mountain biker, Nordic skier, sewist and embroiderer, ' +
  'keeper of a large book collection and two big dogs.';

export interface StackGroup {
  title: string;
  items: string[];
}

export const techStack: StackGroup[] = [
  { title: 'Languages', items: ['TypeScript', 'Ruby', 'JavaScript', 'SQL'] },
  { title: 'Frameworks', items: ['React', 'Ruby on Rails', 'Node.js'] },
  { title: 'Data & APIs', items: ['PostgreSQL', 'GraphQL', 'REST APIs'] },
  {
    title: 'Tools & Platforms',
    items: ['AWS Lambda', 'Terraform', 'Docker', 'GitHub', 'CI/CD', 'MCP'],
  },
];

export const contact = {
  blurb:
    'Want to talk about a role, a project, or a book recommendation? ' +
    'Email is the fastest way to reach me.',
  email: 'stephsimpsoncoffey@gmail.com',
};

export const earlyProjectsIntro =
  'Where it started: small apps from 2018, when I was learning to code. ' +
  'None of them are polished, and all of them taught me something.';

export const earlyProjects: ProjectData[] = [
  {
    title: 'Tweeter',
    body: 'A Twitter clone: my first real single-page app, built with jQuery and AJAX.',
    linkLabel: 'GitHub',
    linkHref: 'https://github.com/SjS16/tweeter',
  },
  {
    title: 'Chatty',
    body: 'A real-time open chat app, and my first taste of React and websockets.',
    linkLabel: 'GitHub',
    linkHref: 'https://github.com/SjS16/chatty',
  },
  {
    title: 'To Do List',
    body:
      'An auto-categorizing to-do list: type a task and it files itself under ' +
      'watch, eat, read, or buy, using outside APIs to decide.',
    linkLabel: 'GitHub',
    linkHref: 'https://github.com/SjS16/toDoList',
  },
  {
    title: 'TrekCheque',
    body: 'A road trip planning and expense splitting app, built in Rails.',
    linkLabel: 'GitHub',
    linkHref: 'https://github.com/SjS16/trekcheque',
  },
];
