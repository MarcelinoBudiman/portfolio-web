import type {
  ChapterMeta,
  CertificationEntry,
  CraftPillar,
  EducationEntry,
  ExperienceEntry,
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
    label: 'Sanctum',
    spellName: 'Lantern Starlight',
    tourNote:
      'Welcome! I am Oculus. Follow me across Marcelino\'s iOS work, starting with his flagship apps.',
  },
  {
    id: 'grimoire',
    roman: 'II',
    label: 'Grimoire',
    spellName: 'Arcane Portal',
    tourNote:
      'AXISNet is the centerpiece: 99.99% crash-free stability, Top 10 SKU sales via QRIS, and SwiftUI rejuvenation.',
  },
  {
    id: 'chronicle',
    roman: 'III',
    label: 'Chronicle',
    spellName: 'Parchment Unfurl',
    tourNote:
      'From XL Axiata and Healstation to Apple Developer Academy and mentoring six BINUS peers past a 3.0 GPA.',
  },
  {
    id: 'arcana',
    roman: 'IV',
    label: 'Arcana',
    spellName: 'Constellation',
    tourNote:
      'SwiftUI rejuvenation, reactive streams, DXP SDK adapters, and Flutter host readiness.',
  },
  {
    id: 'owlery',
    roman: 'V',
    label: 'Owlery',
    spellName: 'Wax-Seal Dispatch',
    tourNote:
      'We made it! Reach Marcelino on WhatsApp, email, phone, LinkedIn, or GitHub right here.',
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
      'Unified MoEngage and Firebase into a single DXP source via the DXP SDK + Adapter Pattern.',
      'Added Lottie animations for ALifeTime (Loyalty) and prepared the native host app for Flutter modules.',
      'Prepared pre-production UAT environments across release cycles.',
    ],
    stack: ['Swift', 'SwiftUI', 'UIKit', 'RxSwift', 'DXP Adapter', 'Lottie', 'Flutter Host'],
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
      'Leading SwiftUI rejuvenation, DXP Adapter Pattern migration, Lottie loyalty animations, and Flutter host prep.',
    ],
    stack: ['Swift', 'SwiftUI', 'UIKit', 'RxSwift', 'DXP SDK', 'Lottie'],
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
    oneLiner: 'Wrapping vendor migrations (MoEngage/Firebase to DXP) in clean adapters and preparing Flutter hosts.',
    tools: ['Adapter Pattern', 'DXP SDK', 'Firebase', 'MoEngage', 'Flutter Host'],
  },
  {
    id: 'delivery-collaboration',
    title: 'Product & Team Delivery',
    oneLiner: 'Translating business backlogs into clear technical specs, UAT builds, and on-time releases.',
    tools: ['Git', 'SCRUM', 'Crashlytics', 'Remote Config', 'Indonesian & English'],
  },
];
