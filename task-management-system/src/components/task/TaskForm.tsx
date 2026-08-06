import { useForm } from "react-hook-form";
import Input from "../common/Input";
import Button from "../common/Button";
import type { CreateTaskRequest } from "../../types/task";
//import { saveToken } from "../../utils/token";



// TaskForm is a reusable form used for both creating and editing tasks.
// It handles validation, shows errors, and passes form values back to the parent.
type TaskFormProps = {
  // onSubmit function that will be called when the form is submitted
  onSubmit: (data: CreateTaskRequest) => void;
  defaultValues?: CreateTaskRequest; // optional default values for the form
  submitButtonText?: string; // optional text for the submit button
  disabledTitle?: boolean; // optional flag to disable the title input field
};

function TaskForm({ onSubmit, defaultValues, disabledTitle, submitButtonText }: TaskFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors,isDirty },
  } = useForm<CreateTaskRequest>({
    defaultValues,
  });




  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <label htmlFor="task-title" className="block text-sm font-medium text-gray-700">
        Task Title
      </label>
      <Input
        id="task-title"
        type="text"
        placeholder="Enter task title"
        disabled={disabledTitle}
        {...register("title", {
          required: "Title is required",
          minLength: {
            value: 3,
            message: "Title must be at least 3 characters",
          },
        })}
      />
      {errors.title && (
        <p className="text-sm text-red-500">{errors.title.message}</p>
      )}

      <label htmlFor="task-description" className="block text-sm font-medium text-gray-700">
        Description
      </label>
      <textarea
        rows={4}
        id="task-description"
        className="w-full border border-gray-300 rounded-md shadow-sm p-3 mb-0"
        placeholder="Enter the Description"
        {...register("description", {
          required: "Description is required",
        })}
      />
      {errors.description && (
        <p className="text-sm text-red-500">
          {errors.description.message}
        </p>
      )}

      <label htmlFor="task-priority" className="block text-sm font-medium text-gray-700">
        Priority
      </label>
      <select
        id="task-priority"
        className="w-full border border-gray-300 rounded-md p-3 mb-1"
        defaultValue=""
        {...register("priority", {
          required: "Priority is required",
        })}
      >
        <option value="" disabled>
          Select priority
        </option>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      {errors.priority && (
        <p className="text-sm text-red-500">
            {errors.priority.message}
        </p>
      )
      }
      <Button
        type = "submit"
        title={submitButtonText || "Create Task"}
        variant="primary"
        disabled={!isDirty}
      />
      
    </form>
  );
}

export default TaskForm;
