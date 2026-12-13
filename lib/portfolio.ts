// Edit your personal details and home-page content here.
// Project descriptions live in lib/projects.ts.
export const profile = {
  name: 'Nouh Taha Chebchoub',
  firstName: 'Nouh',
  role: 'Applied AI Engineer',
  location: 'Marrakech, Morocco',
  email: 'nouhtahachebchoub@gmail.com',
  siteUrl: 'https://nouhtahachebchoub.com',
  resume: '/docs/CV.pdf',
  github: 'https://github.com/Chabachib',
  linkedin: 'https://linkedin.com/in/nouh-taha-chebchoub',
  description: 'Applied AI engineer from Marrakech who builds machine learning systems and sees them through to production, from choosing the model to the API that serves it.',
}

export const hero = {
  introduction: 'I’m an applied AI engineer from Marrakech. I build machine learning systems and see them through to production, from choosing the model to the API that serves it. I’m available now and open to remote work.',
}

// The places on the hero map. Positions come from lib/world-map.ts.
export const places = [
  { id: 'marrakech', name: 'Marrakech', detail: '', home: true, side: 'right' },
  { id: 'friedrichshafen', name: 'Friedrichshafen', detail: 'DHBW, 2025', home: false, side: 'right' },
  { id: 'riyadh', name: 'Saudi Arabia', detail: 'remote, 2025 to 2026', home: false, side: 'left' },
] as const

export const navigation = [
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const about = [
  'I studied in Marrakech, with a bachelor’s in mathematics and IT and a master’s in data science from Cadi Ayyad University. Since then my work has taken me to DHBW in Friedrichshafen, on an electric vehicle’s digital twin, and remotely to Variable Data Co. in Saudi Arabia, where I built a Document AI platform that cut insurance reporting from more than two days of manual work to 5 to 8 minutes, now in production at two brokerages.',
  'I like the part of machine learning that happens after the notebook: picking a model that fits the budget and the latency, serving it behind a clean API, and checking that it still behaves once actual documents and users arrive.',
]

// Icons for links. Files live in public/icons (see public/icons/README.md).
export const linkIcons: Record<'github' | 'linkedin' | 'email' | 'resume', string> = {
  github: '/icons/social/github.svg',
  linkedin: '/icons/social/linkedin.svg',
  email: '/icons/ui/mail.svg',
  resume: '/icons/ui/file.svg',
}

// The tools section. `icon` is a file name in public/icons/tools, without .svg.
type Tool = { name: string; icon?: string }
export const toolGroups: { label: string; items: Tool[] }[] = [
  {
    label: 'Machine learning and deep learning',
    items: [
      { name: 'PyTorch', icon: 'pytorch' },
      { name: 'TensorFlow', icon: 'tensorflow' },
      { name: 'Keras', icon: 'keras' },
      { name: 'scikit\u2011learn', icon: 'scikitlearn' },
      { name: 'Hugging Face Transformers', icon: 'huggingface' },
      { name: 'Optuna', icon: 'optuna' },
    ],
  },
  {
    label: 'LLMs, NLP and vision',
    items: [
      { name: 'LangChain', icon: 'langchain' },
      { name: 'LangGraph', icon: 'langgraph' },
      { name: 'Gemini', icon: 'googlegemini' },
      { name: 'Groq' },
      { name: 'Sentence‑Transformers' },
      { name: 'pgvector' },
      { name: 'Milvus', icon: 'milvus' },
      { name: 'OpenCV', icon: 'opencv' },
      { name: 'YOLO', icon: 'yolo' },
      { name: 'Google Document AI', icon: 'googlecloud' },
      { name: 'Tesseract OCR', icon: 'text-recognition' },
    ],
  },
  {
    label: 'Data and backend',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'SQL', icon: 'database' },
      { name: 'PySpark', icon: 'apachespark' },
      { name: 'pandas', icon: 'pandas' },
      { name: 'NumPy', icon: 'numpy' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Redis', icon: 'redis' },
      { name: 'Pydantic', icon: 'pydantic' },
      { name: 'SQLAlchemy and Alembic' },
      { name: 'SlowAPI' },
    ],
  },
  {
    label: 'Frontend',
    items: [
      { name: 'Next.js', icon: 'nextdotjs' },
      { name: 'React', icon: 'react' },
      { name: 'TypeScript', icon: 'typescript' },
    ],
  },
  {
    label: 'Engineering and MLOps',
    items: [
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub Actions', icon: 'githubactions' },
      { name: 'MLflow', icon: 'mlflow' },
      { name: 'MinIO', icon: 'minio' },
      { name: 'Oracle Cloud', icon: 'oracle' },
      { name: 'Grafana', icon: 'grafana' },
      { name: 'Prometheus', icon: 'prometheus' },
      { name: 'Ruff', icon: 'ruff' },
    ],
  },
]

export const experience = [
  {
    title: 'Data & AI Engineer', company: 'Variable Data Co.', place: 'Saudi Arabia, remote',
    date: 'Jul 2025 to Nov 2026',
    summary: 'Built and shipped a Document AI platform for insurance brokers that reads native and scanned PDFs with OCR, Google Document AI and Gemini, checked by validation rules. A comparison report now takes 5 to 8 minutes instead of over two days, and the platform runs at two brokerages. I also owned the provider network matching, which brings 1,000 to 4,000 entries down to 800 to 1,500 unique providers, and the Excel, PowerPoint and Word reports in English and Arabic.',
  },
  {
    title: 'Data Scientist Intern', company: 'DHBW', place: 'Friedrichshafen, Germany',
    date: 'Feb to Jul 2025',
    summary: 'Simulated vehicle and battery data in CARLA for the eMule digital twin, about 840,000 records, extended the telemetry pipeline into InfluxDB and Grafana, and trained a PINN battery estimator.',
  },
  {
    title: 'Machine Learning Engineer Intern', company: 'Cadi Ayyad University', place: 'Marrakech',
    date: 'Nov 2024 to Mar 2025',
    summary: 'Built the EEG feature pipeline and benchmarked CNN, GRU and BiLSTM models against classical classifiers for our paper in Sensors. The best model reached 94% accuracy.',
  },
  {
    title: 'Software Engineer Intern', company: 'Cadi Ayyad University', place: 'Marrakech',
    date: 'Jul to Oct 2024',
    summary: 'Built the BotanyTour Flutter app and its Flask and MongoDB backend, with OCR plaque scanning and French and English text-to-speech.',
  },
]

export const education = [
  { degree: 'Master’s in Data Science', school: 'Cadi Ayyad University', date: '2023 to 2025' },
  { degree: 'Bachelor’s in Mathematics and IT', school: 'Cadi Ayyad University', date: '2020 to 2023' },
]

export const publications = [
  { title: 'Enhancing EEG-based Emotion Detection with Hybrid Models', venue: 'Sensors (MDPI), 2025', url: 'https://doi.org/10.3390/s25061827' },
  { title: 'Fostering Innovative Learning Through Augmented Reality', venue: 'Springer LNNS, 2025', url: 'https://doi.org/10.1007/978-3-031-94623-3_37' },
]

export const contact = {
  title: 'If you have a model that needs to get out of the notebook and into production, write to me.',
  description: 'Tell me what you are building and where it needs to run. If a form is not your thing, email works just as well.',
  topics: ['A full-time role', 'A freelance project', 'A research collaboration', 'Something else'],
}
