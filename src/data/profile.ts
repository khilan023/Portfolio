export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface FocusArea {
  index: string;
  title: string;
  description: string;
}

export interface InternshipHighlight {
  organization: string;
  title: string;
  summary: string;
  highlights: {
    project: string;
    detail: string;
    repoUrl: string;
  }[];
  technologies: string[];
}

export const PROFILE = {
  firstName: 'KHILAN',
  lastName: 'KANERIYA',
  fullName: 'Khilan Kaneriya',
  monogram: 'KK',
  title: 'AI & MACHINE LEARNING DEVELOPER',
  subtitle: 'Computer Science & Engineering | Artificial Intelligence',
  heroIntro: 'Turning data into intelligence and ideas into practical AI solutions.',
  location: 'Junagadh, Gujarat, India',
  email: 'khilankaneriya123@gmail.com',
  mailtoUrl: 'mailto:khilankaneriya123@gmail.com?subject=Portfolio%20Inquiry',
  githubUrl: 'https://github.com/khilan023',
  githubHandle: 'github.com/khilan023',
  linkedinUrl: 'https://www.linkedin.com/in/khilan-kaneriya-651883320/',
  linkedinHandle: 'linkedin.com/in/khilan-kaneriya',

  /**
   * REPLACEABLE PORTRAIT PHOTO:
   * To display your actual photograph in Panel 03 of the Hero grid:
   * 1. Place your image at `public/images/khilan-portrait.jpg`
   * 2. Change `portraitImage` below from `null` to `'/images/khilan-portrait.jpg'`
   *
   * Leaving it as `null` renders an intentional monochrome-wine editorial monogram
   * plate with zero broken images or console errors.
   */
  portraitImage: null as string | null,
  portraitAlt: 'Portrait of Khilan Kaneriya, AI and Machine Learning Developer',

  specialization: {
    index: '01',
    title: 'AI & MACHINE LEARNING',
    stackLine: 'Python | Predictive Modeling | Deep Learning | Data Science',
  },

  aboutSummary: [
    'I am a Computer Science and Engineering student specializing in Artificial Intelligence, with a strong interest in building practical AI and machine learning applications. My work focuses on developing data-driven solutions, training predictive models, and integrating intelligent systems into web applications using Python and modern technologies.',
    'Through projects involving healthcare prediction, used-car price estimation, and speech emotion recognition, I have gained hands-on experience in machine learning, deep learning, data preprocessing, model evaluation, audio feature extraction, and Flask-based application development.',
    'I enjoy solving real-world problems through technology, exploring new approaches, and continuously strengthening my technical abilities.',
  ],

  coreInterests: [
    'Python',
    'Machine Learning',
    'Deep Learning',
    'SQL',
    'Data Processing',
    'TensorFlow',
    'Scikit-learn',
    'Flask',
    'REST APIs',
  ],

  beyondTheCode: {
    heading: 'BEYOND THE CODE.',
    description:
      "I'm passionate about building intelligent applications that solve practical problems. My interests include machine learning, predictive analytics, deep learning, and AI-powered software development.",
    subDescription:
      'I enjoy exploring how data, algorithms, and software engineering come together to create meaningful technology.',
    focusAreas: [
      {
        index: '01',
        title: 'Machine Learning',
        description:
          'Building predictive models and understanding data-driven decision-making.',
      },
      {
        index: '02',
        title: 'AI Application Development',
        description:
          'Integrating trained models into practical web applications.',
      },
      {
        index: '03',
        title: 'Continuous Learning',
        description:
          'Improving programming, problem-solving, and technical development skills.',
      },
    ] as FocusArea[],
  },

  education: {
    degree: 'BACHELOR OF TECHNOLOGY',
    program: 'Computer Science & Engineering — Artificial Intelligence',
    institution: 'Parul University',
    location: 'Vadodara, Gujarat',
    graduation: 'Expected 2027',
    focus:
      'Coursework and independent project work centered on artificial intelligence, machine learning, data structures, databases, and software application development.',
  },

  internship: {
    organization: 'CodeAlpha',
    title: 'CodeAlpha Machine Learning Internship',
    summary:
      'Hands-on machine learning project work focused on end-to-end model development, evaluation, audio signal processing, and deploying predictive systems through web interfaces.',
    highlights: [
      {
        project: 'Heart Disease Prediction',
        detail:
          'Built a full-stack clinical risk classification application featuring preprocessing, SMOTE balancing, five-model comparison, GridSearchCV tuning, and Flask + React integration.',
        repoUrl: 'https://github.com/khilan023/codealpha_HeartDiseasePrediction',
      },
      {
        project: 'Speech Emotion Recognition',
        detail:
          'Engineered a deep learning audio classification pipeline using Librosa MFCC extraction, a Dense Neural Network trained on RAVDESS across eight emotions, and a Flask upload interface.',
        repoUrl: 'https://github.com/khilan023/codealpha_SpeechEmotionRecognizer',
      },
    ],
    technologies: [
      'Python',
      'Scikit-learn',
      'SMOTE',
      'GridSearchCV',
      'TensorFlow',
      'Keras',
      'Librosa',
      'Flask',
      'React',
    ],
  } as InternshipHighlight,

  contact: {
    heading: "LET'S BUILD SOMETHING INTELLIGENT.",
    description:
      "Interested in AI, machine learning, and innovative software solutions? I'm open to internship opportunities, entry-level technical roles, and meaningful collaborations.",
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'skills', label: 'SKILLS', href: '#skills' },
  { id: 'work', label: 'WORK', href: '#work' },
  { id: 'education', label: 'EDUCATION', href: '#education' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];
