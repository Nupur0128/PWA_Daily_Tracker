export type Task = {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
  dueDate?: string;
  duration?: number; // Number of days to repeat the task
  dailyCompletions: { [date: string]: boolean }; // Track completion for each day
  startDate: string; // When the task starts
  endDate: string; // When the task ends (startDate + duration)
};

export type PerformanceData = {
  totalTasks: number;
  completedTasks: number;
  percentage: number;
};

export type CalendarDay = {
  date: string;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  tasks: Task[];
};