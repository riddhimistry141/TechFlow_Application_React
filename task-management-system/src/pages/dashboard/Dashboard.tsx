import { useState, useEffect } from "react";

import { useLoading } from "../../context/LoadingContext";
import DashboardLayout from "../../components/layout/DashboardLayout";
import StatCard from "../../components/dashboard/StatCard";
import {
  FaTasks,
  FaCheckCircle,
  FaHourglassHalf,
  FaSpinner,
} from "react-icons/fa";

//task service and in task card we will use the getTasks function to fetch the tasks
// from the backend and display the total number of tasks, pending tasks and completed
// tasks in the dashboard.
import { getTasks } from "../../services/taskService";
import type { Task } from "../../types/task";

import TaskCard from "../../components/dashboard/TaskCard";
import EmptyState from "../../components/common/EmptyState";

//modal
import CreateTaskModal from "../../components/task/CreateTaskModal";
import EditTaskModal from "../../components/task/EditTaskModal";

import ConfirmDialog from "../../components/common/ConfirmDialog";
import { deleteTask } from "../../services/taskService";
import { updateTaskStatus } from "../../services/taskService";

import { toast } from "react-hot-toast";

import { getTaskTitle } from "../../utils/taskTitleStorage";
import { deleteTaskTitle } from "../../utils/taskTitleStorage";

function Dashboard() {
  const { showLoader, hideLoader } = useLoading();
  //use state to store the tasks and use effect to fetch the tasks from the
  // backend when the component mounts.
  const [tasks, setTasks] = useState<Task[]>([]);

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  // load the tasks from the backend and set the state with the tasks.
  const loadTasks = async () => {
    try {
      showLoader("Loading tasks...");
      //fetch the tasks from the backend and set the state with the tasks.
      const data = await getTasks();
      //update the state with the tasks.
      const updatedTasks = data.map((task) => ({
        ...task,
        title: getTaskTitle(task.id, task.title),
      }));

      setTasks(updatedTasks);
    } catch (error) {
      //handle the error and log it to the console.
      toast.error("Failed to load tasks");
      console.error(error);
    } finally {
      hideLoader();
    }
  };

  //edit
  const handleEditClick = (task: Task) => {
    setSelectedTask(task);
    setShowEditModal(true);
  };

  //delete
  const handleDeleteClick = (task: Task) => {
    setSelectedTask(task);
    setShowDeleteDialog(true);
  };
  //stats card counout update
  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter((task) => task.status === "pending").length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "in-progress",
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "completed",
  ).length;

  //load task when first load or refresh
  useEffect(() => {
    loadTasks();
  }, []);

  const handleDeleteConfirm = async () => {
    if (!selectedTask) return;

    try {
      await deleteTask(selectedTask.id);
      deleteTaskTitle(selectedTask.id);

      toast.success("Task deleted successfully");

      loadTasks();

      setShowDeleteDialog(false);
      setSelectedTask(null);
    } catch (error) {
      toast.error("Failed to delete task");
      console.error(error);
    }
  };

  const handleStatusChange = async (
    task: Task,
    status: "pending" | "in-progress" | "completed",
  ) => {
    try {
      await updateTaskStatus(task.id, status);

      toast.success("Status updated");

      loadTasks();
    } catch (error) {
      toast.error("Failed to update status");
      console.error(error);
    }
  };

  return (
    <DashboardLayout>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <button
          onClick={() => setShowCreateModal(true)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          + New Task
        </button>
      </div>
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Overview</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Tasks"
          value={totalTasks}
          icon={<FaTasks />}
          color="bg-blue-100 text-blue-600"
        />
        <StatCard
          title="Pending Tasks"
          value={pendingTasks}
          icon={<FaHourglassHalf />}
          color="bg-yellow-100 text-yellow-600"
        />

        <StatCard
          title="In-Progress"
          value={inProgressTasks}
          icon={<FaSpinner />}
          color="bg-blue-100 text-blue-600"
        />

        <StatCard
          title="Completed Tasks"
          value={completedTasks}
          icon={<FaCheckCircle />}
          color="bg-green-100 text-green-600"
        />
      </div>

      <h2 className="mt-8 text-2xl font-bold">Tasks</h2>
      {/* tasks show in task card in dashbord  */}
      <div className="mt-8 space-y-4">
        {tasks.length === 0 ? (
          <EmptyState
            title="No Tasks Found"
            description="You have no tasks. Please add some tasks to get started."
          />
        ) : (
          <div className="space-y-4">
            {tasks.map((task) => (
              <TaskCard
                //tasks id is unique so we can use it as key and pass the task to the task card component
                key={task.id}
                // task is the task object that we will pass to the task card component to display the task details.
                task={task}
                //task edit
                onEdit={handleEditClick}
                //task delete
                onDelete={handleDeleteClick}
                //task status change
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}
      </div>

      {/* creat task modal */}
      {showCreateModal && (
        <CreateTaskModal
          onClose={() => setShowCreateModal(false)}
          onTaskCreated={loadTasks}
        />
      )}

      {/* edit task modal */}
      {showEditModal && selectedTask && (
        <EditTaskModal
          task={selectedTask}
          onClose={() => {
            setShowEditModal(false);
            setSelectedTask(null);
          }}
          onTaskUpdated={loadTasks}
        />
      )}

      {/* delete task model */}
      {showDeleteDialog && selectedTask && (
        <ConfirmDialog
          title="Delete Task"
          message={`Are you sure you want to delete "${selectedTask.title}"?`}
          onConfirm={handleDeleteConfirm}
          onCancel={() => {
            setShowDeleteDialog(false);
            setSelectedTask(null);
          }}
        />
      )}
    </DashboardLayout>
  );
}

export default Dashboard;
