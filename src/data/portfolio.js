export const personalInfo = {
  name: 'Subham Mallick',
  title: 'B.Tech CSE (AI/ML) | Intelligent Systems & Software Developer',
  location: 'Jalandhar, Punjab',
  university: 'Lovely Professional University',
  cgpa: '9.78',
  github: 'https://github.com/subham-cse',
  linkedin: 'https://linkedin.com/in/subham-mallick-7b7217380',
  email: 'rsatool125@gmail.com',
  phone: '+91 7973506318',
  portfolio: 'https://portfolio-site.com',
  cvLink: 'https://drive.google.com/file/d/1UwKe0oJOD-2z55qALBiTwg2col7lCZaI/view?usp=sharing',
}

export const skills = [
  {
    category: 'Programming Languages',
    items: [
      ['Python3', 95], ['HTML5', 92], ['SQL', 90],
      ['C', 88], ['C++', 86], ['JavaScript', 92], ['TypeScript', 87],
    ],
  },
  {
    category: 'Frameworks & Libraries',
    items: [
      ['Node.js', 88], ['NumPy', 94], ['Pandas', 93],
      ['Django', 86], ['Scikit-Learn', 91],
    ],
  },
  {
    category: 'Databases',
    items: [
      ['MySQL', 92], ['PostgreSQL', 89], ['MongoDB', 87],
    ],
  },
  {
    category: 'Cloud / DevOps',
    items: [
      ['AWS', 85], ['Netlify', 92], ['Replit', 90], ['Docker', 86],
    ],
  },
  {
    category: 'Developer Tools',
    items: [
      ['VS Code', 96], ['IntelliJ IDEA', 89], ['GitHub', 94],
      ['Git Bash', 91], ['Linux CLI', 88],
    ],
  },
  {
    category: 'Core Competencies',
    items: [
      ['RESTful APIs', 93], ['SDLC', 89],
      ['Technical Documentation', 92], ['Analytical Thinking', 95],
    ],
  },
]


export const projects = [
  {
    id: 1,
    title: 'AI-Resume Analyzer',
    subtitle: 'Automated Resume Analyzer & Recommendation',
    period: 'May 2026 – Jun 2026',
    tech: ['Python', 'NLP', 'PyResparser', 'PDFMiner', 'NLTK', 'Streamlit', 'Plotly', 'MySQL'],
    points: [
      'Architected an automated screening system using Streamlit and NLP to parse 100+ multi-format PDF resumes per batch with 90% parsing accuracy.',
      'Engineered an NLP extraction pipeline utilizing PyResparser and NLTK to classify 25+ domain competencies.',
      'Implemented a 0–100 weighted scoring algorithm assessing 11 structural resume sections, delivering dynamic Plotly reports in under 3 seconds.',
    ],
    github: 'https://github.com/subham-cse/AI-Resume-Analyzer',
    live: null,
    color: 'cyan',
  },
  {
    id: 2,
    title: 'AirWatch',
    subtitle: 'Air Pollution Awareness Dashboard',
    period: 'Mar 2026 – Apr 2026',
    tech: ['Python', 'Pandas', 'NumPy', 'Plotly', 'OpenWeather API', 'WAQI API'],
    points: [
      'Designed an interactive multi-city AQI monitoring dashboard visualizing real-time air quality metrics across 15+ major metropolitan areas.',
      'Built an automated data pipeline processing 50,000+ historical pollutant data points, achieving 85% predictive accuracy.',
      'Implemented responsive visual analytics and automated threshold triggers to classify 6 air quality contamination categories in real time.',
    ],
    github: 'https://github.com/subham-cse/Air-Pollution-Awareness-Dashboard',
    live: 'https://aqi-indicator.netlify.app/',
    color: 'violet',
  },
]

export const experience = [
  {
    id: 1,
    role: 'ML & Applied AI Intern',
    company: 'IBM SkillsBuild — AICTE & BharatCares',
    period: 'Jul 2026 – Sep 2026',
    badge: 'Verified Credential',
    certLink: 'https://skills.yourlearning.ibm.com/certificate/share/3d526cf3cdewogICJvYmplY3RUeXBlIiA6ICJBQ1RJVklUWSIsCiAgImxlYXJuZXJDTlVNIiA6ICI4NzA4NDk1UkVHIiwKICAib2JqZWN0SWQiIDogIlBMQU4tQ0Q3REVEMkIxMDhCIgp9e768fb8520-10',
    focus: 'Enterprise-level predictive modeling and production AI workflows',
    tech: ['Python', 'Scikit-Learn', 'Machine Learning', 'Data Preprocessing', 'IBM Cloud/SkillsBuild'],
    points: [
      'Implemented applied Machine Learning pipelines covering end-to-end data cleansing, exploratory feature engineering, and model validation across structured datasets.',
      'Leveraged IBM SkillsBuild cloud tools and Python libraries to train, evaluate, and benchmark supervised (regression/classification) and unsupervised clustering models.',
    ],
  },
  {
    id: 2,
    role: 'Artificial Intelligence Intern',
    company: 'Internship Studio',
    period: 'Apr 2026 – Jul 2026',
    badge: 'Certificate Verified',
    certLink: 'https://drive.google.com/file/d/1D9AzzdAKJ7kAr9HXmTf5k7QwJgmGCxJl/view?usp=sharing',
    focus: 'Neural architectures and automated computer vision systems',
    tech: ['Python', 'Scikit-Learn', 'OpenCV', 'Matplotlib', 'GenAI APIs', 'Neural Networks (MLP)'],
    points: [
      'Designed high-throughput preprocessing pipelines and trained Multi-Layer Perceptron (MLP) architectures on 10,000+ records, boosting prediction precision by 80% while trimming training latency by 25%.',
      'Developed an automated facial recognition pipeline utilizing OpenCV and Matplotlib, integrating GenAI APIs to validate candidate authentication across 500+ test samples.',
    ],
  },
  {
    id: 3,
    role: 'Data Analytics Participant',
    company: 'Tata Group Job Simulation — Forage',
    period: 'Dec 2025 – Jan 2026',
    badge: 'Virtual Simulation',
    certLink: 'https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_697256fc7ad650d3cc6b94c5_1769245844109_completion_certificate.pdf',
    focus: 'Exploratory data analysis, autonomous agent workflows, and risk modeling',
    tech: ['Python', 'Pandas', 'Scikit-Learn', 'OpenAI API', 'LangChain', 'Tableau', 'Power BI'],
    points: [
      'Conducted exploratory data analysis on 20,000+ customer records to detect anomalies, financial risks, and demographic patterns.',
      'Designed an AI-powered collections strategy using autonomous agent logic that cut simulated turnaround latency by 35%.',
    ],
  },
]


export const certifications = [
  {
    id: 1,
    title: 'Advanced SQL',
    issuer: 'Kaggle',
    platform: 'Kaggle',
    date: 'Feb 2026',
    color: 'cyan',
    link: 'https://www.kaggle.com/learn/certification/subhammallick2029/advanced-sql',
  },
  {
    id: 2,
    title: 'JavaScript (Intermediate)',
    issuer: 'HackerRank',
    platform: 'HackerRank',
    date: 'Apr 2026',
    color: 'violet',
    link: 'https://www.hackerrank.com/certificates/4465ae4cb59d',
  },
  {
    id: 3,
    title: 'Programming Fundamentals',
    issuer: 'Infosys Springboard',
    platform: 'Infosys',
    date: 'Aug 2026',
    color: 'cyan',
    links: [
      { label: 'Part 1', url: 'https://drive.google.com/file/d/1HKxoBD7l298Nj2nbGF4jltPs6Sd1kTKY/view?usp=sharing' },
      { label: 'Part 2', url: 'https://drive.google.com/file/d/1TiRK7ZilDGxgdYjvcOkG8Kbs5kP0WZYC/view?usp=sharing' },
    ],
  },
  {
    id: 4,
    title: 'C++ for Unreal Engine',
    issuer: 'University of Colorado',
    platform: 'Coursera',
    date: '',
    color: 'violet',
    link: 'https://www.coursera.org/account/accomplishments/verify/NJUK8BBSOC74',
  },
  {
    id: 5,
    title: 'Mathematics for Computer Science',
    issuer: 'University of London',
    platform: 'Coursera',
    date: 'Jul 2026',
    color: 'cyan',
    link: 'https://www.coursera.org/account/accomplishments/verify/54ITCYI1I6CM',
  },
  {
    id: 6,
    title: 'AI – Machine Learning Engineer',
    issuer: 'Skill India Digital Hub',
    platform: 'Reliance Foundation',
    date: 'Aug 2026',
    color: 'violet',
    link: 'https://drive.google.com/file/d/1JtYGg7cZ8Vg8kyRZjXt12yiHYHpiF9gt/view?usp=sharing',
  },
  {
    id: 7,
    title: 'Computer Programming',
    issuer: 'Lovely Professional University',
    platform: 'IAmNeo',
    date: 'May 2026',
    color: 'cyan',
    link: 'https://drive.google.com/file/d/1vdejfNYgPYfWdPpWskMbXRHSpB2s7aZk/view?usp=sharing',
  },
  {
    id: 8,
    title: 'AWS Certified Developer',
    issuer: 'Amazon Web Services (AWS)',
    platform: 'Infosys SpringBoard',
    date: '',
    color: 'amber',
    icon: 'cloud',
    link: 'https://drive.google.com/file/d/1UShsynwy2JAWxFv9Gt5YTyqCipMmFAQ_/view?usp=sharing',
  },
]

export const extracurricular = {
  title: 'Community Development Project',
  subtitle: '14-Hour Modular Python Masterclass',
  affiliation: 'Lovely Professional University',
  role: 'Lead Instructor & Course Creator',
  points: [
    'Authored, engineered, and recorded an open-access 14-hour comprehensive Python programming curriculum covering foundational logic, object-oriented architecture, data structures, and automation algorithms.',
    'Packaged open-source course notes, code notebooks, and challenge sets into a shared repository for undergraduate learners.',
  ],
  links: [
    {
      label: 'Watch Full YouTube Playlist',
      href: 'https://www.youtube.com/playlist?list=PLGV-81y26gpo',
      icon: 'youtube',
      color: 'cyan',
    },
    {
      label: 'Access Course Notes & Code (Drive)',
      href: 'https://drive.google.com/drive/folders/1txclh-h1FcbMLbRw6D4lokfZ8dpXWUMZ?usp=drive_link',
      icon: 'drive',
      color: 'violet',
    },
  ],
}

export const education = [
  {
    id: 1,
    degree: 'B.Tech CSE (AI/ML)',
    institution: 'Lovely Professional University',
    score: 'CGPA: 9.78',
    period: 'Aug 2025 – Present',
    current: true,
  },
  {
    id: 2,
    degree: 'Higher Secondary (Class XII)',
    institution: 'Serampore Vivekananda Academy',
    score: '82%',
    period: 'May 2024 – May 2025',
    current: false,
  },
  {
    id: 3,
    degree: 'Secondary (Class X)',
    institution: 'Serampore Vivekananda Academy',
    score: '91.6%',
    period: 'May 2022 – May 2023',
    current: false,
  },
]


