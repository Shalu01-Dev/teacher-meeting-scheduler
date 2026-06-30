"use client";

import {
  BellIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";
import { useAppSelector } from "@/redux/hooks";

export default function Navbar() {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <header className="bg-white h-16 shadow flex items-center justify-between px-8">
      <h1 className="text-xl font-semibold">
        Dashboard
      </h1>

      <div className="flex items-center gap-6">
        <BellIcon className="h-6 w-6 cursor-pointer text-gray-600" />

        <div className="flex items-center gap-2">
          <UserCircleIcon className="h-9 w-9 text-gray-600" />

          <div>
            <p className="font-semibold">
              {user?.name || "User"}
            </p>

            <p className="text-sm text-gray-500 capitalize">
              {user?.role || "Guest"}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}