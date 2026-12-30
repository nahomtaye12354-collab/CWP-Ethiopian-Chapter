export type PageRoute = 'home' | 'chapters' | 'events' | 'contact' | 'about';

export type PhotoCategory = 'all' | 'workshops' | 'collaboration' | 'hardware' | 'community';

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  note: string;
  category: Exclude<PhotoCategory, 'all'>;
  aspect: 'landscape' | 'portrait' | 'square';
  heroTilt?: number;
}

export interface CourseItem {
  id: string;
  title: string;
  level: string;
  description: string;
  href: string;
  providerLabel: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_META = {
  brandName: 'CodeWithPurpose Ethiopia',
  shortName: 'CodeWithPurpose',
  region: 'Ethiopia',
  globalEmail: 'team@codewithpurpose.org',
  globalEmailDisclaimer:
    'This is the official email for the global CodeWithPurpose organization, not a locally created Ethiopian address.',
  copyright: '© 2026 CodeWithPurpose Ethiopia',
  links: {
    globalSite: 'https://www.codewithpurpose.org/',
    indiaReference: 'https://india.codewithpurpose.org/',
    volunteer: 'https://www.codewithpurpose.org/join',
    donate: 'https://www.codewithpurpose.org/donate',
    courses: 'https://www.codewithpurpose.org/courses',
    pythonCourse: 'https://www.udemy.com/course/introduction-to-python-bootcamp/',
    vibecodingCourse: 'https://www.udemy.com/course/vibecoding-101/',
    discord: 'https://discord.gg/8xqYFPD5fk',
    instagram: 'https://www.instagram.com/codewpurpose/',
    x: 'https://x.com/codewpurpose',
    github: 'https://github.com/codewpurpose',
  },
} as const;

export const NAV_LINKS: Array<
  | { label: string; route: PageRoute; external?: false }
  | { label: string; href: string; external: true }
> = [
  { label: 'Chapters', route: 'chapters' },
  { label: 'Events', route: 'events' },
  { label: 'Contact', route: 'contact' },
  { label: 'About', route: 'about' },
  { label: 'Volunteer', href: SITE_META.links.volunteer, external: true },
];

export const HERO_CONTENT = {
  eyebrow: '01 / Workshops',
  headlineLine1: 'Free coding',
  headlineAccent: 'workshops',
  headlineLine2: 'across Ethiopia',
  subheading:
    "You don't need coding experience to join. Come learn alongside other students.",
  primaryCta: 'Find a workshop',
  secondaryCta: 'Join or start a chapter',
  cyclePrefix: 'Workshops that are',
  cycleWords: ['free', 'student-led', 'hands-on', 'for beginners'],
  stripEyebrow: 'Student-led learning',
  stripSub:
    'Community photography highlighting student-led coding, electronics, and collaborative tech learning.',
};

export const WHY_CONTENT = {
  eyebrow: '02 / Why',
  statementStart:
    'A student-run nonprofit making tech education free and accessible for',
  statementAccent: 'every student in Ethiopia.',
  linkLabel: 'About our chapter',
  stampText: 'FREE CODING • LED BY STUDENTS • ',
  pillars: [
    {
      title: 'Free',
      accent: false,
      description: 'Free education — every workshop and global course costs nothing.',
    },
    {
      title: 'Students',
      accent: true,
      description: 'Student-led workshops organized by peers who love to build.',
    },
    {
      title: 'Beginners',
      accent: false,
      description: 'Beginners welcome — no prior coding background is ever required.',
    },
  ],
};

export const HOST_CONTENT = {
  eyebrow: '03 / Host',
  headlineStart: 'Bring a workshop to your',
  headlineAccent: 'community',
  body: 'Tell us where your school, university, or youth center in Ethiopia is located and what students would like to learn. Inquiries are prepared for the global CodeWithPurpose team to help coordinate next steps.',
  figureNumber: '02',
  figureCaption:
    'Student coding, collaboration, and hands-on learning scenes.',
};

export const PHOTOS_CONTENT = {
  eyebrow: '04 / Photos',
  headlineStart: 'Scenes of students',
  headlineAccent: 'building',
  sub: 'Scenes highlighting student-led workshops, collaboration, robotics, and community tech learning.',
  ctaLabel: 'See all events & photos',
};

export const CHAPTERS_CONTENT = {
  eyebrow: '05 / Chapters',
  headlineStart: 'Find or start a local',
  headlineAccent: 'chapter',
  body: 'Tell us your city or school in Ethiopia and whether you want to join, volunteer, or help launch the first student-led chapter near you.',
  ctaLabel: 'See the Chapters page',
  emptyStateNotice:
    'No officially verified local CodeWithPurpose Ethiopia chapters are listed yet. We never publish unconfirmed chapters or invented team members — reach out to help start the first one.',
};

export const LEARN_CONTENT = {
  eyebrow: '06 / Learn',
  headlineStart: 'Learn at your own',
  headlineAccent: 'pace',
  body: 'Explore free, beginner-friendly coding courses published by the international CodeWithPurpose learning platform.',
  primaryCta: 'Explore all courses',
  secondaryCta: 'Donate',
};

export const COURSES: CourseItem[] = [
  {
    id: 'all-courses',
    title: 'All Free Courses',
    level: 'Self-paced · Global platform',
    description:
      'Browse the complete catalog of free, student-built courses and learning paths from CodeWithPurpose Global.',
    href: SITE_META.links.courses,
    providerLabel: 'codewithpurpose.org/courses',
  },
  {
    id: 'python',
    title: 'Python for Beginners',
    level: 'Beginner · No setup experience needed',
    description:
      'Write your first Python programs step by step, covering variables, conditionals, loops, functions, and real exercises.',
    href: SITE_META.links.pythonCourse,
    providerLabel: 'Free Udemy Course',
  },
  {
    id: 'vibecoding',
    title: 'Vibecoding 101',
    level: 'Beginner to Intermediate · Modern workflow',
    description:
      'Learn how to build applications thoughtfully with modern AI coding tools while understanding how the underlying code works.',
    href: SITE_META.links.vibecodingCourse,
    providerLabel: 'Free Udemy Course',
  },
];

/**
 * Community photography stored locally in /public/assets/aistudio/.
 */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'collab-laptops',
    src: './assets/aistudio/8b24c9fe51649e89cff0aad146b952da22559720-1601x1000_ceb7a289.jpg',
    alt: 'Four young developers talking through code around open laptops with JavaScript, Node, and C++ stickers',
    caption: 'Collaborative laptop session',
    note: 'Students reviewing code and building together during a collaborative laptop session.',
    category: 'collaboration',
    aspect: 'landscape',
    heroTilt: -4,
  },
  {
    id: 'coding-camp',
    src: './assets/aistudio/IMG_20260218_102416_756-1024x683_5a85624c.jpg',
    alt: 'Students coding on laptops during a classroom session with a Coding Camp banner behind them',
    caption: 'Focused coding camp workshop',
    note: 'Hands-on classroom coding session with students working side by side on laptops.',
    category: 'workshops',
    aspect: 'landscape',
    heroTilt: 3,
  },
  {
    id: 'hardware-pair',
    src: './assets/aistudio/images_a17a2093.jpg',
    alt: 'Two students collaborating at a table with a laptop and a microcontroller breadboard circuit',
    caption: 'Hands-on electronics & coding',
    note: 'Peer collaboration combining software logic with microcontroller breadboard wiring.',
    category: 'hardware',
    aspect: 'landscape',
    heroTilt: -2.5,
  },
  {
    id: 'robotics-prototype',
    src: './assets/aistudio/images__1__0945480e.jpg',
    alt: 'Smiling student carefully adjusting wiring on a humanoid robotics head prototype',
    caption: 'Student robotics prototyping',
    note: 'Creative hardware exploration and wiring work on a humanoid robotics prototype.',
    category: 'hardware',
    aspect: 'landscape',
    heroTilt: 3.5,
  },
  {
    id: 'exhibition-talk',
    src: './assets/aistudio/coders-initiative-exhibition-students_21680fcc.jpg',
    alt: 'Students attentively watching an instructor hold a tablet in front of digital globe exhibition displays',
    caption: 'Interactive technology demonstration',
    note: 'Students exploring digital tools during an interactive group demonstration.',
    category: 'community',
    aspect: 'landscape',
    heroTilt: -3.2,
  },
  {
    id: 'hoodie-laptop',
    src: './assets/aistudio/IMG_5712_b3110f6c.webp',
    alt: 'Student in a burgundy hoodie writing code on a laptop at a clean white lab desk',
    caption: 'Independent coding practice',
    note: 'Focused self-paced coding practice at a student workstation.',
    category: 'workshops',
    aspect: 'portrait',
    heroTilt: 2.8,
  },
  {
    id: 'peer-notes',
    src: './assets/aistudio/working-mobile_bdce288a.jpg',
    alt: 'Three students leaning over handwritten notes together beside a desktop computer monitor',
    caption: 'Peer mentoring & problem solving',
    note: 'Students talking through notes and solving problems together at a desk.',
    category: 'collaboration',
    aspect: 'square',
  },
  {
    id: 'digital-skills-lab',
    src: './assets/aistudio/ethiopia-digital-skills-students.jpg_f2572d8d.jpg',
    alt: 'Instructor high-fiving a smiling student inside a brightly colored school computer lab',
    caption: 'Computer lab encouragement',
    note: 'Encouraging milestone moment inside a student computer lab.',
    category: 'community',
    aspect: 'landscape',
  },
];

export const HERO_FLOATING_PHOTOS = {
  left: [
    GALLERY_PHOTOS[1], // coding camp
    GALLERY_PHOTOS[2], // hardware pair
    GALLERY_PHOTOS[5], // hoodie portrait
  ],
  right: [
    GALLERY_PHOTOS[0], // collab laptops
    GALLERY_PHOTOS[3], // robotics
    GALLERY_PHOTOS[4], // exhibition talk
  ],
};

export const PHOTO_CATEGORIES: Array<{ id: PhotoCategory; label: string }> = [
  { id: 'all', label: 'All scenes' },
  { id: 'workshops', label: 'Workshops' },
  { id: 'collaboration', label: 'Collaboration' },
  { id: 'hardware', label: 'Hardware' },
  { id: 'community', label: 'Community' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'experience',
    question: 'Do I need any coding experience to join a workshop?',
    answer:
      'No. CodeWithPurpose workshops are designed for complete beginners alongside curious students who have coded before. Everything starts from fundamentals.',
  },
  {
    id: 'cost',
    question: 'Are CodeWithPurpose workshops and courses really free?',
    answer:
      'Yes. Workshops and all courses shared on the global CodeWithPurpose learning platform are completely free for students.',
  },
  {
    id: 'ethiopia-status',
    question: 'How is CodeWithPurpose Ethiopia connected to the global organization?',
    answer:
      'CodeWithPurpose Ethiopia follows the visual identity, structure, and mission of the global student-run CodeWithPurpose nonprofit—modeled closely after the India chapter. All official correspondence currently routes through the global contact email, team@codewithpurpose.org.',
  },
  {
    id: 'start-chapter',
    question: 'Can my school or university start a local chapter?',
    answer:
      'Yes. Students, teachers, and youth clubs in any city in Ethiopia can submit a chapter interest note through this site or join the global Discord to connect with organizers.',
  },
  {
    id: 'email-note',
    question: 'Is team@codewithpurpose.org an Ethiopian office email?',
    answer:
      'No. team@codewithpurpose.org is the global CodeWithPurpose organization email. We label it explicitly so visitors always know where their message goes.',
  },
  {
    id: 'events-listed',
    question: 'Why are no specific past Ethiopian chapter events or statistics listed yet?',
    answer:
      'We only publish verified chapter records, dates, and team listings. New Ethiopia workshops and local chapters are added as soon as organizers confirm them.',
  },
];

export const FOOTER_COLUMNS = {
  learn: [
    { label: 'All Courses', href: SITE_META.links.courses, external: true },
    { label: 'Python for Beginners', href: SITE_META.links.pythonCourse, external: true },
    { label: 'Vibecoding 101', href: SITE_META.links.vibecodingCourse, external: true },
  ],
  story: [
    { label: 'About Ethiopia', route: 'about' as PageRoute, external: false },
    { label: 'Get Involved', route: 'contact' as PageRoute, external: false },
    { label: 'Join or Start a Chapter', route: 'chapters' as PageRoute, external: false },
    { label: 'Volunteer', href: SITE_META.links.volunteer, external: true },
    { label: 'Donate', href: SITE_META.links.donate, external: true },
    { label: 'Contact Us', route: 'contact' as PageRoute, external: false },
  ],
  resources: [
    { label: 'Events', route: 'events' as PageRoute, external: false },
    { label: 'FAQ', route: 'about' as PageRoute, hash: 'faq', external: false },
    { label: 'Global CodeWithPurpose', href: SITE_META.links.globalSite, external: true },
  ],
};
