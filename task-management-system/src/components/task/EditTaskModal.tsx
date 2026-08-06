import toast from "react-hot-toast";

import TaskForm from "./TaskForm";

import { updateTask } from "../../services/taskService";
import { saveTaskTitle } from "../../utils/taskTitleStorage";
import { useLoading } from "../../context/LoadingContext";

import type { Task, CreateTaskRequest } from "../../types/task";
//import { useForm } from "react-hook-form";

// EditTaskModal allows editing an existing task and submits changes to the API.
type EditTaskModalProps = {
  task: Task;
  onClose: () => void;
  onTaskUpdated: () => void;
};

function EditTaskModal({ task, onClose, onTaskUpdated }: EditTaskModalProps) {
  const { showLoader, hideLoader } = useLoading();
  /*const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateTaskRequest>({
    defaultValues: {
      title: task.title,
      description: task.description,
      priority: task.priority,
    },
  });*/
  const handleUpdateTask = async (data: CreateTaskRequest) => {
    const hasChanges =
      data.title !== task.title ||
      data.description !== task.description ||
      data.priority !== task.priority;

    if (!hasChanges) {
      toast("No changes detected.");
      return;
    }

    try {
      // Show loader while saving edits.
      showLoader("Updating task...");
      // Persist title locally for immediate display.
      saveTaskTitle(task.id, data.title);
      // Send updated task fields to the backend.
      await updateTask(task.id, {
        //title:data.title,
        description: data.description,
        priority: data.priority,
      });

      toast.success("Task updated successfully");
      onTaskUpdated();
      onClose();
    } catch (error) {
      toast.error("Failed to update task");
      console.error(error);
    } finally {
      hideLoader();
    }
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Edit Task</h2>

          <button
            onClick={onClose}
            className="text-2xl text-gray-500 hover:text-red-500"
          >
            ×
          </button>
        </div>

        <TaskForm
          onSubmit={handleUpdateTask}
          defaultValues={{
            title: task.title,
            description: task.description,
            priority: task.priority,
          }}
          submitButtonText="Update Task"
          //disabledTitle={true}
        />
      </div>
    </div>
  );
}

export default EditTaskModal;
