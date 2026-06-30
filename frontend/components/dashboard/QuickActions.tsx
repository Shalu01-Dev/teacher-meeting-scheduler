import Link from "next/link";
import {
  PlusIcon,
  CalendarDaysIcon,
  UserGroupIcon,
  ChartBarIcon,
} from "@heroicons/react/24/outline";

interface Action {
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  color: string;
}

const actions: Action[] = [
  {
    title: "Schedule Meeting",
    description: "Create a new meeting",
    icon: PlusIcon,
    href: "/meetings/create",
    color: "bg-blue-500 hover:bg-blue-600",
  },
  {
    title: "View Calendar",
    description: "Check your schedule",
    icon: CalendarDaysIcon,
    href: "/calendar",
    color: "bg-green-500 hover:bg-green-600",
  },
  {
    title: "Manage Users",
    description: "View teachers & candidates",
    icon: UserGroupIcon,
    href: "/teachers",
    color: "bg-purple-500 hover:bg-purple-600",
  },
  {
    title: "View Reports",
    description: "Analytics & insights",
    icon: ChartBarIcon,
    href: "/reports",
    color: "bg-orange-500 hover:bg-orange-600",
  },
];

export default function QuickActions() {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.title}
              href={action.href}
              className="flex flex-col items-center gap-3 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition group"
            >
              <div
                className={`${action.color} text-white p-3 rounded-lg group-hover:scale-110 transition-transform`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <div className="text-center">
                <h3 className="font-medium text-gray-900">{action.title}</h3>
                <p className="text-sm text-gray-500">{action.description}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
