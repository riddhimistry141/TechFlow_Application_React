// Local persistence helper for storing edited task titles in browser storage.
const STORAGE_KEY = "taskTitles";

export const getStoredTitles = (): Record<string, string> => {
  const data = localStorage.getItem(STORAGE_KEY);

  if (!data) return {};

  return JSON.parse(data);
};

export const saveTaskTitle = (
  taskId: string,
  title: string,
) => {
  const titles = getStoredTitles();

  titles[taskId] = title;

  // Save the updated titles map back to local storage.
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(titles),
  );
};

export const getTaskTitle = (
  taskId: string,
  defaultTitle: string,
) => {
  const titles = getStoredTitles();

  return titles[taskId] || defaultTitle;
};

export const deleteTaskTitle = (taskId: string) => {
  const titles = getStoredTitles();

  delete titles[taskId];

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(titles),
  );
};