
import { FaInbox } from "react-icons/fa";

type EmptyStateProps = {
  title: string;
  description: string;
};

// Generic empty state UI displayed when no tasks or data are available.
function EmptyState({ title, description }: EmptyStateProps) {

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-gray-300 bg-white p-10 text-center shadow">
        <div className="text-6xl"><FaInbox /></div>
        <div className="mt-4 text-2xl font-bold">
            {title}
        </div>
        <div className="mt-2 text-gray-600">
            {description}
        </div>
    </div>
  )
}

export default EmptyState