export interface TaskTemplate {
  id: string;
  title: string;
  category: string;
  points: number;
  ageGroup: string;
  icon?: string;
}

export const TASK_TEMPLATES: TaskTemplate[] = [

  // 👶 Age 5-8
  {
    id: 'brush-teeth',
    title: 'Brush Teeth Properly',
    category: 'health',
    points: 5,
    ageGroup: '5-8',
    icon: '🪥',
  },
  {
    id: 'pack-school-bag',
    title: 'Pack School Bag',
    category: 'discipline',
    points: 10,
    ageGroup: '5-8',
    icon: '🎒',
  },
  {
    id: 'read-story',
    title: 'Read Story Book',
    category: 'learning',
    points: 10,
    ageGroup: '5-8',
    icon: '📖',
  },
  {
    id: 'clean-toys',
    title: 'Organize Toys',
    category: 'discipline',
    points: 5,
    ageGroup: '5-8',
    icon: '🧸',
  },
  {
    id: 'help-family',
    title: 'Help Family Member',
    category: 'family',
    points: 10,
    ageGroup: '5-8',
    icon: '❤️',
  },


  // 🧒 Age 9-12
  {
    id: 'read-pages',
    title: 'Read 10 Pages',
    category: 'learning',
    points: 10,
    ageGroup: '9-12',
    icon: '📚',
  },
  {
    id: 'homework',
    title: 'Complete Homework',
    category: 'learning',
    points: 15,
    ageGroup: '9-12',
    icon: '✏️',
  },
  {
    id: 'room-clean',
    title: 'Clean Your Room',
    category: 'discipline',
    points: 10,
    ageGroup: '9-12',
    icon: '🧹',
  },
  {
    id: 'learn-words',
    title: 'Learn New Words',
    category: 'skills',
    points: 10,
    ageGroup: '9-12',
    icon: '🔤',
  },
  {
    id: 'drink-water',
    title: 'Drink Enough Water',
    category: 'health',
    points: 5,
    ageGroup: '9-12',
    icon: '💧',
  },


  // 👦 Age 13-17
  {
    id: 'study-session',
    title: 'Focused Study Session',
    category: 'learning',
    points: 15,
    ageGroup: '13-17',
    icon: '🎯',
  },
  {
    id: 'exercise-routine',
    title: 'Exercise Routine',
    category: 'health',
    points: 15,
    ageGroup: '13-17',
    icon: '💪',
  },
  {
    id: 'learn-skill',
    title: 'Practice New Skill',
    category: 'skills',
    points: 20,
    ageGroup: '13-17',
    icon: '🛠️',
  },
  {
    id: 'plan-tomorrow',
    title: 'Plan Tomorrow',
    category: 'discipline',
    points: 10,
    ageGroup: '13-17',
    icon: '📅',
  },
  {
    id: 'screen-control',
    title: 'Control Screen Time',
    category: 'discipline',
    points: 10,
    ageGroup: '13-17',
    icon: '📱',
  },


  // Common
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

];
