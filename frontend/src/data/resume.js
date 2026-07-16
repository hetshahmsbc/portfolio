// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: 'Het Shah',
  title: 'AI-Enabled Full Stack Developer',
  tagline: '.NET Core · Frontend · Agentic Workflow Automation',
  location: 'Ahmedabad, Gujarat, India',
  email: 'shahhet5166@gmail.com',
  phone: '+91 97253 54529',
  resumeUrl: '/HetShah_Resume.pdf', // place your PDF in /public to enable the download button
  photo: '/profile.jpg', // place your photo at frontend/public/profile.jpg
  socials: {
    github: 'https://github.com/hetshah5166',
    linkedin: 'https://www.linkedin.com/in/het-shah', // update to your exact LinkedIn URL
  },
  summary:
    'Results-driven B.Tech Information Technology graduate (CGPA 9.20/10) with 20+ months of hands-on industry experience building .NET Core web applications and responsive frontends for real-world, client-facing products. I actively leverage AI tools — Claude Code, ChatGPT Pro, and the Anthropic API — to automate repetitive workflows like client email triage, ticket responses, and daily work logs, compressing hours of manual effort into minutes.',
  // Phrases that rotate in the hero headline
  roles: [
    'AI-augmented web apps.',
    '.NET Core platforms.',
    'agentic workflows.',
    'React frontends.',
  ],
}

// Skills you're actively levelling up. Tweak `level` (0–100) to your comfort.
export const learning = [
  { name: 'Python', level: 65, note: 'FastAPI, automation & scripting' },
  { name: 'React', level: 72, note: 'Hooks, component design & animation' },
]

export const stats = [
  { value: '20+', label: 'Months of industry experience' },
  { value: '9.20', label: 'CGPA / 10' },
  { value: '9+', label: 'Production modules shipped' },
  { value: '3+', label: 'UK client organisations served' },
]

export const experience = [
  {
    role: 'Software Developer Trainee · AI-Enabled Engineer',
    company: 'MSBC Group',
    location: 'Ahmedabad, Gujarat · On-site',
    period: 'July 2024 – Present',
    points: [
      'Contributed to BuildWatt, a live .NET Core + MS SQL Server 2022 construction management SaaS platform serving 3+ UK client organisations — implemented 9+ UI modules using JqxGrid, Bootstrap, and JavaScript, reducing client-reported UI issues by ~35%.',
      'Automated client email ticket triage and response drafting using Claude Code and ChatGPT Pro — reducing manual email handling time by ~60% and ensuring faster, consistent client communication.',
      'Built AI-assisted daily work log generation using the Anthropic API and prompt engineering — auto-summarising completed tasks, blockers, and next steps from code commits and ticket notes.',
      'Deployed agentic workflows (Claude and ChatGPT agents) to automate repetitive developer tasks including status report generation, meeting note summaries, and boilerplate code scaffolding.',
      'Collaborated on UI design with Figma, managed version control via Azure DevOps, and participated in bi-weekly client demo sessions, directly improving stakeholder satisfaction scores.',
      'Authored comprehensive user documentation for the BuildWatt platform, reducing support queries by 25%.',
    ],
  },
  {
    role: 'Frontend Developer Intern',
    company: 'MageComp LLP',
    location: 'Bhavnagar, Gujarat · On-site',
    period: 'May 2023 – June 2023',
    points: [
      'Developed the responsive frontend for a Learning Management System (LMS) using Bootstrap and JavaScript.',
      'Ensured cross-browser compatibility across Chrome, Firefox, and Safari; delivered 15+ UI components within the 6-week internship.',
    ],
  },
]

export const projects = [
  {
    name: 'BuildWatt — Construction Management Platform',
    period: 'Oct 2024 – Present',
    description:
      'Centralised web-based platform for project tracking and stakeholder collaboration in the UK construction industry. Integrated real-time data grids, handled database operations with Dapper, and managed deployments via Azure DevOps. Used Claude Code to accelerate module scaffolding and debug complex JqxGrid bindings — cutting feature delivery time by ~30% per sprint.',
    tech: ['.NET Core', 'C#', 'MS SQL Server 2022', 'JqxGrid', 'Dapper', 'Azure DevOps'],
    featured: true,
  },
  {
    name: 'AI Workflow Automation Suite',
    period: '2024 – Present',
    description:
      'A personal agentic productivity system that handles client email ticket replies, daily work-log drafting, and standup summaries using Claude and ChatGPT Pro agents with custom prompt templates. Integrated the Anthropic API into internal developer tooling to auto-generate code comments, changelogs, and test stubs — saving ~2 hours/day. Explored multi-agent orchestration with Antigravity to chain tasks: reading tickets → drafting replies → logging outcomes.',
    tech: ['Claude Code', 'Anthropic API', 'ChatGPT Pro', 'Antigravity', 'Python', 'REST APIs'],
    featured: true,
  },
  {
    name: 'QR Code Generator',
    period: 'Sept 2024',
    description:
      'Web application generating QR codes for any URL with an animated UI. Achieved 500+ generations in the first month after release.',
    tech: ['Bootstrap', 'JavaScript', 'jQuery'],
    link: 'https://github.com/hetshah5166',
  },
  {
    name: 'Twitter Sentiment Analysis Dashboard',
    period: 'Aug 2024',
    description:
      'Frontend for a sentiment classification tool (Positive / Neutral / Negative) consuming a Python ML backend via REST API. Improved page load time by 20% through targeted DOM and rendering optimisations.',
    tech: ['Bootstrap', 'JavaScript', 'jQuery', 'REST API'],
  },
  {
    name: 'Grocery Station — E-Commerce Platform',
    period: 'Dec 2023',
    description:
      'Full e-commerce website for grocery items with integrated payment gateway and a real-time delivery tracking module.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'PHP'],
  },
]

export const skills = [
  {
    category: 'Languages',
    items: ['C#', 'JavaScript (ES6+)', 'C/C++', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    category: 'Frameworks & Libraries',
    items: [
      '.NET Core',
      'ASP.NET MVC/MVVM',
      '.NET Core Web API',
      'React',
      'jQuery',
      'Bootstrap',
      'Material-UI',
      'Knockout.js',
      'Dapper',
      'Entity Framework',
      'LINQ',
    ],
  },
  {
    category: 'AI Tools & Agents',
    items: [
      'Claude Code',
      'Anthropic API',
      'ChatGPT Pro',
      'Antigravity',
      'Prompt Engineering',
      'Agentic Automation',
    ],
  },
  {
    category: 'Databases',
    items: ['MS SQL Server 2022', 'Stored Procedures'],
  },
  {
    category: 'Developer Tools',
    items: ['Git', 'Visual Studio', 'VS Code', 'Azure DevOps', 'Figma', 'Postman', 'TFS'],
  },
  {
    category: 'Concepts',
    items: [
      'RESTful API Design',
      'MVC Architecture',
      'OOP',
      'Agile / Scrum',
      'Responsive Web Design',
      'Unit Testing',
    ],
  },
]

export const education = {
  degree: 'B.Tech in Information Technology',
  institution: 'Charusat University, Anand, Gujarat',
  period: 'Oct 2021 – May 2025',
  grade: 'CGPA: 9.20 / 10',
  details:
    'Relevant coursework: Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks, OOP, Software Engineering. Academic Rank: Top 10 (Semesters 5–8).',
}

export const certifications = [
  'Ethical Hacking Essentials (EHE) — EC-Council',
  'Network Defence Essentials (NDE) — EC-Council',
  'Networking Basics — Cisco Networking Academy',
  'Introduction to Cybersecurity — Cisco Networking Academy',
  'Problem Solving (Basic) — HackerRank',
  'Introduction to React Framework — Udemy',
  'AI-Powered Developer Workflows — Self-directed',
]

export const achievements = [
  'Ranked in the Top 10 students academically across Semesters 5–8 at Charusat University (IT Department).',
  'Recognised as an "AI-Enabled Engineer" within the team for introducing Claude Code and ChatGPT Pro agentic workflows that automated client communication and daily reporting.',
  'Participated in Code Carnival 2024 at Atmiya University as Frontend Developer, Designer, and Presenter.',
  'Recognised on the Foundit platform for performance in the Skillyst Techtopia Coding Challenge.',
]
