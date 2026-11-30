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

export const summary = `I study data science at Orange Coast College and want to build computer vision models for satellite imagery. At NASA, I’m interested in Earth observation work within the Science Mission Directorate.[7][11] I’d like to use imagery from missions such as Landsat to study changes in land cover. My coursework in statistics, linear algebra, and calculus gives me a foundation for data science. SQL and C++ give me practice working with data and writing programs.

For EuroSAT, I trained a model to classify land cover and found that imagery from a different source could throw off its predictions. On CoAudit, I worked on both the dashboard and the backend that tracks GitHub commits for AI code changes. Tutoring statistics has helped me explain the reasoning behind a result. I plan to transfer to a University of California campus in fall 2027.

While I prepare to transfer, I want to get better at working with geospatial data and checking how models perform on unfamiliar imagery. I plan to pursue a NASA or industry data internship where I can put those skills to work.`;

export const skills = [
  { name: 'Python & data analysis', evidence: 'Python certification · pandas · scikit-learn', relevance: 'Processing datasets, as data scientists do at NASA Goddard.[8]', group: 'Data foundations' },
  { name: 'Machine learning', evidence: 'CNNs · transfer learning · model evaluation', relevance: 'Training and testing land cover classifiers on satellite imagery.', group: 'Model development' },
  { name: 'Computer vision', evidence: 'Satellite imagery · geospatial classification', relevance: 'Interpreting Earth observation and remote sensing data.[7]', group: 'Model development' },
  { name: 'SQL & databases', evidence: 'Business Analytics · PostgreSQL', relevance: 'Organizing and querying data', group: 'Data foundations' },
  { name: 'Statistics & probability', evidence: 'Hypothesis testing · ANOVA · sampling', relevance: 'Validating scientific results and evaluating uncertainty.', group: 'Data foundations' },
  { name: 'Mathematical foundations', evidence: 'Linear algebra · multivariable calculus', relevance: 'Building foundations for machine learning and image processing.', group: 'Data foundations' },
  { name: 'MLOps & deployment', evidence: 'FastAPI · Docker · CI · cloud hosting', relevance: 'Turning code into reliable, usable systems.', group: 'Reliable systems' },
  { name: 'Verification & communication', evidence: 'Code risk review · statistics tutoring', relevance: 'Documenting changes and sharing what the results mean across teams.[3]', group: 'Reliable systems' },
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
      'NASA Spinoff highlights agricultural water monitoring as one use of Landsat imagery.[4]',
      'My Milan test showed me how much predictions can change when the imagery source changes.',
      'I want to test land cover models on imagery from different regions and sensors before using them to map changes on the ground.',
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
      'NASA Force emphasizes collaboration across teams and disciplines.[3]',
      'I want to use what I learned about tracking changes and test results to help science and engineering teams review the software that processes data.',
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
      'O*NET’s Remote Sensing Scientists and Technologists profile lists statistical analysis and presenting results among the tasks of the role.[9]',
      'In NASA Goddard’s career spotlight series, remote sensing scientist Ameni Mkaouar describes using Python to process satellite imagery and working with colleagues to troubleshoot methods.[8]',
      'Tutoring gives me practice explaining why I trust a result and where the uncertainty is, which I can carry into discussions about model performance.',
    ],
  },
];

export const pathway = [
  ['Linear Algebra + Calculus 3', 'Matrix methods, ML foundations', 'Satellite imagery analysis and image processing', [7, 8]],
  ['Business Analytics', 'SQL and data analysis', 'Managing geospatial datasets', [9]],
  ['Statistics + tutoring', 'Inference and communication', 'Evaluating and explaining remote sensing results', [6, 8, 9]],
  ['C++ data structures', 'Systems programming', 'Building software for scientific data processing', [1, 9]],
  ['EuroSAT', 'Computer vision and geospatial data', 'Land cover mapping with satellite imagery', [9]],
] as const;

export const timeline = [
  { when: 'Now → Fall 2027', title: 'UC transfer preparation', text: 'Prepare to transfer to a UC campus, with UC Berkeley as my top choice' },
  { when: 'Before 2029', title: 'Internship', text: 'Look for an internship through NASA OSTEM or NASA Pathways. I’m also considering machine learning or data internships at local startups.[2]' },
  { when: 'Long term', title: 'Machine learning engineering', text: 'Land a role in AI/ML engineering, preferably in computer vision' }
];

export const references = [
  { id: 1, org: 'NASA', title: 'Careers at NASA', url: 'https://www.nasa.gov/careers/' },
  { id: 2, org: 'NASA', title: 'NASA Internship Programs', url: 'https://www.nasa.gov/learning-resources/internship-programs/' },
  { id: 3, org: 'NASA', title: 'NASA Force', url: 'https://www.nasa.gov/careers/nasaforce/' },
  { id: 4, org: 'NASA', title: 'NASA Spinoff', url: 'https://spinoff.nasa.gov/' },
  { id: 5, org: 'NASA', title: 'NASA Technology Transfer Program', url: 'https://technology.nasa.gov/' },
  { id: 6, org: 'NASA', title: 'Next Gen STEM for Careers', url: 'https://www.nasa.gov/learning-resources/next-gen-stem-for-careers/' },
  { id: 7, org: 'NASA', title: 'Overview of NASA’s Missions', url: 'https://www.nasa.gov/nasa-missions/' },
  { id: 8, org: 'NASA Goddard Space Flight Center', title: 'Early Career Scientist Spotlights', url: 'https://science.gsfc.nasa.gov/600/ECSS/index.html' },
  { id: 9, org: 'U.S. Department of Labor', title: 'O*NET OnLine', url: 'https://www.onetonline.org/' },
  { id: 10, org: 'NASA', title: 'NASA Directorates', url: 'https://www.nasa.gov/directorates/' },
];
