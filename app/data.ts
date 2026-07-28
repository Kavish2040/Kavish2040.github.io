export type ProjectCategory = 'AI' | 'Open source' | 'Product' | 'Other'

type Project = {
  name: string
  description: string
  link: string
  tags: string[]
  category: ProjectCategory
  id: string
}

type NavItem = {
  label: string
  href: string
}

type WorkExperience = {
  company: string
  title: string
  period: string
  description: string
  link: string
  id: string
}

type Education = {
  school: string
  degree: string
  period: string
  id: string
}

type Award = {
  title: string
  description: string
  link?: string
  uid: string
}

type Program = {
  name: string
  role: string
  description: string
  uid: string
}

type SocialLink = {
  label: string
  link: string
}

export const NAME = 'Kavish Soningra'
export const ROLE = 'Co-Founder & CTO, AltOps'
export const LOCATION = 'Miami, Florida'
export const TIMEZONE = 'America/New_York'
export const STATUS = 'Building AltOps'

export const TAGLINES = [
  'Co-Founder & CTO at AltOps',
  'Agents that finish the work',
  'AI for the back office',
  'Shipping since high school',
]

export const NAV: NavItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'Projects', href: '#projects' },
  { label: 'Awards', href: '#awards' },
  { label: 'Contact', href: '#contact' },
]

export const INTRO = [
  'Technical founder and engineer building AI systems that do real work.',
  'Currently CTO at AltOps, based in Miami for the Telora Fellowship. Previously co-founded Pathi Health, shipped computer-use agents at CBRE, and built the multi-agent clinical simulator TCU medical students train on. Graduated from TCU with a BS in Computer Science and Mathematics.',
]

export const PROJECTS: Project[] = [
  {
    name: 'DiseaseQuest',
    description:
      'Multi-agent clinical simulator TCU medical students use to interview virtual patients, order tests, reach a diagnosis, and get immediate feedback on their reasoning. Faculty said it beat the $30K/year software they were already paying for.',
    link: 'https://www.diseasequest.com/',
    tags: ['Multi-agent', 'Medical education'],
    category: 'AI',
    id: 'project-diseasequest',
  },
  {
    name: 'Meridian',
    description:
      'Consent-based desktop app that captures screen activity and system audio during research sessions, then turns it into privacy-redacted viewer journeys using OCR, accessibility data, and local transcription. Used by Optimal Strategix Group in a study for Paramount Pictures.',
    link: 'https://meridiananalytics.app',
    tags: ['OCR', 'Local transcription', 'Privacy-first'],
    category: 'AI',
    id: 'project-meridian',
  },
  {
    name: 'FasterFlow',
    description:
      'AI overlay for students and professionals that transcribes calls and lectures, generates study material, and answers questions in place — no context switching.',
    link: 'https://www.fasterflow.co/',
    tags: ['2,700 users'],
    category: 'AI',
    id: 'project-fasterflow',
  },
  {
    name: 'Company Brain',
    description:
      'Ingests Google Drive, Slack, and email into a markdown knowledge graph and answers executive questions with citations to specific source nodes. Markdown is the database; permissions mirror the source systems and are enforced at three layers, so a CEO and a contractor get different answers to the same question.',
    link: 'https://github.com/Kavish2040/Company_Brain',
    tags: ['Knowledge graph', 'Permission-aware'],
    category: 'Open source',
    id: 'project-company-brain',
  },
  {
    name: 'StateCall',
    description:
      'Open-source Python library giving AI applications persistent memory and semantic search over past conversations.',
    link: 'https://pypi.org/project/statecall/',
    tags: ['Open source', '2,468+ downloads'],
    category: 'Open source',
    id: 'project-statecall',
  },
  {
    name: 'EvalX',
    description:
      'Open-source framework for evaluating LLM applications — traditional metrics, LLM-as-judge scoring, statistical validation, and multimodal evaluation. Generates eval plans from natural language and audits the reliability, validity, and bias of the metrics themselves.',
    link: 'https://pypi.org/project/evalx/',
    tags: ['Open source', '1,400+ downloads'],
    category: 'Open source',
    id: 'project-evalx',
  },
  {
    name: 'FrogCrew',
    description:
      'Crew-scheduling system officially adopted across TCU Athletics. Crew members submit availability; admins assign shifts, manage positions, push updates, and generate reports.',
    link: 'https://frogcrew.tcu.edu/',
    tags: ['Adopted by TCU Athletics'],
    category: 'Product',
    id: 'project-frogcrew',
  },
  {
    name: 'SmartPiReader',
    description:
      'Portable device that reads printed text aloud for blind and visually impaired users — Tesseract OCR on a Raspberry Pi with a camera module. Installed at the Victoria Memorial School for the Blind in Mumbai and featured on national news.',
    link: 'https://ibb.co/RHtjLrQ',
    tags: ['Hardware', '2022'],
    category: 'Other',
    id: 'project-smartpireader',
  },
  {
    name: 'Bella Corsa Destinations',
    description:
      'End-to-end website and booking platform for my dad’s travel agency — one-way, round-trip, and multi-city flight search plus hotels and packages. 500+ people have booked through it.',
    link: 'https://bellacorsadestinations.com/',
    tags: ['500+ bookings'],
    category: 'Product',
    id: 'project-bella-corsa',
  },
  {
    name: 'Ace The Poems',
    description:
      'Co-wrote and self-published a study guide to the ICSE Class IX and X English poetry syllabus, sold on Amazon India.',
    link: 'https://www.amazon.in/POEMS-CLASS-ENGLISH-POEMS-GUIDE/dp/B08X1929DM',
    tags: ['Book', '2021'],
    category: 'Other',
    id: 'project-ace-the-poems',
  },
]

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    company: 'AltOps',
    title: 'Co-Founder & CTO',
    period: 'Present',
    description:
      'Building AltOps — the AI employee for repetitive back-office work. If a human can do it, AltOps can too: it watches you do a task once, then repeats it forever. Backed by Mucker Capital and Telora.',
    link: 'https://www.altops.co/',
    id: 'work-altops',
  },
  {
    company: 'CBRE',
    title: 'Software Engineering Intern',
    period: 'Jun 2025 — Aug 2025',
    description:
      'Shipped production automation and computer-use agents replacing repetitive lending operations across Salesforce, internal systems, and document platforms. Cut lender comparison from 2+ hours to under 30 seconds, reduced manual documentation by 90%, hit 99% validated extraction accuracy, and supported compliance workflows across 3,000+ loans annually.',
    link: 'https://www.cbre.com/',
    id: 'work-cbre',
  },
  {
    company: 'Texas Christian University',
    title: 'Research Assistant',
    period: 'Jan 2025 — May 2025',
    description:
      'Researched whether LLMs can detect cyberattacks without ever training on attack data. Fine-tuned an 8B Llama 3 on normal network traffic alone and showed it identified unseen malicious traffic more accurately than classical anomaly detection.',
    link: 'https://www.tcu.edu/',
    id: 'work-tcu-research',
  },
  {
    company: 'Texas Christian University',
    title: 'Grader',
    period: 'Jan 2025 — May 2025',
    description:
      'Graded assignments and exams for Database Systems and Introduction to Computer Networks.',
    link: 'https://www.tcu.edu/',
    id: 'work-tcu-grader',
  },
  {
    company: 'Pathi Health',
    title: 'Co-Founder & CTO',
    period: 'Jul 2024 — May 2025',
    description:
      'Led an AI platform helping research centers identify, match, and screen patients for oncology clinical trials — EHR import, eligibility evaluation, trial ranking, and an AI voice agent for initial screening. 1,000+ patients across 4+ research centers, 100+ matched to trials, $230K pre-seed raised, selected for Health Wildcatters and the American Cancer Society BrightEdge program.',
    link: 'https://pathihealth.co',
    id: 'work-pathi',
  },
  {
    company: 'Artflly',
    title: 'Software Engineer — First Hire',
    period: 'Jan 2024 — Apr 2024',
    description:
      'Built core pieces of a B2B2C marketplace connecting galleries and artists with fine-art buyers, including an AR experience that measured a buyer’s wall and rendered artwork at true scale in their space before purchase. Also built marketplace workflows, gallery analytics, and natural-language search over live inventory.',
    link: 'https://www.linkedin.com/in/kavishsoningra/',
    id: 'work-artflly',
  },
  {
    company: 'Quipler',
    title: 'Co-Founder',
    period: 'Aug 2022 — Jul 2023',
    description:
      'Co-built the Flutter app and Firebase/Node.js backend — auth, course communities, posts, comments, real-time interactions. Led product testing and campus growth to 3,000+ students and $10.3K in grant funding.',
    link: 'https://www.linkedin.com/in/kavishsoningra/',
    id: 'work-quipler',
  },
  {
    company: 'NTT',
    title: 'Software Engineer Intern',
    period: 'Jun 2021 — Sep 2021',
    description:
      'Joined as the youngest intern the team had hired, during my junior year of high school. Built and tested backend APIs for internal tools — endpoints, data source integration, request validation, and developer documentation.',
    link: 'https://www.global.ntt/',
    id: 'work-ntt',
  },
  {
    company: 'FamPay (YC S19)',
    title: 'Brand Ambassador',
    period: 'Aug 2020 — Mar 2022',
    description:
      'Represented the brand as a “TeenFluencer,” running Instagram marketing campaigns to build awareness.',
    link: 'https://fampay.in/',
    id: 'work-fampay',
  },
]

export const EDUCATION: Education[] = [
  {
    school: 'Texas Christian University',
    degree: 'BS, Computer Science & Mathematics',
    period: 'Aug 2022 — May 2026',
    id: 'edu-tcu',
  },
  {
    school: 'University of Sydney',
    degree: 'Study abroad, Computer Science',
    period: 'Jan 2024 — Jul 2024',
    id: 'edu-sydney',
  },
  {
    school: 'The Cathedral and John Connon School',
    degree: 'High school diploma, Science',
    period: 'May 2020 — May 2022',
    id: 'edu-cathedral',
  },
]

export const AWARDS: Award[] = [
  {
    title: 'Infection 2027 — Oral Presentation',
    description:
      '“DiseaseQuest: Multi-Agent AI and Reasoning Analytics for Infectious Disease Management in Medical Education,” accepted for oral presentation at the 11th World Congress on Infectious Diseases in Rome.',
    link: 'https://www.diseasequest.com/',
    uid: 'award-infection',
  },
  {
    title: 'Next Genius Scholarship',
    description:
      'Full-tuition scholarship to Texas Christian University, selected on academic achievement, leadership, and competitive testing.',
    uid: 'award-next-genius',
  },
  {
    title: 'Vidyarthi Vigyan Manthan — State Rank 2',
    description:
      'One of India’s largest national science talent-search examinations.',
    uid: 'award-vvm',
  },
  {
    title: 'Future Edge Olympiad — International Rank 5',
    description:
      'Student competition covering AI, data science, AR/VR, and cybersecurity.',
    uid: 'award-future-edge',
  },
  {
    title: 'Murf AI Hackathon — 1st Place',
    description: 'First place overall.',
    uid: 'award-murf',
  },
  {
    title: 'FEELL 150 Changemaker',
    description:
      'Selected in the Tech and Innovation category as one of 150 changemakers across India by FEELL’s Global Council for Impact Leadership.',
    uid: 'award-feell',
  },
  {
    title: 'Anti-Corruption Academy of India Governance Award',
    description: 'Recognized as one of the Top 3 debaters in India.',
    uid: 'award-acai',
  },
  {
    title: 'Hypatia Mathematics Contest — Certificate of Distinction',
    description: 'University of Waterloo CEMC.',
    uid: 'award-hypatia',
  },
  {
    title: 'SilverZone Informatics Olympiad — School Rank 1',
    description: 'First in school for multiple consecutive years.',
    uid: 'award-silverzone',
  },
]

export const PROGRAMS: Program[] = [
  {
    name: 'Telora Fellowship',
    role: 'Fellow, current',
    description:
      'Selective startup fellowship founded by YC alum Eliam Medina, which invested $55,000 in AltOps. Currently based in Miami for the program.',
    uid: 'program-telora',
  },
  {
    name: 'TCU Venture Builder',
    role: 'President',
    description:
      'Ran an organization helping 30 small businesses across Dallas–Fort Worth grow and scale each semester, funded by Coca-Cola.',
    uid: 'program-venture-builder',
  },
  {
    name: 'TCU CREATE Accelerator',
    role: 'Participant',
    description:
      'Built Quipler and won $10,300 in non-dilutive grant funding. Pitched investors and represented TCU at startup events including TechCrunch Disrupt.',
    uid: 'program-create',
  },
  {
    name: 'Robotics & Artificial Intelligence Club, TCU',
    role: 'Vice President',
    description:
      'Led workshops and projects for students building in robotics and AI.',
    uid: 'program-raic',
  },
  {
    name: 'Headstarter',
    role: 'Engineering Fellow',
    description:
      'Built and shipped projects weekly in a selective fellowship for early-career engineers.',
    uid: 'program-headstarter',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: 'GitHub',
    link: 'https://github.com/Kavish2040',
  },
  {
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/kavishsoningra/',
  },
]

export const EMAIL = 'kavishsoningra009@gmail.com'
