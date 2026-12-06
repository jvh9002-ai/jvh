export interface TaskTemplate {
  id: string;
  title: string;
  description?: string;
  category: string;
  points: number;
  ageGroup: string;
  difficulty?: 'Easy' | 'Medium' | 'Hard';
  frequency?: 'Daily' | 'Weekly' | 'Monthly' | 'One Time';
  estimatedMinutes?: number;
  icon?: string;
}
export const TASK_TEMPLATES: TaskTemplate[] = [

  // 👶 Age 5-8
  {
  id: 'brush-teeth',
  title: 'Brush Teeth Properly',
  description: 'Build a healthy morning and night brushing habit',
  category: 'health',
  points: 5,
  ageGroup: '5-8',
  difficulty: 'Easy',
  frequency: 'Daily',
  estimatedMinutes: 5,
  icon: '🪥',
},
 {
  id: 'read-story',
  title: 'Read Story Book',
  description: 'Improve imagination and reading skills',
  category: 'learning',
  points: 10,
  ageGroup: '5-8',
  difficulty: 'Easy',
  frequency: 'Daily',
  estimatedMinutes: 15,
  icon: '📖',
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
  description: 'Learn cleanliness and responsibility',
  category: 'discipline',
  points: 5,
  ageGroup: '5-8',
  difficulty: 'Easy',
  frequency: 'Daily',
  estimatedMinutes: 10,
  icon: '🧸',
},
  {
  id: 'help-family',
  title: 'Help Family Member',
  description: 'Develop kindness and teamwork habits',
  category: 'family',
  points: 10,
  ageGroup: '5-8',
  difficulty: 'Easy',
  frequency: 'Weekly',
  estimatedMinutes: 15,
  icon: '❤️',
},


  // 🧒 Age 9-12
  {
  id: 'read-pages',
  title: 'Read 10 Pages',
  description: 'Improve reading habit and vocabulary',
  category: 'learning',
  points: 10,
  ageGroup: '9-12',
  difficulty: 'Easy',
  frequency: 'Daily',
  estimatedMinutes: 20,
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
  description: 'Build a healthy body with regular exercise',
  category: 'health',
  points: 15,
  ageGroup: '13-17',
  difficulty: 'Medium',
  frequency: 'Daily',
  estimatedMinutes: 30,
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
  // 🎓 Age 18-24
  {
    id: 'career-planning',
    title: 'Career Planning',
    category: 'career',
    points: 20,
    ageGroup: '18-24',
    icon: '🎯',
  },
  {
    id: 'learn-new-skill',
    title: 'Learn New Skill',
    category: 'skills',
    points: 20,
    ageGroup: '18-24',
    icon: '🧠',
  },
  {
    id: 'update-resume',
    title: 'Update Resume',
    category: 'career',
    points: 15,
    ageGroup: '18-24',
    icon: '📄',
  },
  {
    id: 'financial-learning',
    title: 'Learn Personal Finance',
    category: 'finance',
    points: 15,
    ageGroup: '18-24',
    icon: '💰',
  },
  {
    id: 'networking',
    title: 'Build Professional Network',
    category: 'career',
    points: 15,
    ageGroup: '18-24',
    icon: '🤝',
  },


  // 👨 Age 25-45
  {
    id: 'health-check',
    title: 'Health Check Reminder',
    category: 'health',
    points: 10,
    ageGroup: '25-45',
    icon: '🏥',
  },
  {
    id: 'family-time',
    title: 'Spend Family Time',
    category: 'family',
    points: 10,
    ageGroup: '25-45',
    icon: '❤️',
  },
  {
    id: 'expense-review',
    title: 'Review Monthly Expenses',
    category: 'finance',
    points: 15,
    ageGroup: '25-45',
    icon: '📊',
  },
  {
    id: 'business-planning',
    title: 'Business Planning',
    category: 'business',
    points: 20,
    ageGroup: '25-45',
    icon: '💼',
  },
  {
    id: 'important-calls',
    title: 'Complete Important Calls',
    category: 'personal',
    points: 10,
    ageGroup: '25-45',
    icon: '📞',
  },


  // 👴 Age 45+
  {
    id: 'medicine-reminder',
    title: 'Medicine Reminder',
    category: 'health',
    points: 10,
    ageGroup: '45+',
    icon: '💊',
  },
  {
    id: 'daily-walk',
    title: 'Daily Walk',
    category: 'health',
    points: 10,
    ageGroup: '45+',
    icon: '🚶',
  },
  {
    id: 'meditation',
    title: 'Meditation Time',
    category: 'personal',
    points: 10,
    ageGroup: '45+',
    icon: '🧘',
  },
  {
    id: 'family-connect',
    title: 'Connect With Family',
    category: 'family',
    points: 10,
    ageGroup: '45+',
    icon: '👨‍👩‍👧',
  },
  {
    id: 'health-report',
    title: 'Health Report Review',
    category: 'health',
    points: 15,
    ageGroup: '45+',
    icon: '📋',
  },


  // 💼 Admin / Business
  {
  id: 'customer-followup',
  title: 'Customer Follow Up',
  description: 'Contact customers and update follow-up status',
  category: 'business',
  points: 15,
  ageGroup: 'admin',
  difficulty: 'Medium',
  frequency: 'Daily',
  estimatedMinutes: 30,
  icon: '📲',
},
  {
    id: 'team-meeting',
    title: 'Team Meeting',
    category: 'business',
    points: 15,
    ageGroup: 'admin',
    icon: '👥',
  },
  {
    id: 'payment-reminder',
    title: 'Payment Reminder',
    category: 'finance',
    points: 10,
    ageGroup: 'admin',
    icon: '💳',
  },
  {
    id: 'marketing-task',
    title: 'Marketing Task',
    category: 'business',
    points: 20,
    ageGroup: 'admin',
    icon: '📢',
  },
  {
    id: 'inventory-check',
    title: 'Inventory Check',
    category: 'business',
    points: 15,
    ageGroup: 'admin',
    icon: '📦',
  },
];
