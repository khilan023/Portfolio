export interface Project {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  highlights: string[];
  technologies: string[];
  githubUrl: string;
  image: string;
  imageAlt: string;
  accentLabel: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'project-01',
    number: '01',
    title: 'HEART DISEASE PREDICTION',
    shortTitle: 'Heart Disease',
    category: 'Healthcare ML · Full-Stack App',
    summary:
      'Developed a full-stack machine learning application that predicts potential heart disease risk using patient clinical data.',
    highlights: [
      'Data preprocessing and feature engineering.',
      'Training and comparing five classification algorithms.',
      'Handling imbalanced data using SMOTE.',
      'Hyperparameter tuning using GridSearchCV.',
      'Evaluating models using Accuracy, Precision, Recall, F1-score, and ROC-AUC.',
      'Saving trained model artifacts.',
      'Integrating the prediction model through a Flask REST API.',
      'Connecting the backend to a React + Vite frontend.',
    ],
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'SMOTE',
      'GridSearchCV',
      'Flask',
      'React',
    ],
    githubUrl: 'https://github.com/khilan023/codealpha_HeartDiseasePrediction',
    image: '/images/project-heart.jpg',
    imageAlt:
      'Minimalist monochrome studio sculpture representing cardiovascular pulse waves and predictive analytics',
    accentLabel: 'CLASSIFICATION PIPELINE',
  },
  {
    id: 'project-02',
    number: '02',
    title: 'CARVAL: CAR PRICE PREDICTION',
    shortTitle: 'CarVal',
    category: 'Regression ML · Web Application',
    summary:
      'Built a machine learning application to estimate used-car resale prices using vehicle-related information.',
    highlights: [
      'Preparing and processing vehicle data.',
      'Working with numerical and categorical features.',
      'Using a Random Forest regression model.',
      'Saving the trained model.',
      'Building a Flask backend.',
      'Creating an interactive web interface for price estimation.',
    ],
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Random Forest',
      'Flask',
      'HTML',
      'CSS',
      'JavaScript',
    ],
    githubUrl: 'https://github.com/khilan023/Car-Price-Prediction',
    image: '/images/project-carval.jpg',
    imageAlt:
      'Minimalist monochrome studio architectural study representing automotive engineering and valuation',
    accentLabel: 'REGRESSION MODELING',
  },
  {
    id: 'project-03',
    number: '03',
    title: 'SPEECH EMOTION RECOGNIZER',
    shortTitle: 'Speech Emotion',
    category: 'Deep Learning · Audio AI',
    summary:
      'Developed a deep learning application that analyzes speech audio and identifies the emotion expressed by the speaker.',
    highlights: [
      'Processing speech audio files.',
      'Extracting MFCC audio features using Librosa.',
      'Using a Dense Neural Network.',
      'Training with the RAVDESS dataset.',
      'Predicting eight emotion categories.',
      'Developing a Flask-based interface for audio uploads and predictions.',
    ],
    technologies: [
      'Python',
      'TensorFlow',
      'Keras',
      'Librosa',
      'MFCC',
      'NumPy',
      'Flask',
    ],
    githubUrl: 'https://github.com/khilan023/codealpha_SpeechEmotionRecognizer',
    image: '/images/project-speech.jpg',
    imageAlt:
      'Minimalist monochrome studio still life of a condenser microphone and concentric acoustic rings',
    accentLabel: 'AUDIO DEEP LEARNING',
  },
];
