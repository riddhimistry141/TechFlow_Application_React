// Task type definitions used throughout the task management UI and services.
export interface Task {
  id: string;
  authId: string;
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  status: "pending" | "in-progress" | "completed";
}

export interface CreateTaskRequest {
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
}

export interface UpdateTaskRequest {
  description: string;
  priority: "low" | "medium" | "high";
}

export interface UpdateTaskStatusRequest {
  status: "pending" | "in-progress" | "completed";
}