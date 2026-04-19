export interface Reminder {
  time: string; // HH:mm format
  frequency: 'once' | 'daily' | 'weekly';
}

export interface Routine {
  id: string;
  title: string;
  completed: boolean;
  isPriority: boolean;
  createdAt: number;
  reminder?: Reminder;
}

export interface Resource {
  id: string;
  title: string;
  url: string;
  category: string;
  createdAt: number;
}

export interface Settings {
  soundEnabled: boolean;
  animationsEnabled: boolean;
  theme: 'light' | 'dark';
}
