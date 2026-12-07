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
  phone: '+62 895 1334 8921',
  linkedin: 'https://www.linkedin.com/in/marcelino-budiman/',
  headline: 'Building resilient iOS apps with native craft and curiosity.',
  intro:
    'I am a Jakarta-based iOS Developer with 4+ years of production experience across Swift, SwiftUI, UIKit, RxSwift, and Combine. Certified by Apple Developer Academy Indonesia, I work on consumer apps used by thousands of people, from stabilizing crash-free sessions to rejuvenating legacy UIKit screens into SwiftUI.',
  proofMetrics: [
    { value: '4+ yrs', label: 'Production iOS engineering' },
    { value: '99.99%', label: 'AXISNet crash-free sessions (up from 99.55%)' },
    { value: '90% DAU', label: 'Engagement after Playground revamp' },
    { value: '7 sem', label: 'B.Sc. Computer Science, BINUS (3.65 GPA)' },
  ],
};

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'sanctum',
    roman: 'I',
    label: 'Sanctum',
    spellName: 'Lantern Starlight Bloom',
    owlGreeting:
      'Hoo... welcome to the study. I am Oculus, part feathered scholar, part optical sensor. Let me light the way through Marcelino\'s iOS work.',
    tourNote:
      'Start here. Four years of native iOS work, distilled into real App Store launches and measurable stability gains.',
  },
  {
    id: 'grimoire',
    roman: 'II',
    label: 'Grimoire',
    spellName: 'Arcane-Circuit Portal',
    owlGreeting:
      'My optic lens calibrated on five shipped iOS projects. AXISNet sits at the center with live production metrics.',
    tourNote:
      'Inspect the flagship AXISNet work first: crash-free sessions raised from 99.55% to 99.99%, Top 10 SKU sales via Minta Bayarin QRIS, and a SwiftUI rejuvenation.',
  },
  {
    id: 'chronicle',
    roman: 'III',
    label: 'Chronicle',
    spellName: 'Parchment Unfurl',
    owlGreeting:
      'Every good builder keeps a logbook. Here are Marcelino\'s roles at XL Axiata, Healstation, Apple Developer Academy, and BINUS.',
    tourNote:
      'From mentoring six peers above a 3.0 GPA and finishing Computer Science in seven semesters to leading SwiftUI migration at XL Axiata.',
  },
  {
    id: 'arcana',
    roman: 'IV',
    label: 'Arcana',
    spellName: 'Constellation Circuit',
    owlGreeting:
      'Half magic, half architecture. This chapter maps how Marcelino structures SwiftUI, UIKit, reactive streams, and third-party SDK adapters.',
    tourNote:
      'Notice the Adapter Pattern for DXP migration and Flutter host preparation: pragmatic systems built to outlast single-vendor SDKs.',
  },
  {
    id: 'owlery',
    roman: 'V',
    label: 'Owlery',
    spellName: 'Wax-Seal Dispatch',
    owlGreeting:
      'Ready to send a note? My lantern is lit. Copy Marcelino\'s email directly or compose a message below.',
    tourNote:
      'Tour complete. You can reach Marcelino directly by email or LinkedIn, or keep exploring any chapter freely.',
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: 'axisnet',
    name: 'AXISNet Native iOS App',
    subtitle: 'Flagship telco app at PT XL Axiata TBK',
    role: 'iOS Developer',
    period: 'Sep 2024 - Present',
    status: 'live',
    statusLabel: 'Live on App Store',
    featured: true,
    summary:
      'Enhancing, rejuvenating, and maintaining the native AXISNet iOS application across the full software lifecycle, combining UIKit stability with modern SwiftUI adoption.',
    highlights: [
      'Raised crash-free sessions from 99.55% to 99.99% by fixing memory leaks, reducing force unwraps, and introducing unit tests.',
      'Engineered and launched Minta Bayarin QRIS, driving adoption of non-popular SKUs into AXIS\'s Top 10 sales ranking.',
      'Revamped the Playground feature, lifting user engagement to 90% DAU.',
      'Shipped five major features: Transfer Pulsa, Transfer Quota, BYOP, Playground, and Minta Bayarin QRIS, all delivered on schedule.',
      'Leading SwiftUI development for the AXISNet rejuvenation project and building reusable UI components.',
      'Supported third-party migration from MoEngage and Firebase to a single DXP source by implementing the DXP SDK behind an Adapter Pattern.',
      'Implemented Lottie animations for the ALifeTime (Loyalty) revamp and prepared the native AXISNet host app for Flutter component integration.',
    ],
    stack: [
      'Swift',
      'SwiftUI',
      'UIKit',
      'RxSwift',
      'Unit Testing',
      'DXP SDK (Adapter Pattern)',
      'Lottie',
      'Flutter Host Integration',
      'Firebase',
      'MoEngage',
    ],
    storeUrl: 'https://apps.apple.com/id/app/axisnet/id497146073',
    storeLabel: 'View AXISNet on App Store',
  },
  {
    id: 'bgle',
    name: 'Bgle (비글)',
    subtitle: 'Consumer mobile app shipped at PT Healstation Indonesia',
    role: 'Junior iOS Developer & SCRUM Lead',
    period: '2022 - 2024',
    status: 'live',
    statusLabel: 'App Store (Regional)',
    summary:
      'Built and shipped the Bgle iOS app with SwiftUI and Combine while supervising day-to-day development under SCRUM methodology.',
    highlights: [
      'Integrated multi-provider authentication including Naver, Kakao, and Apple Login.',
      'Managed sprint execution and delivery cadence using SCRUM.',
    ],
    stack: ['Swift', 'SwiftUI', 'Combine', 'Naver Login', 'Kakao Login', 'Apple Login'],
    storeUrl: 'https://apps.apple.com/id/app/%EB%B9%84%EA%B8%80/id1666187120',
    storeLabel: 'App Store listing (regional availability)',
    availabilityNote: 'Listed on the Korean/regional App Store storefront; availability varies by region.',
  },
  {
    id: 'seeds',
    name: 'SEEDS: Sex Education For Children',
    subtitle: 'Apple Developer Academy @ BINUS University',
    role: 'iOS Developer & Product Designer',
    period: '2022 - 2023',
    status: 'case-study',
    statusLabel: 'Academy Release (Archived)',
    summary:
      'Conceived, designed, and released an educational iOS app for children from initial ideation through App Store launch.',
    highlights: [
      'Ideated using the Lotus Blossom Method and validated with Lo-Fi and Hi-Fi prototypes in Sketch and Figma.',
      'Built with Swift, SwiftUI, UIKit, and native iOS frameworks before releasing to the App Store.',
    ],
    stack: ['Swift', 'SwiftUI', 'UIKit', 'Figma', 'Sketch'],
    availabilityNote: 'Original App Store build has since expired; preserved as an Academy case study.',
  },
  {
    id: 'caffeine-store',
    name: 'Caffeine Store App',
    subtitle: 'Internal enterprise app at PT Healstation Indonesia',
    role: 'Junior iOS Developer',
    period: '2022 - 2024',
    status: 'internal',
    statusLabel: 'Internal Distribution',
    summary:
      'Developed an internal store application structured with MVVM, reactive Combine bindings, and Firebase push notifications.',
    highlights: [
      'Architected clean state separation with SwiftUI, Combine, and MVVM.',
      'Wired Firebase Notification flows for operational updates.',
    ],
    stack: ['Swift', 'SwiftUI', 'Combine', 'MVVM', 'Firebase Notification'],
    availabilityNote: 'Built strictly for internal company use.',
  },
  {
    id: 'finetalk',
    name: 'Finetalk',
    subtitle: 'Persistence engineering at PT Healstation Indonesia',
    role: 'Junior iOS Developer',
    period: '2022 - 2023',
    status: 'case-study',
    statusLabel: 'Archived Build',
    summary:
      'Stepped into an existing iOS codebase to continue feature work and implement reliable local data persistence.',
    highlights: [
      'Implemented persistent local storage to preserve user state across sessions.',
      'Maintained codebase continuity within an active team handoff.',
    ],
    stack: ['Swift', 'iOS Persistence', 'UIKit'],
    availabilityNote: 'Test build has expired; documented from production handoff work.',
  },
];

export const EXPERIENCES: ExperienceEntry[] = [
  {
    id: 'xl-axiata',
    role: 'iOS Developer',
    organization: 'PT XL Axiata TBK',
    period: 'September 2024 - Present',
    location: 'Jakarta, Indonesia',
    summary:
      'Developing, rejuvenating, and maintaining the native AXISNet iOS application across architecture, reliability, and product launches.',
    achievements: [
      'Increased crash-free sessions from 99.55% to 99.99% by resolving memory leaks and removing unsafe force unwraps.',
      'Engineered five new features (Transfer Pulsa, Transfer Quota, BYOP, Playground, Minta Bayarin QRIS), delivering every milestone on time.',
      'Launched Minta Bayarin QRIS, pushing non-popular SKUs into AXIS\'s Top 10 sales ranking.',
      'Revamped the Playground feature to reach 90% DAU.',
      'Leading SwiftUI development for the AXISNet rejuvenation initiative and introducing unit tests to the codebase.',
      'Migrated third-party analytics/engagement from MoEngage and Firebase toward a single DXP source using an Adapter Pattern around the DXP SDK.',
      'Implemented Lottie animations for the ALifeTime (Loyalty) revamp and prepared the native host app for Flutter component integration.',
      'Prepared UAT environments for pre-production testing and built reusable UI components.',
    ],
    stack: ['Swift', 'SwiftUI', 'UIKit', 'RxSwift', 'Unit Testing', 'DXP SDK', 'Lottie', 'Flutter Host'],
  },
  {
    id: 'healstation',
    role: 'Junior iOS Developer',
    organization: 'PT Healstation Indonesia',
    period: 'September 2022 - September 2024',
    location: 'Jakarta, Indonesia',
    summary:
      'Delivered consumer and internal iOS applications with SwiftUI and Combine while guiding sprint execution with SCRUM.',
    achievements: [
      'Developed and shipped Bgle App to the App Store with Naver, Kakao, and Apple Login integrations.',
      'Supervised and managed Bgle App development using SCRUM methodology.',
      'Built the internal Caffeine Store App using SwiftUI, Combine, Firebase Notification, and MVVM.',
      'Continued the Finetalk project and implemented local data persistence.',
    ],
    stack: ['Swift', 'SwiftUI', 'Combine', 'MVVM', 'Firebase', 'SCRUM'],
  },
  {
    id: 'apple-academy',
    role: 'iOS Developer',
    organization: 'Apple Developer Academy @ BINUS University',
    period: 'February 2022 - February 2023',
    location: 'Tangerang / Jakarta, Indonesia',
    summary:
      'Intensive Apple-certified program covering product ideation, human interface design, and native iOS engineering.',
    achievements: [
      'Brainstormed app concepts using the Lotus Blossom Method.',
      'Designed Lo-Fi and Hi-Fi prototypes with storyboards, Sketch, and Figma.',
      'Built and released SEEDS: Sex Education For Children to the App Store using Swift, SwiftUI, and UIKit.',
    ],
    stack: ['Swift', 'SwiftUI', 'UIKit', 'Figma', 'Sketch'],
  },
  {
    id: 'binus-mentor',
    role: 'Scholarship Peer Mentor',
    organization: 'BINUS University SDC',
    period: 'September 2020 - January 2022',
    location: 'Jakarta, Indonesia',
    summary:
      'Mentored Computer Science and Information Systems students through structured peer study sessions on Discord.',
    achievements: [
      'Coached a cohort of 6 students across core CS and IS coursework.',
      'Helped raise peer average grades from 2.0 to above 3.0.',
    ],
    stack: ['Mentorship', 'Computer Science', 'Communication'],
  },
];

export const EDUCATION: EducationEntry = {
  degree: 'Bachelor of Computer Science',
  institution: 'BINUS University',
  period: 'September 2019 - June 2023',
  gpa: '3.65 / 4.00',
  highlight: 'Graduated early in 7 semesters',
  focus: 'Majoring in Database Systems, streaming in Mobile Development',
  activities: [
    'Freshmen Leader of Binusian 2025',
    'English Tutor of Binusian 2025',
    'Student Mentor (BINUS University SDC)',
    'Activist, Teach For Indonesia (TFI) Student Community: President of Handover (Sertijab) onsite event with BINUS TV; Vice President of Mental Health: You Matter! managing PR, Design, and HC divisions; orphanage teaching & blood donation MC volunteer',
  ],
};

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    title: 'Apple Developer Academy Indonesia Graduate',
    issuer: 'Apple Developer Academy @ BINUS University',
    period: '2022 - 2023',
  },
  {
    title: 'RxSwift Certification',
    issuer: 'Udemy',
    period: 'Verified Credential',
    url: 'https://www.udemy.com/certificate/UC-c361271f-c697-48f5-a127-8b0b4202f3a3/',
  },
];

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    id: 'ui-rejuvenation',
    title: 'Native UI & SwiftUI Rejuvenation',
    focus: 'Bridging mature UIKit apps into modern SwiftUI without disrupting production velocity.',
    practice:
      'Leading SwiftUI adoption inside AXISNet, building reusable component libraries, and crafting expressive motion with Lottie for loyalty flows.',
    tools: ['Swift', 'SwiftUI', 'UIKit', 'Lottie', 'Auto Layout'],
  },
  {
    id: 'reactive-architecture',
    title: 'Reactive State & Clean Architecture',
    focus: 'Predictable data flow that keeps complex consumer screens testable and leak-free.',
    practice:
      'Working fluently in both RxSwift and Combine under MVVM/MVC, isolating side effects so unit tests run reliably and crash-free rates hold at 99.99%.',
    tools: ['RxSwift', 'Combine', 'MVVM', 'MVC', 'Unit Testing'],
  },
  {
    id: 'sdk-integration',
    title: 'SDK Adapters & Hybrid Host Prep',
    focus: 'Keeping third-party vendors and cross-platform modules decoupled from core app logic.',
    practice:
      'Wrapped DXP SDK migrations from MoEngage and Firebase behind an Adapter Pattern, and prepared the native AXISNet host app to embed Flutter components cleanly.',
    tools: ['Adapter Pattern', 'DXP SDK', 'Firebase', 'MoEngage', 'Flutter Host Integration'],
  },
  {
    id: 'delivery-collaboration',
    title: 'Product Translation & Delivery',
    focus: 'Turning business backlogs into clear technical specs and predictable releases.',
    practice:
      'Managing SCRUM sprints, setting up UAT pre-production environments, collaborating directly with business stakeholders on revenue campaigns, and communicating across Indonesian and English teams.',
    tools: ['Git', 'SCRUM', 'Firebase Crashlytics', 'Firebase Remote Config', 'UAT'],
  },
];
