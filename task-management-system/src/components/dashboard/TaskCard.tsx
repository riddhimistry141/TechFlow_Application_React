import type { Task } from "../../types/task";

// TaskCard displays an individual task item with edit/delete actions and status selection.
type TaskCardProps = {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onStatusChange: (
    task: Task,
    status: "pending" | "in-progress" | "completed",
  ) => void;
};
function TaskCard({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) {
  const priorityColors = {
    high: "bg-red-100 text-red-700",
    medium: "bg-yellow-100 text-yellow-700",
    low: "bg-green-100 text-green-700",
  };
  const statusColors = {
    pending: "bg-red-100 text-red-700",
    "in-progress": "bg-blue-100 text-blue-700",
    completed: "bg-green-100 text-green-700",
  };

  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm transition duration-200 hover:shadow-lg">
      <h3 className="text-lg font-semibold">{task.title}</h3>
      <p className="mt-2 text-gray-600">{task.description}</p>

      <div className="mt-4 flex justify-between text-sm">
        <span className={`rounded px-3 py-1 ${priorityColors[task.priority]}`}>
          {task.priority}
        </span>

        <select
          aria-label={`Change status for ${task.title}`}
          value={task.status}
          onChange={(e) =>
            onStatusChange(
              task,
              e.target.value as "pending" | "in-progress" | "completed",
            )
          }
          className={`rounded border px-2 py-1 ${statusColors[task.status]} `}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="mt-4 flex justify-end gap-2">
        <button
          type="button"
          aria-label={`Edit ${task.title}`}
          onClick={() => onEdit(task)}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          ✏
        </button>

        <button
          type="button"
          aria-label={`Delete ${task.title}`}
          onClick={() => onDelete(task)}
          className="rounded bg-red-600 px-4 py-2 text-white hover:bg-red-700"
        >
          🗑
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
