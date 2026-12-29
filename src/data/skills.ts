export interface SkillCategory {
  index: string;
  title: string;
  items: string[];
  colSpan?: string;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    index: '01',
    title: 'PROGRAMMING',
    items: ['Python', 'SQL', 'Java (Foundational)'],
    colSpan: 'lg:col-span-4',
  },
  {
    index: '02',
    title: 'MACHINE LEARNING',
    items: [
      'Classification',
      'Regression',
      'Data Preprocessing',
      'Feature Engineering',
      'Model Training',
      'Model Evaluation',
    ],
    colSpan: 'lg:col-span-8',
  },
  {
    index: '03',
    title: 'DEEP LEARNING',
    items: ['TensorFlow', 'Keras', 'Neural Networks'],
    colSpan: 'lg:col-span-4',
  },
  {
    index: '04',
    title: 'DATA SCIENCE',
    items: ['Pandas', 'NumPy', 'Data Analysis'],
    colSpan: 'lg:col-span-4',
  },
  {
    index: '05',
    title: 'FRAMEWORKS',
    items: ['Flask', 'REST APIs'],
    colSpan: 'lg:col-span-4',
  },
  {
    index: '06',
    title: 'DATABASE',
    items: ['MySQL', 'MongoDB (Foundational)'],
    colSpan: 'lg:col-span-5',
  },
  {
    index: '07',
    title: 'TOOLS',
    items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook'],
    colSpan: 'lg:col-span-7',
  },
];
