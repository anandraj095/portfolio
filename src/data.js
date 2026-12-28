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
      note: '89.6%',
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
]

// The featured GenAI project: pipeline stages, in order.
export const pipeline = [
  { step: 'Ingest', detail: 'GitHub URL (GitPython), ZIP or folder → Azure Blob Storage' },
  { step: 'Scan', detail: 'Detect project type, drop node_modules, binaries, lock files' },
  { step: 'Parse', detail: 'Tree-sitter ASTs → classes, functions, APIs, imports, call graph' },
  { step: 'Chunk & Embed', detail: 'Module / class / function chunks → 1024-d vectors in Azure AI Search' },
  { step: 'Rank & Budget', detail: 'Relevance-rank chunks per doc type, fit a 7k-token budget' },
  { step: 'Prompt', detail: 'Role + task + required sections + strict evidence-only rules' },
  { step: 'Generate', detail: 'GPT-5.1 at temperature 0.1, top-p 0.9, with retries & backoff' },
  { step: 'Ground & Validate', detail: 'Check every cited symbol, path & endpoint; regenerate on failure' },
  { step: 'Export', detail: 'Markdown → PDF (ReportLab) & Word (python-docx) via signed links' },
]

// Generative-AI concepts used in the Repo-to-Doc project.
export const genaiConcepts = [
  {
    name: 'Large Language Model (LLM)',
    what: 'A neural network trained on huge amounts of text that predicts the next token, which lets it write, summarise and explain.',
    how: 'GPT-5.1 writes each documentation section (overview, architecture, modules, APIs, setup, usage, dependencies) from structured repository facts.',
    where: 'llm/client.py',
  },
  {
    name: 'Prompt engineering',
    what: 'Designing the instructions and context given to a model so its output is accurate, structured and consistent.',
    how: 'Every document type has a blueprint: a role ("Principal Software Architect"), a task, required section headings and shared rules such as "never invent names".',
    where: 'PromptGeneration/blueprints.py',
  },
  {
    name: 'Tokens & context window',
    what: 'Models read text as tokens and can only see a limited number at once, so the input has to be budgeted.',
    how: 'tiktoken counts tokens exactly; a greedy best-fit packs the most useful chunks under a 7,000-token hard limit and fails loudly instead of silently truncating.',
    where: 'PromptGeneration/token_utils.py',
  },
  {
    name: 'Chunking',
    what: 'Splitting large inputs into meaningful pieces so the right pieces can be found and fed to the model.',
    how: 'Code is split along its own structure — module summaries, classes, methods, functions and API routes — using Tree-sitter syntax trees.',
    where: 'repository_intelligence/semantic.py',
  },
  {
    name: 'Embeddings',
    what: 'Turning text into vectors of numbers so that similar meaning ends up close together in space.',
    how: 'Each chunk is embedded (DashScope text-embedding-v3, 1024 dimensions in the cloud; a fast local hashing embedder offline) and compared with cosine similarity.',
    where: 'CognitiveSearchLayer/ · vector_store.py',
  },
  {
    name: 'Vector & semantic search',
    what: 'Finding the most relevant content by vector similarity and by meaning, not just keywords.',
    how: 'Chunks are indexed in Azure AI Search with an HNSW vector field plus a semantic configuration, ready for retrieval-augmented queries.',
    where: 'CognitiveSearchLayer/schema.py',
  },
  {
    name: 'Retrieval-augmented generation (RAG)',
    what: 'Retrieving relevant facts first and putting them in the prompt, so the model answers from evidence instead of memory.',
    how: 'For each document type the most relevant code chunks are ranked, de-duplicated and inserted into the prompt alongside parsed metadata.',
    where: 'PromptGeneration/chunk_ranker.py',
  },
  {
    name: 'Grounding & hallucination control',
    what: 'Making sure everything the model states is supported by the source, and catching what is not.',
    how: 'The validator extracts every file path, class, function and endpoint the LLM mentions, classifies it (repo symbol, stdlib, external library…) and rejects invented ones.',
    where: 'llm/grounding.py · reference_classifier.py',
  },
  {
    name: 'Self-correction loop',
    what: 'Feeding validation errors back to the model and asking it to try again.',
    how: 'Failed sections are regenerated up to 2 times with specific feedback (missing headings, ungrounded references, too short) appended to the conversation.',
    where: 'llm/service.py · validator.py',
  },
  {
    name: 'Decoding parameters',
    what: 'Settings like temperature and top-p control how random or deterministic the output is.',
    how: 'Temperature 0.1 and top-p 0.9 keep technical documentation factual and repeatable rather than creative.',
    where: 'app/core/config.py',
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
    title: 'Brain Tumor MRI Analysis Pipeline',
    when: 'May 2026 — Jul 2026',
    meta: 'SBI Lab, IIIT-Delhi × AIIMS Delhi · Grade A',
    link: 'https://github.com/anandraj095/brain-tumor',
    points: [
      'Fault-tolerant Python pipeline that aligns 8 MRI scan types to a common reference and computes blood-flow maps.',
      '22 of 22 checks passed on synthetic patients with known answers; 14 unit tests in CI.',
      'Found silent bugs that way and cut one alignment error from 18 mm to 0.5 mm.',
    ],
    stack: ['Python', 'ANTs', 'FSL', 'NIfTI', 'CI'],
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
  {
    title: 'Kaggle course competition',
    detail: 'Team of 4, Nov 2026 — public score from a 0.008 baseline to 0.992. Wrote the model-fitting pipeline and two of the four text parsers.',
  },
  { title: "Google's The Big Code 2026", detail: 'Cleared the qualifier round of the coding contest.' },
  { title: 'JEE Advanced & JEE Main 2024', detail: 'Qualified among over one million candidates nationwide.' },
]
