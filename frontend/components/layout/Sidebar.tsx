"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  HomeIcon,
  CalendarDaysIcon,
  ClipboardDocumentListIcon,
  ChartBarIcon,
  UserCircleIcon,
  ArrowLeftStartOnRectangleIcon,
} from "@heroicons/react/24/outline";

const menuItems = [
  {
    name: "Dashboard",
    href: "/",
    icon: HomeIcon,
  },
  {
    name: "Meetings",
    href: "/meetings",
    icon: ClipboardDocumentListIcon,
  },
  {
    name: "Calendar",
    href: "/calendar",
    icon: CalendarDaysIcon,
  },
  {
    name: "Reports",
    href: "/reports",
    icon: ChartBarIcon,
  },
  {
    name: "Profile",
    href: "/profile",
    icon: UserCircleIcon,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-900 text-white flex flex-col justify-between min-h-screen">
      <div>
        <div className="p-6 text-2xl font-bold border-b border-slate-700">
          TMS
        </div>

        <nav className="mt-5 px-3 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                  pathname === item.href
                    ? "bg-blue-600"
                    : "hover:bg-slate-800"
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      <button className="m-4 flex items-center gap-3 rounded-lg bg-red-500 px-4 py-3 hover:bg-red-600">
        <ArrowLeftStartOnRectangleIcon className="h-5 w-5" />
        Logout
      </button>
    </aside>
  );
}