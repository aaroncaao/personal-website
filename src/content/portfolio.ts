export type PortfolioImage = {
  file: string;
  alt: string;
  width: number;
  height: number;
};

export const portrait: PortfolioImage = {
  file: 'aaron-cao.png',
  alt: 'Portrait of Aaron Cao',
  width: 1086,
  height: 1448,
};

export const identity = {
  name: 'Aaron Cao',
  role: 'Second-year data science student at Orange Coast College',
  colleges: 'Golden West College + Orange Coast College',
  program: 'NCAS 2026–27',
};

export const summary = `I study data science at Orange Coast College and want to build machine learning tools that help NASA scientists interpret satellite imagery.[7] My coursework in statistics, linear algebra, and calculus gives me a foundation for testing models. SQL and C++ give me practice working with data and writing programs.

For EuroSAT, I trained a model to classify land cover and found that imagery from a different source could throw off its predictions. On CoAudit, I worked on both the dashboard and the backend that tracks test results for code changes. Tutoring statistics has helped me explain the reasoning behind a result. I plan to transfer to a University of California campus in fall 2027.

While I prepare to transfer, I want to get better at working with geospatial data and checking how models perform on unfamiliar imagery. I plan to pursue a NASA or industry data internship where I can put those skills to work.`;

export const skills = [
  { name: 'Python & data analysis', evidence: 'Python certification · pandas · scikit-learn', relevance: 'Analyzing and modeling mission-scale datasets.[5]', group: 'Data foundations' },
  { name: 'Machine learning', evidence: 'CNNs · transfer learning · model evaluation', relevance: 'Developing models for complex aerospace problems.[3]', group: 'Model development' },
  { name: 'Computer vision', evidence: 'Satellite imagery · geospatial classification', relevance: 'Interpreting Earth observation and remote sensing data.[7]', group: 'Model development' },
  { name: 'SQL & databases', evidence: 'Business Analytics · PostgreSQL', relevance: 'Organizing, querying, and making operational data useful.', group: 'Data foundations' },
  { name: 'Statistics & probability', evidence: 'Hypothesis testing · ANOVA · sampling', relevance: 'Validating scientific results and evaluating uncertainty.', group: 'Data foundations' },
  { name: 'Mathematical foundations', evidence: 'Linear algebra · multivariable calculus', relevance: 'Building foundations for machine learning and image processing.', group: 'Data foundations' },
  { name: 'MLOps & deployment', evidence: 'FastAPI · Docker · CI · cloud hosting', relevance: 'Turning code into reliable, usable systems.', group: 'Reliable systems' },
  { name: 'Verification & communication', evidence: 'Code risk review · statistics tutoring', relevance: 'Making technical work trustworthy and understandable across teams.[1]', group: 'Reliable systems' },
];

export type Experience = {
  id: string; title: string; role: string; field: string; tags: string[];
  description: string[]; alignment: string[]; image: PortfolioImage;
};

export const experiences: Experience[] = [
  {
    id: 'eurosat', title: 'EuroSAT Land Classifier', role: 'Personal project', field: 'Computer vision / remote sensing',
    tags: ['PyTorch', 'ResNet-18', 'Sentinel-2'],
    image: {
      file: 'eurosat-results.png',
      alt: 'Custom EuroSAT CNN results showing 91.96% test accuracy, accuracy by land class, and training loss and accuracy curves',
      width: 1122,
      height: 777,
    },
    description: [
      'I built a convolutional neural network in PyTorch to classify 10 land types in Sentinel-2 imagery, including forests, highways, and residential areas.',
      'My network reached 91.96% accuracy on 5,400 held-out EuroSAT images, while a ResNet-18 with its last stage fine-tuned reached 97.20% on the same test split.',
      'When I ran my original network on imagery of central Milan, it labeled 95% of the tiles as herbaceous vegetation.',
      'I traced the problem to differences in color and contrast and adjusted each color channel to match EuroSAT before running the model again.',
    ],
    alignment: [
      'NASA Earth Observatory describes how satellite images are used to map land cover, and NASA Spinoff shows how Landsat imagery can help monitor agricultural water use.[4][8]',
      'The Milan test showed me why I need to check model predictions when imagery comes from a new source, a skill I want to apply to NASA Earth observation data.[7]',
    ],
  },
  {
    id: 'coaudit', title: 'CoAudit', role: 'Co-founder · Since May 2026', field: 'Software assurance / GitHub integration',
    tags: ['GitHub App', 'Python', 'React'],
    image: {
      file: 'coaudit-activity.png',
      alt: 'CoAudit activity dashboard showing code changes, risk levels, and pending reviews',
      width: 1485,
      height: 842,
    },
    description: [
      'I co-founded CoAudit to help engineering leads trace AI-assisted code changes across GitHub repositories and see what review each change received.',
      'I added risk levels to the React dashboard so reviewers could see which changes the app flagged for closer review.',
      'On the Python backend, I updated the webhook handler to account for CI results that arrive before CoAudit has recorded the corresponding pull request.',
    ],
    alignment: [
      'NASA’s Software Engineering Handbook calls for tracking software changes and checking that they were reviewed and tested.[9]',
      'I want to apply that same attention to change history and test records when building software that processes satellite data.',
    ],
  },
  {
    id: 'tutoring', title: 'Statistics Tutoring', role: 'Golden West College · Fall 2026', field: 'Statistical reasoning / communication',
    tags: ['Statistics', 'Teaching', 'Technical communication'],
    image: {
      file: 'math-science-building.jpg',
      alt: 'The math and science building at dusk',
      width: 795,
      height: 450,
    },
    description: [
      'I tutor Introduction to Statistics at Golden West College’s Tutoring and Learning Center, helping students with probability, hypothesis testing, sampling, and related concepts.',
      'I explain ideas in several ways until they make sense to each student.',
      'My own coursework in statistics covers hypothesis tests, confidence intervals, ANOVA, sampling distributions, and the central limit theorem.',
      'Tutoring has strengthened both my statistical reasoning and my ability to communicate technical ideas clearly.',
    ],
    alignment: [
      'NASA describes a workforce of scientists, engineers, IT specialists, and other professionals working together.[1]',
      'Statistical reasoning supports mission data analysis and machine learning evaluation.',
      'NASA’s career resources highlight roles such as technologist and mathematician that depend on these skills.[6]',
      'Teaching also develops the knowledge sharing and mentorship described by NASA Force.[3]',
    ],
  },
];

export const pathway = [
  ['Linear Algebra + Calculus 3', 'Matrix methods, ML foundations', 'Satellite imagery analysis and image processing', [7, 8]],
  ['Business Analytics', 'SQL and data analysis', 'Data, IT, and Cyber career pathways', [1]],
  ['Statistics + tutoring', 'Inference and communication', 'Mission data analysis and collaboration', [1]],
  ['C++ data structures', 'Systems programming', 'Flight and ground software pathways', [3]],
  ['EuroSAT', 'Computer vision and geospatial data', 'Earth observation and remote sensing', [7, 5]],
  ['CoAudit', 'Change tracking and review', 'Software assurance and reliable AI', [9]],
] as const;

export const timeline = [
  { when: 'Now → Fall 2027', title: 'UC transfer preparation', text: 'Complete NCAS, deepen my coursework, and prepare to transfer to a UC campus. UC Berkeley is my top choice.' },
  { when: 'Before 2029', title: 'Internship', text: 'Pursue a NASA OSTEM or Pathways internship, or an ML/data internship at a local startup.[2]' },
  { when: 'Long term', title: 'Machine learning engineering', text: 'Work in AI and machine learning engineering, with a focus on satellite data and dependable aerospace systems.' },
];

export const references = [
  { id: 1, org: 'NASA', title: 'Careers at NASA', url: 'https://www.nasa.gov/careers/' },
  { id: 2, org: 'NASA', title: 'NASA Internship Programs', url: 'https://www.nasa.gov/learning-resources/internship-programs/' },
  { id: 3, org: 'NASA', title: 'NASA Force', url: 'https://www.nasa.gov/careers/nasaforce/' },
  { id: 4, org: 'NASA Spinoff', title: 'Satellite Imagery Sheds Light on Agricultural Water Use', url: 'https://spinoff.nasa.gov/Spinoff2017/ee_3.html' },
  { id: 5, org: 'NASA', title: 'Technology Transfer Portal', url: 'https://technology.nasa.gov/' },
  { id: 6, org: 'NASA', title: 'Next Gen STEM for Careers', url: 'https://www.nasa.gov/learning-resources/next-gen-stem-for-careers/' },
  { id: 7, org: 'NASA Science', title: 'Earth Science', url: 'https://science.nasa.gov/earth/' },
  { id: 8, org: 'NASA Earth Observatory', title: 'Land Cover Classification', url: 'https://science.nasa.gov/earth/earth-observatory/land-cover-classification/' },
  { id: 9, org: 'NASA Software Engineering Handbook', title: 'SWE-080 — Track and Evaluate Changes', url: 'https://swehb.nasa.gov/spaces/SWEHBVD/pages/102695459/SWE-080+-+Track+and+Evaluate+Changes' },
];
