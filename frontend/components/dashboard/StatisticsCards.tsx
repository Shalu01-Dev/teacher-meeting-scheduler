import {
  CalendarDaysIcon,
  CheckCircleIcon,
  ClockIcon,
  XCircleIcon,
} from "@heroicons/react/24/outline";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  bgColor: string;
}

function StatCard({ title, value, icon: Icon, color, bgColor }: StatCardProps) {
  return (
    <div className={`${bgColor} rounded-xl p-6 shadow-sm`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className={`text-3xl font-bold ${color} mt-2`}>{value}</p>
        </div>
        <Icon className={`h-10 w-10 ${color} opacity-80`} />
      </div>
    </div>
  );
}

interface StatisticsCardsProps {
  upcomingMeetings?: number;
  completedMeetings?: number;
  attendanceRate?: string;
  cancelledMeetings?: number;
}

export default function StatisticsCards({
  upcomingMeetings = 0,
  completedMeetings = 0,
  attendanceRate = "0%",
  cancelledMeetings = 0,
}: StatisticsCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      <StatCard
        title="Upcoming Meetings"
        value={upcomingMeetings}
        icon={CalendarDaysIcon}
        color="text-blue-600"
        bgColor="bg-blue-50"
      />
      <StatCard
        title="Completed Meetings"
        value={completedMeetings}
        icon={CheckCircleIcon}
        color="text-green-600"
        bgColor="bg-green-50"
      />
      <StatCard
        title="Attendance Rate"
        value={attendanceRate}
        icon={ClockIcon}
        color="text-yellow-600"
        bgColor="bg-yellow-50"
      />
      <StatCard
        title="Cancelled Meetings"
        value={cancelledMeetings}
        icon={XCircleIcon}
        color="text-red-600"
        bgColor="bg-red-50"
      />
    </div>
  );
}
