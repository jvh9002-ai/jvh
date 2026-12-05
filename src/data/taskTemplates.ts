export interface TaskTemplate {
  id: string;
  title: string;
  category: string;
  points: number;
  ageGroup: string;
  icon?: string;
}

export const TASK_TEMPLATES: TaskTemplate[] = [
  {
    id: 'morning-routine',
    title: 'Morning Routine',
    category: 'discipline',
    points: 10,
    ageGroup: 'all',
    icon: '🌅',
  },
  {
    id: 'exercise',
    title: 'Exercise',
    category: 'health',
    points: 10,
    ageGroup: 'all',
    icon: '💪',
  },
  {
    id: 'study',
    title: 'Study Time',
    category: 'learning',
    points: 15,
    ageGroup: '5-24',
    icon: '📚',
  },
];
