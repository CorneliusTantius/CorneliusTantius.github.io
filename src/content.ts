export const heroContent = {
  name: 'Tantius Cornelius',
  title: 'Backend & Infrastructure Engineer',
  bio: 'Engineer at CekatAI building backend services, infrastructure, and production architecture across AI, travel, fintech, and education. I like turning messy product problems into reliable systems: clean APIs, practical automation, observable services, and the occasional tiny frontend when the UI needs a little love. Linux and open-source enthusiast.',
  skills: [
    { name: 'Programming', items: ['Python', 'TypeScript', 'JavaScript', 'Go', 'Java', 'C', 'C++', 'C#', 'PHP', 'Bash'] },
    { name: 'Frameworks', items: ['Node.js', 'Spring', '.NET', 'FastAPI', 'Flask', 'Django', 'Laravel', 'React', 'Vue', 'TensorFlow'] },
    { name: 'Data', items: ['PostgreSQL', 'MongoDB', 'Redis', 'DynamoDB', 'Elasticsearch'] },
    { name: 'Infrastructure', items: ['AWS', 'GCP', 'Azure', 'Terraform', 'Docker', 'Linux', 'Git'] },
  ],
  social: {
    email: 'corneliustantius.ct@gmail.com',
    linkedin: 'https://linkedin.com/in/corneliustantius',
    github: 'https://github.com/corneliustantius',
  },
}

export const workExperience = [
  { company: 'CekatAI', role: 'Senior Full Stack Engineer', period: '2026 - Present', description: [
    'Own stability engineering for the main chat product, improving reliability, scalability, and extensibility across core product services.',
    'Lead infrastructure migration and enhancement initiatives to strengthen deployment workflows, operations, and long-term maintainability.',
    'Migrate the core chat service to a redesigned architecture.',
    'Carry out the database migration of the core chat service.',
    'Enhance shared services platform capabilities so product teams can build, integrate, and scale services more safely and efficiently.',
  ] },
  { company: 'SingaPay', role: 'Senior Full Stack Engineer (SDE-3)', period: '2026 - 2026', description: [
    'Implemented major Virtual Account Core generation algorithm enhancement to reduce VA generation process time, latency and database load (2-3 minutes) to less than 1s generation time.',
    'Implemented pending transaction handling to reduce manual operational contact rate up to ~90%.',
    'Created end to end gift checkout web and integrate with payment link gateway.',
    'Set up branching strategy, repo rules, and CI/CD and release standardization.',
  ] },
  { company: 'Traveloka', role: 'Software Engineer (SDE-2)', period: '2024 - 2026', description: [
    'Built and maintain scalable backend services across Ground Transport (airport transfers, car rentals), Travel Activities (attractions, tours, experiences), and Cruise Booking domains all using Java Spring, Terraform & AWS.',
    'Drove technical excellence and cost efficiency by refactoring legacy systems and optimizing existing workflows, allowing less development complexity on 2 major product project and several subprojects (~30% on discoverability and ~20% on buyability).',
    'Designed and developed provider API integration module that allow seamless provider integration (reducing 95% development effort during integration).',
    'Improved information clarity that increase purchase conversion rate to ~10% and reduce customer contact rate ~40%.',
    'Actively maintain project vulnerability issues, manage product domain IAC using terraform.',
  ] },
  { company: 'Kamoro Maxima Integra', role: 'Junior Developer', period: '2023 - 2024', description: [
    'Developed backend system for PT Freeport Indonesia to assist mining operational audit, monitor, and safety protocol to reduce casualty and audit time for mining tools and machines.',
    'Increased operational tracking system capability up to 60%+ at the time allowing operational staff and managers to do less manual audit and increase workload efficiency on mining site.',
    'Ensured scalability, reliability and maintainability of one of most used internal program to allow site-worker to easily access transportation on mining site, allowing site-worker to able to book, schedule and manage their own transport plan.',
  ] },
  { company: 'IT Division - Bina Nusantara University', role: 'Software Engineer (SDE-2)', period: '2020 - 2023', description: [
    'Started off from Associate Member and wave through Junior Software Engineer then Software Engineer throughout college years, internship and after graduate.',
    'Developed backend systems and automation for Zoom API integration during covid, allowing attendance system to shift 100% by system during class, and later scale up the system to enable wifi-attendance checking in campus.',
    'Developed and maintained newbinusmaya project allowing student to access all class resources, class schedule, submitting assignment, scoring, and discussion forum seamlessly from web or mobile app.',
    'Developed internal project DevBees as a platform for internal documentation including API contract, Master & Transaction Database relational, and also general knowledge docs. Allowing internal documentation to have 0 cost',
  ] },
]

export const projects = [
  { name: 'Seraphim', kind: 'Personal AI agent', picture: '/seraphim.svg', website: 'https://corneliustantius.github.io/seraphim/', url: 'https://github.com/CorneliusTantius/seraphim', summary: 'An AI agent on your own computer. You chat with one agent, it hands the work to others, and after every task it remembers, scores itself and improves.', highlights: [
    'Runs several tasks side by side, each by an agent in a session of its own.',
    'Judges every finished task, then corrects its memory, skills and agents from the result.',
    'Works with Claude plans, API keys and other providers through the Claude Agent SDK and pi.',
    'Connects to Linear, Notion, Slack and more through MCP.',
    'Keeps tasks inside their workspace, closed off from the rest of the home folder.',
  ], tags: ['TypeScript', 'Node.js', 'Preact', 'SQLite', 'MCP'] },
  { name: 'dotfiles', kind: 'Linux desktop', url: 'https://github.com/CorneliusTantius/dotfiles', summary: 'My Wayland desktop on Arch and CachyOS, from a blank tty to a working session with one script.', highlights: [
    'Sets up mango, waybar, mako, fuzzel and foot, with the packages they need.',
    'The same script installs and updates, and is safe to run again.',
    'Backs up what it replaces, with a script to restore it.',
  ], tags: ['Shell', 'Arch Linux', 'Wayland'] },
  { name: 'dotfiles-server', kind: 'Headless server', url: 'https://github.com/CorneliusTantius/dotfiles-server', summary: 'Turns a blank CachyOS install into a headless server, from one menu.', highlights: [
    'Sets up Tailscale with SSH, GitHub login and development tools.',
    'Shows the state of the machine, and updates the system.',
    'Removes desktop leftovers, only the ones you pick.',
  ], tags: ['Shell', 'CachyOS', 'Tailscale'] },
]

export const awards = [
  { title: 'Top 7% from 964 Teams', year: '2021', description: 'Shopee Code League - Multi-Channel Contacts' },
  { title: 'Top 12% from 823 Teams', year: '2020', description: 'Shopee Code League - Product Detection 2020' },
  { title: 'Participant', year: '2017', description: 'Province Computer Olympiad - Programming Competition' },
]

export const languages = [
  { name: 'English', level: 'Native' }, { name: 'Indonesian', level: 'Native' },
  { name: 'Korean', level: 'Basic' }, { name: 'Mandarin', level: 'Basic' },
]

export const education = [{
  institution: 'Bina Nusantara University', degree: 'Bachelor of Computer Science', period: '2019-2023',
  description: 'Best Graduate with GPA 3.94/4.0',
}]
