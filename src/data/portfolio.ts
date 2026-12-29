import type {
  ChapterMeta,
  CertificationEntry,
  CraftPillar,
  EducationEntry,
  ExperienceEntry,
  ForgeProject,
  OpenSourceSkill,
  ProjectEntry,
} from '../types/portfolio';

export const PROFILE = {
  name: 'Marcelino Budiman',
  role: 'iOS Developer',
  location: 'Jakarta, Indonesia',
  email: 'Marcelinobudiman47@gmail.com',
  phoneDisplay: '+62 895 1334 8921',
  phoneHref: 'tel:+6289513348921',
  whatsappHref:
    'https://wa.me/6289513348921?text=Hi%20Marcelino%2C%20I%20just%20visited%20your%20portfolio%20and%20would%20love%20to%20connect.',
  linkedin: 'https://www.linkedin.com/in/marcelino-budiman/',
  github: 'https://github.com/MarcelinoBudiman',
  headline: 'Native iOS craft, built to last at scale.',
  intro:
    'Jakarta-based iOS Developer (4+ years) & Apple Developer Academy graduate. I ship fast, resilient Swift and SwiftUI apps used by thousands daily.',
  proofMetrics: [
    { value: '99.99%', label: 'AXISNet crash-free' },
    { value: '90% DAU', label: 'Playground engagement' },
    { value: '4+ yrs', label: 'Production iOS' },
    { value: '7 sem', label: 'BINUS CS (3.65 GPA)' },
  ],
};

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'sanctum',
    roman: 'I',
    label: 'Home',
    shortLabel: 'Home',
    themeName: 'The Sanctum',
    spellName: 'Lantern Starlight',
    tourNote:
      'Welcome! I am Oculus. Follow me across Marcelino\'s iOS portfolio, starting with his flagship apps.',
  },
  {
    id: 'grimoire',
    roman: 'II',
    label: 'Portfolio',
    shortLabel: 'Work',
    themeName: 'The Grimoire',
    spellName: 'Arcane Portal',
    tourNote:
      'AXISNet is the centerpiece: 99.99% crash-free stability, Top 10 SKU sales via QRIS, and SwiftUI rejuvenation.',
  },
  {
    id: 'chronicle',
    roman: 'III',
    label: 'Experience',
    shortLabel: 'Career',
    themeName: 'The Chronicle',
    spellName: 'Parchment Unfurl',
    tourNote:
      'From XL Axiata and Healstation to Apple Developer Academy and mentoring six BINUS peers past a 3.0 GPA.',
  },
  {
    id: 'arcana',
    roman: 'IV',
    label: 'Skills',
    shortLabel: 'Skills',
    themeName: 'The Arcana',
    spellName: 'Constellation',
    tourNote:
      'SwiftUI rejuvenation, reactive streams, 3rd Party SDK Integration, Flutter host readiness, and open-source AI skills.',
  },
  {
    id: 'owlery',
    roman: 'V',
    label: 'Contact',
    shortLabel: 'Contact',
    themeName: 'The Owlery',
    spellName: 'Wax-Seal Dispatch',
    tourNote:
      'We made it! Reach Marcelino on WhatsApp, email, phone, LinkedIn, or GitHub right here.',
  },
  {
    id: 'forge',
    roman: 'VI',
    label: 'AI Lab',
    shortLabel: 'AI Lab',
    themeName: 'The Forge',
    spellName: 'Arcane Forge',
    tourNote:
      'Beyond Swift: open-source AI skills on GitHub (30+ stars), this portfolio, BukanFiksi, StackBench, Spirit Forge RNG, and ResiCrop.',
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'axisnet',
    name: 'AXISNet',
    subtitle: 'PT XL Axiata TBK',
    role: 'iOS Developer',
    period: 'Sep 2024 - Present',
    status: 'live',
    statusLabel: 'Live on App Store',
    featured: true,
    summary:
      'Flagship native telco iOS app. Leading SwiftUI rejuvenation while pushing production stability and product growth.',
    metrics: [
      { value: '99.55% -> 99.99%', label: 'Crash-free sessions' },
      { value: 'Top 10 SKUs', label: 'Sales lift via Minta Bayarin QRIS' },
      { value: '90% DAU', label: 'After Playground revamp' },
    ],
    highlights: [
      'Shipped 5 features on time: Transfer Pulsa, Transfer Quota, BYOP, Playground, and Minta Bayarin QRIS.',
      'Leading SwiftUI rejuvenation and reusable UI components alongside unit tests.',
    ],
    deepDive: [
      'Fixed memory leaks and reduced unsafe force unwraps to reach 99.99% crash-free sessions.',
      'Unified MoEngage and Firebase into a single source via 3rd Party SDK Integration and the Adapter Pattern.',
      'Added Lottie animations for ALifeTime (Loyalty) and prepared the native host app for Flutter modules.',
      'Prepared pre-production UAT environments across release cycles.',
    ],
    stack: ['Swift', 'SwiftUI', 'UIKit', 'RxSwift', '3rd Party SDK Integration', 'Lottie', 'Flutter Host'],
    storeUrl: 'https://apps.apple.com/id/app/axisnet/id497146073',
    storeLabel: 'Open on App Store',
  },
  {
    id: 'bgle',
    name: 'Bgle (비글)',
    subtitle: 'PT Healstation Indonesia',
    role: 'iOS Developer & SCRUM Lead',
    period: '2022 - 2024',
    status: 'live',
    statusLabel: 'App Store (Regional)',
    summary: 'Consumer SwiftUI + Combine app with Naver, Kakao, and Apple Login, led under SCRUM.',
    highlights: [
      'Integrated multi-provider login (Naver, Kakao, Apple).',
      'Supervised sprint delivery with SCRUM.',
    ],
    stack: ['SwiftUI', 'Combine', 'Naver', 'Kakao', 'Apple Login'],
    storeUrl: 'https://apps.apple.com/id/app/%EB%B9%84%EA%B8%80/id1666187120',
    storeLabel: 'Regional App Store',
    availabilityNote: 'Available on regional/Korean App Store.',
  },
  {
    id: 'seeds',
    name: 'SEEDS',
    subtitle: 'Apple Developer Academy @ BINUS',
    role: 'iOS Developer & Designer',
    period: '2022 - 2023',
    status: 'case-study',
    statusLabel: 'Academy Release',
    summary: 'Children\'s sex education app taken from Lotus Blossom ideation and Figma prototypes to App Store.',
    highlights: [
      'Designed Lo-Fi and Hi-Fi prototypes in Sketch & Figma.',
      'Built natively with Swift, SwiftUI, and UIKit.',
    ],
    stack: ['Swift', 'SwiftUI', 'UIKit', 'Figma'],
    availabilityNote: 'Original App Store build has expired.',
  },
  {
    id: 'caffeine-store',
    name: 'Caffeine Store',
    subtitle: 'PT Healstation Indonesia',
    role: 'iOS Developer',
    period: '2022 - 2024',
    status: 'internal',
    statusLabel: 'Internal App',
    summary: 'Internal store app built on SwiftUI, Combine, MVVM, and Firebase Notifications.',
    highlights: [
      'Clean MVVM state separation with Combine.',
      'Real-time operational alerts via Firebase.',
    ],
    stack: ['SwiftUI', 'Combine', 'MVVM', 'Firebase'],
    availabilityNote: 'Internal company distribution only.',
  },
  {
    id: 'finetalk',
    name: 'Finetalk',
    subtitle: 'PT Healstation Indonesia',
    role: 'iOS Developer',
    period: '2022 - 2023',
    status: 'case-study',
    statusLabel: 'Archived Build',
    summary: 'Continued an active iOS codebase and implemented reliable local data persistence.',
    highlights: [
      'Added persistent local storage across sessions.',
      'Maintained smooth team handoff continuity.',
    ],
    stack: ['Swift', 'UIKit', 'Persistence'],
    availabilityNote: 'Archived test build.',
  },
];

export const EXPERIENCES: ExperienceEntry[] = [
  {
    id: 'xl-axiata',
    role: 'iOS Developer',
    organization: 'PT XL Axiata TBK',
    period: 'Sep 2024 - Present',
    location: 'Jakarta',
    summary: 'Native AXISNet iOS app across reliability, growth features, and SwiftUI rejuvenation.',
    achievements: [
      'Raised crash-free sessions from 99.55% to 99.99% and introduced unit tests.',
      'Launched 5 features on time; Minta Bayarin QRIS lifted non-popular SKUs into Top 10 sales, Playground reached 90% DAU.',
      'Leading SwiftUI rejuvenation, 3rd Party SDK Integration via Adapter Pattern, Lottie loyalty animations, and Flutter host prep.',
    ],
    stack: ['Swift', 'SwiftUI', 'UIKit', 'RxSwift', '3rd Party SDK Integration', 'Lottie'],
  },
  {
    id: 'healstation',
    role: 'Junior iOS Developer',
    organization: 'PT Healstation Indonesia',
    period: 'Sep 2022 - Sep 2024',
    location: 'Jakarta',
    summary: 'Shipped consumer and enterprise iOS apps with SwiftUI and Combine.',
    achievements: [
      'Shipped Bgle App (Naver, Kakao, Apple Login) and supervised sprints via SCRUM.',
      'Built internal Caffeine Store App with MVVM and Firebase Notifications.',
      'Extended Finetalk with local data persistence.',
    ],
    stack: ['SwiftUI', 'Combine', 'MVVM', 'Firebase', 'SCRUM'],
  },
  {
    id: 'apple-academy',
    role: 'iOS Developer',
    organization: 'Apple Developer Academy @ BINUS',
    period: 'Feb 2022 - Feb 2023',
    location: 'Tangerang / Jakarta',
    summary: 'Product ideation, UI/UX prototyping, and native App Store release.',
    achievements: [
      'Ideated with Lotus Blossom Method and prototyped in Sketch & Figma.',
      'Shipped SEEDS: Sex Education For Children to the App Store.',
    ],
    stack: ['Swift', 'SwiftUI', 'UIKit', 'Figma'],
  },
  {
    id: 'binus-mentor',
    role: 'Scholarship Peer Mentor',
    organization: 'BINUS University SDC',
    period: 'Sep 2020 - Jan 2022',
    location: 'Jakarta',
    summary: 'Peer mentorship for Computer Science and Information Systems students.',
    achievements: [
      'Mentored 6 students on Discord, raising average grades from 2.0 to 3.0+.',
    ],
    stack: ['Mentorship', 'Computer Science'],
  },
];

export const EDUCATION: EducationEntry = {
  degree: 'B.Sc. Computer Science',
  institution: 'BINUS University',
  period: '2019 - 2023',
  gpa: '3.65 / 4.00',
  highlight: 'Graduated early in 7 semesters',
  focus: 'Database Systems & Mobile Development',
  activities: [
    'Freshmen Leader & English Tutor (Binusian 2025)',
    'TFI Activist: Handover President (w/ BINUS TV), Mental Health VP (3 divisions)',
    'Orphanage teaching & Blood Donation MC volunteer',
  ],
};

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    title: 'Apple Developer Academy Indonesia',
    issuer: 'BINUS University',
    period: '2022 - 2023',
  },
  {
    title: 'RxSwift Certification',
    issuer: 'Udemy',
    period: 'Verified',
    url: 'https://www.udemy.com/certificate/UC-c361271f-c697-48f5-a127-8b0b4202f3a3/',
  },
];

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    id: 'ui-rejuvenation',
    title: 'SwiftUI & UIKit Craft',
    oneLiner: 'Modernizing mature UIKit screens into reusable SwiftUI components and smooth Lottie motion.',
    tools: ['Swift', 'SwiftUI', 'UIKit', 'Lottie'],
  },
  {
    id: 'reactive-architecture',
    title: 'Reactive & Testable State',
    oneLiner: 'Leak-free RxSwift and Combine architectures backed by unit tests to hold 99.99% crash-free.',
    tools: ['RxSwift', 'Combine', 'MVVM', 'MVC', 'Unit Tests'],
  },
  {
    id: 'sdk-integration',
    title: 'SDK Adapters & Hybrid Host',
    oneLiner: 'Wrapping vendor and analytics SDK migrations (MoEngage, Firebase) in clean adapters and preparing Flutter hosts.',
    tools: ['Adapter Pattern', '3rd Party SDK Integration', 'Firebase', 'MoEngage', 'Flutter Host'],
  },
  {
    id: 'delivery-collaboration',
    title: 'Product & Team Delivery',
    oneLiner: 'Translating business backlogs into clear technical specs, UAT builds, and on-time releases.',
    tools: ['Git', 'SCRUM', 'Crashlytics', 'Remote Config', 'Indonesian & English'],
  },
];

export const AI_FORGE_INTRO = {
  eyebrow: 'Chapter VI · The Forge',
  title: 'AI Lab',
  headline: 'iOS is my craft. AI is my force multiplier.',
  lede:
    'I publish open-source AI agent skills on GitHub and direct AI to ship production web apps, Roblox game systems, and automated video pipelines outside my daily Swift stack.',
  pillars: [
    { value: '30 Stars', label: 'Top public AI skill on GitHub' },
    { value: '100% AI', label: 'Portfolio code directed from spec to deploy' },
    { value: '5 Stacks', label: 'React, Next.js, Luau, Remotion, Blender' },
  ],
};

export const OPEN_SOURCE_AI_SKILLS: OpenSourceSkill[] = [
  {
    id: 'make-disney-animation',
    name: 'make-disney-animation',
    tagline: 'Cinematic Procedural 3D/2D Animation Skill',
    summary:
      'AI coding agent skill that turns stiff procedural animations into cinematic motion using Disney\'s 12 Principles, Blender EEVEE/Cycles PBR look-dev, volumetric lighting, and 7-stem stereo sound design.',
    highlights: [
      'Dense instanced CC0 PBR environments with volumetric scatter haze, compositor bloom, and AgX filmic grading.',
      'Volume-preserving squash & stretch, anticipation crouches, breathless vacuum pauses, and muzzle-locked VFX.',
      'Layered real SFX + 7-stem 48kHz stereo sound design with still-first visual QC for Blender and Remotion.',
    ],
    installCommand: 'npx skills add MarcelinoBudiman/make-disney-animation',
    repoUrl: 'https://github.com/MarcelinoBudiman/make-disney-animation',
    liveUrl: 'https://marcelinobudiman.github.io/make-disney-animation/',
    license: 'MIT',
    stars: 30,
    forks: 3,
    featured: true,
    tags: ['Blender', 'Remotion', 'Three.js', 'GLSL VFX', 'Sound Design', 'Agent Skill'],
  },
  {
    id: 'ai-agent-team',
    name: 'ai-agent-team',
    tagline: '5-Agent Parallel Engineering Workflow',
    summary:
      'Turns one prompt into a coordinated five-role engineering team (Researcher, Architect, Coder, Reviewer, QA Tester) with explicit handoff contracts inside Claude Code, Cursor, Antigravity, Windsurf, or Codex.',
    highlights: [
      'Separates research, architecture, coding, code review, and QA testing to cut context drift and bugs.',
      'Works across CLI coding agents and web chat tools with 1-click copy prompts and zero extra subscriptions.',
    ],
    installCommand: 'npx skills add MarcelinoBudiman/ai-agent-team',
    repoUrl: 'https://github.com/MarcelinoBudiman/ai-agent-team',
    liveUrl: 'https://marcelinobudiman.github.io/ai-agent-team/',
    license: 'MIT',
    tags: ['Multi-Agent', 'Claude Code', 'Cursor', 'Antigravity', 'Prompt Engineering'],
  },
];

export const AI_FORGE_PROJECTS: ForgeProject[] = [
  {
    id: 'portfolio-web',
    index: '01',
    name: 'This Portfolio (Living Grimoire)',
    category: 'Meta Build · Personal Site',
    statusLabel: 'Built 100% via AI Direction',
    featured: true,
    summary:
      'Every component, animation, theme token, and interaction on this site was directed by me through AI agents, turning an editorial concept into a production React web app outside my daily Swift stack.',
    processNotes: [
      'Authored a strict design spec, typography rules (Fraunces + Plus Jakarta Sans), and dual WCAG AA themes (Midnight Study & Daylight Parchment).',
      'Iterated on Oculus viewport clamping, <2s text-dodge roaming, and 4-beat spell choreography through structured git feature branches.',
      'Reverse-engineered top editorial layouts to refine the architectural rails, orbital hero, marquee, and 24fps flicker-canvas footer.',
    ],
    stack: ['React 19', 'TypeScript', 'Vite 6', 'Framer Motion', 'HTML5 Canvas', 'SVG', 'GitHub Pages'],
    links: [
      {
        label: 'View Source on GitHub',
        href: 'https://github.com/MarcelinoBudiman/portfolio-web',
        primary: true,
      },
    ],
  },
  {
    id: 'bukanfiksi',
    index: '02',
    name: 'BukanFiksi (@bukanfiksi.id)',
    category: 'AI Video Studio · Short-Form Anthology',
    statusLabel: 'Live on Instagram Reels',
    summary:
      'Indonesian emotional storytelling anthology turning real-world stories into 30-60s vertical reels with Gemini TTS voiceovers, ambient soundscapes, and frame-synced Remotion motion.',
    processNotes: [
      'Audio-first pipeline: Gemini 3.8 TTS narration + real Indonesian ambient soundscapes synced to timings.json.',
      'Frame-accurate 9:16 (1080x1920) vertical rendering in Remotion with cross-platform safe zones for Reels, TikTok, and Shorts.',
    ],
    stack: ['Remotion', 'Gemini TTS', 'Python', 'FFmpeg', 'Instagram Reels', 'YouTube Shorts'],
    video: {
      src: './forge/bukanfiksi/reel-sample.mp4',
      poster: './forge/bukanfiksi/cover.jpg',
      aspect: 'vertical',
      caption: 'Episode 009 · Parkir Depan Pagar (Most Engaged 9:16 Reel)',
    },
    links: [
      {
        label: 'Follow @bukanfiksi.id',
        href: 'https://www.instagram.com/bukanfiksi.id/',
        primary: true,
      },
      {
        label: 'Watch Reel on Instagram',
        href: 'https://www.instagram.com/reel/DhV0RzSBYSj/',
      },
      {
        label: 'Watch on YouTube Shorts',
        href: 'https://youtube.com/shorts/yoEvZWF9FMw',
      },
    ],
  },
  {
    id: 'stackbench',
    index: '03',
    name: 'RevisiDulu (formerly StackBench ID)',
    category: 'AI Workflow Lab · YouTube Shorts, Reels & Digital Vault',
    statusLabel: 'Live on YouTube & Lynk.id',
    summary:
      'Field-tested AI productivity and automation channel (rebranded from StackBench ID) sharing free tool swaps, prompt breakdowns, n8n blueprints, and ready-to-run configs.',
    processNotes: [
      'Built an automated AI production pipeline covering research, Gemini TTS narration, word-synced captions, and Remotion rendering.',
      'RevisiDulu episodes publish daily on YouTube Shorts, Instagram Reels, and Facebook Reels; original StackBench n8n packs remain on Lynk.id.',
    ],
    stack: ['Remotion', 'Gemini TTS', 'n8n', 'Docker', 'Multi-Agent Workers', 'Lynk.id'],
    video: {
      src: './forge/stackbench/demo.mp4',
      poster: './forge/stackbench/poster.jpg',
      aspect: 'vertical',
      caption: 'RevisiDulu Ep 12 · 5 Free Work App Swaps (9:16 Short)',
    },
    links: [
      {
        label: 'Watch Latest Short',
        href: 'https://youtube.com/shorts/yWNsnhk4v7c',
        primary: true,
      },
      {
        label: 'Open Lynk.id Vault',
        href: 'https://lynk.id/stackbench',
      },
    ],
  },
  {
    id: 'spirit-forge-rng',
    index: '04',
    name: 'Spirit Forge RNG',
    category: 'Roblox Game Prototype · FantasyTaleStudio',
    statusLabel: 'Interactive Asset & Pipeline Showcase',
    summary:
      'Cultivation-themed Roblox RNG game architecture engineered in Luau via Rojo and Rokit, paired with a complete custom-forged blade art and UI icon pipeline.',
    processNotes: [
      'Structured server/client DataModel architecture in typed Luau managed with Rojo 7.7 and Rokit.',
      'Designed tiered blade rarities (Mortal through Primordial), transparent HUD icons, and 3D forge island concepts via AI art direction.',
    ],
    stack: ['Roblox Luau', 'Rojo 7.7', 'Rokit', 'Game Economy', 'AI Asset Pipeline'],
    slides: [
      {
        src: './forge/roblox/spirit_forge_3d_concept.png',
        title: 'Spirit Forge 3D Island Concept',
        caption: 'World moodboard and central forge arena concept for FantasyTaleStudio.',
      },
      {
        src: './forge/roblox/primordial_blade.png',
        title: 'Primordial Blade (Mythic Tier)',
        caption: 'Top-rarity forged sword art generated and refined for in-game RNG pulls.',
      },
      {
        src: './forge/roblox/celestial_blade.png',
        title: 'Celestial Blade',
        caption: 'High-tier astral blade design with luminous edge detailing.',
      },
      {
        src: './forge/roblox/immortal_blade.png',
        title: 'Immortal Blade',
        caption: 'Endgame cultivation sword crafted for late-progression milestones.',
      },
      {
        src: './forge/roblox/heaven_blade.png',
        title: 'Heaven Blade',
        caption: 'Rare tier sword balancing silhouette readability at small icon sizes.',
      },
      {
        src: './forge/roblox/mystic_blade.png',
        title: 'Mystic Blade',
        caption: 'Mid-tier forged weapon bridging early drops and endgame rarities.',
      },
      {
        src: './forge/roblox/fantasytalestudio-group-icon.png',
        title: 'FantasyTaleStudio Emblem',
        caption: 'Studio group icon and visual identity backing the Rojo project.',
      },
    ],
    availabilityNote: 'Playable Rojo build in active studio development.',
  },
  {
    id: 'resicrop',
    index: '05',
    name: 'ResiCrop',
    category: 'Web Micro-Utility · Free-Tool SaaS',
    statusLabel: 'Next.js 16 Micro-Tool',
    summary:
      'Zero-login browser utility that crops marketplace shipping labels into thermal-printer-ready PDFs directly client-side, built to solve a daily Indonesian seller pain point.',
    processNotes: [
      'Engineered client-side PDF parsing and cropping with pdf-lib and pdfjs-dist so seller data stays fast and private.',
      'Verified core label-cropping logic with Vitest and React Testing Library on Next.js 16 + Tailwind 4.',
    ],
    stack: ['Next.js 16', 'React 19', 'Tailwind 4', 'pdf-lib', 'pdfjs-dist', 'Vitest'],
    availabilityNote: 'Client-side web utility built under the Free-Tool Micro-Utility initiative.',
  },
];
