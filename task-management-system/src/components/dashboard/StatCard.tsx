//import icon, { type IconType } from "react-icons"
//import type { ReactNode } from "react";

type StatCardProps = {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
};

// Displays a single statistic card on the dashboard with an icon and value.
function StatCard({ title, value, icon, color }: StatCardProps) {
    return (
        <div className="rounded-xl bg-white p-6 shadow-md">
            <h3 className="text-sm text-gray-500">
                {title}
            </h3>
            <p className=" mt-2 text-3xl font-bold">{value}</p>
            <div className={`rounded-full p-4 ${color}`}>
                {icon}
            </div>
        </div>

    );
}

export default StatCard;