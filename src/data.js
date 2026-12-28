// All portfolio content lives here. Edit this file to update the site.

export const profile = {
  name: 'Anand Raj',
  handle: 'anand.raj',
  role: 'AI & Software Engineer',
  tagline: 'I build AI systems that are grounded, tested and shipped.',
  intro:
    'B.Tech in Computer Science & AI at IIIT-Delhi. I work across generative AI, backend systems, reinforcement learning and medical imaging — and I care most about whether the thing actually works on real data.',
  location: 'New Delhi, India',
  email: 'anand24068@iiitd.ac.in',
  github: 'https://github.com/anandraj095',
  linkedin: 'https://www.linkedin.com/in/anand-raj-20b8b8324',
  resume: '/Anand_Raj_Resume.pdf',
  photo: '/anand.jpg', // replace public/anand.jpg to change the photo
}

export const about = {
  paragraphs: [
    "I'm a CSAI undergraduate at IIIT-Delhi who likes building systems end to end — from parsing raw inputs to shipping something people can download, fly or query.",
    'At EY I helped build a GenAI platform that reads an entire code repository and writes its technical documentation with an LLM, then checks every claim the model makes against the code. Outside of that I have rewritten a drone physics simulator for GPU-scale RL training and built MRI analysis pipelines with doctors at AIIMS Delhi.',
  ],
  timeline: [
    {
      when: 'Jul 2024 — Present',
      what: 'B.Tech, Computer Science & Artificial Intelligence',
      where: 'IIIT-Delhi',
      note: 'CGPA 7.35',
    },
    {
      when: '2022 — 2024',
      what: 'Class XII (PCM), CBSE',
      where: 'Siddhartha Public School, Delhi',
      note: '91.5% (English, Physics, Chemistry, Maths)',
    },
    {
      when: '2016 — 2022',
      what: 'Class X, ICSE',
      where: 'St. Francis School, Ranchi',
      note: '94.8%',
    },
  ],
  interests: ['Long-distance driving', 'Swimming', 'Competitive programming'],
}

export const skills = [
  {
    group: 'Generative AI',
    items: ['LLM APIs (GPT-5.1)', 'Prompt engineering', 'Embeddings', 'Vector & semantic search', 'Azure AI Search', 'tiktoken', 'Tree-sitter'],
  },
  { group: 'AI / ML', items: ['PyTorch', 'Scikit-learn', 'LightGBM', 'NumPy', 'Pandas', 'Reinforcement learning'] },
  { group: 'Backend & Cloud', items: ['FastAPI', 'REST APIs', 'MySQL', 'SQLAlchemy', 'Docker', 'Microsoft Azure', 'GitHub Actions'] },
  { group: 'Languages', items: ['Python', 'Java', 'C/C++', 'SQL', 'JavaScript', 'React'] },
  { group: 'Medical imaging', items: ['DICOM', 'NIfTI', 'BIDS', 'ANTs', 'FSL', 'HD-BET'] },
]

export const experience = [
  {
    role: 'Intern, Tech Consulting (AI & Data)',
    org: 'Ernst & Young LLP (EY)',
    when: 'May 2026 — Jul 2026',
    project: 'Repository-to-Documentation System',
    team: 'Team of 4',
    certificate: 'https://drive.google.com/file/d/1PED3lYGgxQVQxlq-q8Y_wsx3zArX_BAS/view?usp=drive_link',
    points: [
      'Built a GenAI app (FastAPI, 10 REST endpoints, React UI) that turns a GitHub URL, ZIP file or folder into 7 types of LLM-written technical documentation, exported as PDF and Word through time-limited Azure links.',
      'Implemented the code-analysis engine: Tree-sitter parsing for Python, JavaScript, TypeScript and Java into a knowledge graph, with class- and function-level chunks indexed as 1024-dimension embeddings in Azure AI Search.',
      'Wrote role-based prompt templates per document type for GPT-5.1 (temperature 0.1) that rank code chunks by relevance and fit them into a 7,000-token budget counted with tiktoken.',
      'Reduced hallucinations with a grounding validator that checks every file, function and endpoint the LLM cites against the repository and feeds errors back to regenerate failed sections up to 2 times; tested on 15 repositories.',
    ],
    stack: ['Python', 'FastAPI', 'OpenAI GPT-5.1', 'Azure AI Search', 'Azure Blob', 'Azure Functions', 'Tree-sitter', 'React', 'Vite'],
  },
  {
    role: 'Undergraduate Researcher (Independent Project, for credit)',
    org: 'SBI Lab, IIIT-Delhi × AIIMS New Delhi',
    when: 'May 2026 — Jul 2026',
    project: 'Multimodal Brain Tumour MRI Analysis',
    team: 'Advisors: Prof. Anubha Gupta (IIIT-Delhi), Dr. Ajay Garg (AIIMS) · Grade A',
    code: 'https://github.com/anandraj095/brain-tumor',
    points: [
      'Working with clinicians at AIIMS, built an end-to-end Python pipeline for a clinical 3T brain-tumour protocol: DICOM→BIDS curation, bias-field correction, HD-BET skull stripping and ANTs/FSL co-registration of 8 MRI sequences.',
      'Implemented DSC perfusion quantification from first principles — arterial-input-function detection, contrast-leakage correction and SVD deconvolution — producing rCBV, rCBF, MTT and Tmax blood-flow maps.',
      'Validated the full pipeline on a synthetic MRI phantom with known ground truth: brain-mask Dice 0.977, sub-millimetre registration error, voxel-wise rCBV correlation r = 0.90.',
      'That validation exposed silent bugs I fixed (registration error 18 mm → 0.5 mm); added fault tolerance, QC reports, 14 unit tests and CI, and kept patient identifiers out of version control.',
    ],
    stack: ['Python', 'NumPy', 'ANTs', 'FSL', 'HD-BET', 'DICOM / NIfTI / BIDS', 'pytest', 'GitHub Actions'],
  },
]

export const projects = [
  {
    title: 'Drone Control with Reinforcement Learning',
    when: 'Aug 2026 — Dec 2026',
    meta: 'Guide: Prof. Sanjit K. Kaul · Team of 3',
    link: 'https://github.com/anandraj095/RL-Quadrotor-Group6',
    points: [
      'Rewrote the physics simulator in PyTorch to replace NVIDIA Isaac Sim on H100s — 8,192 drones in parallel, 7.9 billion training steps in under 25 hours on one GPU.',
      "Validated it by flying the paper's published policy without retraining: 4.2 cm mean tracking error.",
      'Fine-tuned for motor and mass variation; 8 of 8 logged real flights completed.',
    ],
    stack: ['PyTorch', 'RL', 'CUDA', 'Simulation'],
  },
  {
    title: 'Medical Report Processing System',
    when: 'May 2026',
    meta: 'Individual project',
    link: 'https://github.com/anandraj095/medical-report-system',
    points: [
      'Validates, de-duplicates and stores blood-test CSVs in a 5-table schema that keeps every raw row for audit.',
      'SHA-256 content hashes plus a unique index stop duplicates from renamed or overlapping files.',
      'Flags abnormal values and sudden changes; paginated REST APIs and a React dashboard.',
    ],
    stack: ['FastAPI', 'MySQL', 'React', 'Docker'],
  },
  {
    title: 'University ERP System',
    when: 'Aug 2025 — Dec 2025',
    meta: 'Guide: Sambuddho Chakravarty · Team of 4',
    link: 'https://github.com/anandraj095/java-swing-erp',
    points: [
      'Object-oriented domain model and data layer in Java across 9 MySQL tables in separate login and academic databases.',
      'BCrypt password hashing, 10-minute lockout after 5 failed attempts, role and ownership checks.',
    ],
    stack: ['Java', 'Swing', 'MySQL', 'JDBC'],
  },
]

export const awards = [
  { title: "Google's The Big Code 2026", detail: 'Cleared the qualifier round of the coding contest.' },
  { title: 'JEE Advanced & JEE Main 2024', detail: 'Qualified among over one million candidates nationwide.' },
]
