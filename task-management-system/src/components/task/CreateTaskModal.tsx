import TaskForm from "./TaskForm";
import { createTask } from "../../services/taskService";
import type { CreateTaskRequest } from "../../types/task";
import toast from "react-hot-toast";
import { useLoading } from "../../context/LoadingContext";

// CreateTaskModal renders a modal dialog for creating a new task.
type CreateTaskModalProps = {
  onClose: () => void;
  onTaskCreated: () => void;
};

function CreateTaskModal({
  onClose,
  onTaskCreated,
}: CreateTaskModalProps) {
  const { showLoader, hideLoader } = useLoading();

  const handleCreateTask = async (data: CreateTaskRequest) => {
    try {
      // Show a loader while the API request is in flight.
      showLoader("Creating task...");

      // Persist the new task to the backend.
      await createTask(data);

      toast.success("Task created successfully");

      // Refresh the task list in the parent and close the modal.
      onTaskCreated();
      onClose();
    } catch (error) {
      toast.error("Failed to create task");
      console.error(error);
    } finally {
      hideLoader();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            Create Task
          </h2>

          <button
            onClick={onClose}
            className="text-2xl text-gray-500 hover:text-red-500"
          >
            ×
          </button>
        </div>

        <TaskForm onSubmit={handleCreateTask} />
      </div>
    </div>
  );
}

export default CreateTaskModal;