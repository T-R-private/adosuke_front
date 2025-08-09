export type TaskStatus = "todo" | "in-progress" | "completed";

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
  incompleteReason?: string;
  progress?: number; // 0-100
  reminderTimes: string[]; // ["09:00", "12:00", "18:00"]
}

export interface TaskFormData {
  title: string;
  description?: string;
  reminderTimes: string[];
}

export interface TaskCompletionData {
  taskId: string;
  status: TaskStatus;
  comment?: string;
  progress?: number;
  reminderTimes?: string[];
}

export interface NotificationSettings {
  enabled: boolean;
  reminderTimes: string[];
  soundEnabled: boolean;
}
