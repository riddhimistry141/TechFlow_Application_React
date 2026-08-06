import api from "../api/axios";
import type { Task, CreateTaskRequest } from "../types/task";

// Task service wrappers abstract API calls so components stay focused on UI.
export const createTask = async (
  task: CreateTaskRequest
): Promise<Task> => {
  const response = await api.post<Task>("/tasks", task);
  return response.data;
};

export const getTasks = async (): Promise<Task[]> => {
  const response = await api.get<Task[]>("/tasks");
  return response.data;
};

export const updateTask = async (
  id: string,
  task: {
    description: string;
    priority: "low" | "medium" | "high";
  }
): Promise<Task> => {
  const response = await api.patch<Task>(
    `/tasks/${id}`,
    task
  );

  return response.data;
};

export const deleteTask = async (
  id: string
): Promise<void> => {
  await api.delete(`/tasks/${id}`);
};

export const updateTaskStatus = async (
  id: string,
  status: "pending" | "in-progress" | "completed"
): Promise<Task> => {
  const response = await api.patch<Task>(
    `/tasks/${id}/status`,
    {
      status,
    }
  );

  return response.data;
};
