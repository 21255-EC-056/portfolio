/* ══════════════════════════════════════════
   MAHAVEER KANCHI — PORTFOLIO DATA
   Edit this file to update content easily.
   ══════════════════════════════════════════ */

// ── Terminal text (typed on hero section) ──
const terminalLines = [
  { text: '<span class="c-green">~</span> <span class="c-muted">$</span> <span class="c-blue">whoami</span>' },
  { text: '<span class="c-yellow">Mahaveer Kanchi</span>' },
  { text: '' },
  { text: '<span class="c-green">~</span> <span class="c-muted">$</span> <span class="c-blue">cat</span> skills.json' },
  { text: '<span class="c-muted">{</span>' },
  { text: '&nbsp;&nbsp;<span class="c-pink">"frontend"</span>: <span class="c-yellow">"React · JS · CSS3"</span>,' },
  { text: '&nbsp;&nbsp;<span class="c-pink">"languages"</span>: <span class="c-yellow">"Python · C · SQL"</span>,' },
  { text: '&nbsp;&nbsp;<span class="c-pink">"crm"</span>: <span class="c-yellow">"Salesforce Agentblazer"</span>,' },
  { text: '&nbsp;&nbsp;<span class="c-pink">"leetcode"</span>: <span class="c-green">"200+ solved"</span>,' },
  { text: '&nbsp;&nbsp;<span class="c-pink">"cgpa"</span>: <span class="c-green">8.97</span>' },
  { text: '<span class="c-muted">}</span>' },
  { text: '' },
  { text: '<span class="c-green">~</span> <span class="c-muted">$</span> <span class="c-blue">status</span>' },
  { text: '<span class="c-green">✓ Open to internships &amp; full-time roles</span>' },
  { text: '' },
  { text: '<span class="c-green">~</span> <span class="c-muted">$</span> <span class="cursor"></span>' }
];

// ── Skills ──
const skillsData = [
  {
    icon: '🌐', cat: 'Web Development', tagClass: '',
    tags: ['HTML5','CSS3','JavaScript','React.js','Bootstrap']
  },
  {
    icon: '⚙️', cat: 'Backend &amp; Tools', tagClass: 'green',
    tags: ['Node.js','REST APIs','Git','GitHub','Postman','VS Code']
  },
  {
    icon: '🗄️', cat: 'Database', tagClass: 'yellow',
    tags: ['SQL','DDL/DML','Joins','Aggregations']
  },
  {
    icon: '☁️', cat: 'CRM &amp; Cloud', tagClass: '',
    tags: ['Salesforce','Agentforce','Data Cloud','AWS']
  },
  {
    icon: '🔒', cat: 'Networking &amp; Security', tagClass: 'red',
    tags: ['CCNA 1–3','TCP/IP','Routing','5G/IoT','Cybersecurity']
  },
  {
    icon: '🧩', cat: 'Programming &amp; DSA', tagClass: 'green',
    tags: ['Python','C','DSA','ML Foundations','Data Science']
  }
];

// ── Coding Profiles (LeetCode / HackerRank) ──
const codingProfiles = [
  {
    icon: '🟧',
    name: 'LeetCode',
    handle: '24A35A0414',
    url: 'https://leetcode.com/u/24A35A0414/',
    stat: '200+',
    statLabel: 'Problems Solved',
    detail: 'Active problem solver — strengthening Data Structures &amp; Algorithms (DSA) with consistent practice in Python and C.'
  },
  {
    icon: '🟩',
    name: 'HackerRank',
    handle: '24A35A0414',
    url: 'https://www.hackerrank.com/profile/24A35A0414',
    stat: '5★',
    statLabel: 'Skill Badges',
    detail: 'Practiced problem-solving across Python, C, SQL, and core programming domains with verified skill certifications.'
  }
];

// ── Projects ──
const projectsData = [
  {
    icon: '🎨',
    title: 'Portfolio Website',
    desc: 'A fully responsive personal portfolio built with HTML5, CSS3, JavaScript, Bootstrap 5, and React.js featuring smooth scroll navigation and component-based design.',
    stack: [{cls:'',t:'React.js'},{cls:'',t:'HTML5'},{cls:'',t:'CSS3'},{cls:'',t:'JavaScript'},{cls:'green',t:'Bootstrap'}],
    metric: '⚡ 95+ Lighthouse performance score',
    links: [
      { label: '↗ Live', url: 'https://mahaveerkanchi.netlify.app' },
      { label: 'GitHub', url: 'https://github.com/21255-EC-056' }
    ]
  },
  {
    icon: '🔧',
    title: 'Salesforce Agentforce Config',
    desc: 'Configured Salesforce Agentforce Sales Coach and resolved 3 critical Data Cloud permission issues using modular OOP logic, improving CRM efficiency across key process flows.',
    stack: [{cls:'yellow',t:'Salesforce'},{cls:'yellow',t:'Agentforce'},{cls:'yellow',t:'Data Cloud'},{cls:'green',t:'Python'},{cls:'',t:'OOP'}],
    metric: '✅ 3 critical permission issues resolved',
    links: [
      { label: 'GitHub', url: 'https://github.com/21255-EC-056' }
    ]
  }
];

// ── Experience ──
const experienceData = [
  {
    role: 'Smart Role Trainee',
    org: 'NextWave Academy',
    date: 'Mar 2024 – Present',
    bullets: [
      'Specialized in full-stack development and distributed system design through hands-on, industry-aligned training.',
      'Applied agile methodology to real-world projects involving CRM workflows, automation tools, and professional branding.'
    ]
  },
  {
    role: 'Front-End Development Intern',
    org: 'AICTE Cohort Program',
    date: 'Jun 2024 – Dec 2024',
    bullets: [
      'Designed and implemented 3+ responsive, mobile-first web interfaces using HTML5, CSS3, Bootstrap, and JavaScript.',
      'Integrated Salesforce CRM workflows and cloud-based solutions, streamlining 2 key automation pipelines.',
      'Earned AICTE cohort certification on successful completion of industry-aligned full-stack training.'
    ]
  },
  {
    role: 'Salesforce Project Contributor',
    org: 'Agentforce Development Initiative',
    date: 'Jan 2024 – Mar 2024',
    bullets: [
      'Optimized Agentforce Sales Coach and resolved Data Cloud permission issues, improving CRM efficiency.',
      'Used modular, object-oriented logic to streamline platform operations and reduce user friction.'
    ]
  }
];

// ── Certifications ──
const certsData = [
  { badge:'🔵', name:'CCNA Modules 1–3', issuer:'Cisco NetAcad', detail:'Networking · Routing · Switching · TCP/IP' },
  { badge:'🟠', name:'AWS Academy Graduate', issuer:'Amazon Web Services', detail:'Cloud Foundations · ML Foundations' },
  { badge:'⭐', name:'Agentblazer Champion', issuer:'Salesforce Trailhead', detail:'46 badges · 13,500 points · Top 5%' },
  { badge:'🛡️', name:'Cybersecurity Essentials', issuer:'Cisco NetAcad', detail:'Network Security · Secure Systems' },
  { badge:'🐍', name:'Python 1 &amp; 2', issuer:'Cisco NetAcad', detail:'AI · Data Science · Modern AI · Apply AI' },
  { badge:'🏛️', name:'AICTE Cohort Certification', issuer:'Govt. of India', detail:'Career Readiness · Tech Innovation' },
  { badge:'💻', name:'IT Specialist', issuer:'Certiport', detail:'HTML · CSS' },
  { badge:'🌱', name:'1M1B Green Internship', issuer:'1 Million for 1 Billion', detail:'Sustainability · Social Impact · Tech' }
];

// ── Education ──
const educationData = [
  {
    degree: 'B.Tech – Electronics &amp; Communication Engineering',
    inst: 'Pragati Engineering College, Surampalem',
    score: '8.97', scoreUnit: 'CGPA', year: '2024 – 2027'
  },
  {
    degree: 'Diploma – Electronics &amp; Communication Engineering',
    inst: 'Aditya Engineering College, Surampalem',
    score: '97.34', scoreUnit: '%', year: '2021 – 2024'
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    inst: 'Zilla Parishad High School, Kuyyeru',
    score: '83.33', scoreUnit: '%', year: '2020 – 2021'
  }
];
