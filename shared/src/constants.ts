// `as const` makes these readonly literal tuples, so TS knows the exact values
// (e.g. type Priority = 'P0' | 'P1' | 'P2' | 'P3') instead of plain string[].

export const PRIORITIES = ['P0', 'P1', 'P2', 'P3'] as const;
export type Priority = (typeof PRIORITIES)[number];

export const TASK_STATUSES = ['todo', 'in_progress', 'done'] as const;
export type TaskStatus = (typeof TASK_STATUSES)[number];

export const ENERGY_LEVELS = ['low', 'medium', 'high'] as const;
export type EnergyLevel = (typeof ENERGY_LEVELS)[number];

export const RECURRENCES = ['daily', 'weekly', 'monthly'] as const;
export type Recurrence = (typeof RECURRENCES)[number];

// Seeded for every new user in Phase 2; users can add/rename/delete their own.
export const DEFAULT_CATEGORIES = [
  { name: 'Work', color: '#2563eb', icon: 'briefcase' },
  { name: 'Personal', color: '#7c3aed', icon: 'user' },
  { name: 'Health & Fitness', color: '#16a34a', icon: 'heart' },
  { name: 'Home & Cleaning', color: '#d97706', icon: 'home' },
  { name: 'Errands & Shopping', color: '#db2777', icon: 'cart' },
  { name: 'Finance', color: '#0891b2', icon: 'wallet' },
  { name: 'Learning', color: '#4f46e5', icon: 'book' },
  { name: 'Social & Family', color: '#e11d48', icon: 'users' },
] as const;
