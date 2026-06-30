"use client";

import { ToolbarProps, Navigate, Views } from "react-big-calendar";

export default function CalendarToolbar<TEvent extends object>({
  label,
  onNavigate,
  onView,
  view,
}: ToolbarProps<TEvent>) {
  return (
    <div className="mb-4 flex flex-col gap-4 rounded-lg border bg-white p-4 shadow-sm md:flex-row md:items-center md:justify-between">
      {/* Navigation */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onNavigate(Navigate.TODAY)}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Today
        </button>

        <button
          onClick={() => onNavigate(Navigate.PREVIOUS)}
          className="rounded-lg border px-4 py-2 hover:bg-gray-100"
        >
          ←
        </button>

        <button
          onClick={() => onNavigate(Navigate.NEXT)}
          className="rounded-lg border px-4 py-2 hover:bg-gray-100"
        >
          →
        </button>
      </div>

      {/* Current Month */}
      <h2 className="text-xl font-semibold text-gray-800">
        {label}
      </h2>

      {/* Views */}
      <div className="flex gap-2">
        {Object.values(Views).map((viewName) => (
            <button
            key={viewName}
            onClick={() => onView(viewName)}
            className={`rounded-lg px-4 py-2 capitalize transition ${
                view === viewName
                ? "bg-blue-600 text-white"
                : "border hover:bg-gray-100"
            }`}
            >
            {viewName}
            </button>
        ))}
        </div>
    </div>
  );
}