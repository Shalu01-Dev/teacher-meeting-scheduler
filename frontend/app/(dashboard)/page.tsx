"use client";

import StatisticsCards from "../../components/dashboard/StatisticsCards";
import RecentMeetings from "../../components/dashboard/RecentMeetings";
import UpcomingMeetings from "../../components/dashboard/UpcomingMeetings";
import QuickActions from "../../components/dashboard/QuickActions";
import { useAppSelector } from "@/redux/hooks";

export default function DashboardPage() {
  const user = useAppSelector((state) => state.auth.user);

  const recentMeetings = [
    {
      id: "1",
      title: "Mathematics Review",
      date: "2024-01-15",
      time: "10:00 AM",
      status: "completed" as const,
      attendee: "John Doe",
    },
    {
      id: "2",
      title: "Physics Discussion",
      date: "2024-01-14",
      time: "2:00 PM",
      status: "cancelled" as const,
      attendee: "Jane Smith",
    },
    {
      id: "3",
      title: "Chemistry Lab",
      date: "2024-01-13",
      time: "11:30 AM",
      status: "completed" as const,
      attendee: "Bob Johnson",
    },
  ];

  const upcomingMeetings = [
    {
      id: "1",
      title: "Biology Tutorial",
      date: "2024-01-20",
      time: "9:00 AM",
      duration: "1 hour",
      attendee: "Alice Williams",
    },
    {
      id: "2",
      title: "English Literature",
      date: "2024-01-21",
      time: "3:00 PM",
      duration: "45 mins",
      attendee: "Charlie Brown",
    },
  ];

  const getDashboardTitle = () => {
    switch (user?.role) {
      case "teacher":
        return "Teacher Dashboard";
      case "candidate":
        return "Candidate Dashboard";
      case "admin":
        return "Admin Dashboard";
      default:
        return "Dashboard";
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">{getDashboardTitle()}</h1>

      {user?.role === "admin" && (
        <StatisticsCards
          upcomingMeetings={12}
          completedMeetings={48}
          attendanceRate="92%"
          cancelledMeetings={3}
        />
      )}

      {user?.role === "teacher" && (
        <StatisticsCards
          upcomingMeetings={8}
          completedMeetings={32}
          attendanceRate="95%"
          cancelledMeetings={2}
        />
      )}

      {user?.role === "candidate" && (
        <StatisticsCards
          upcomingMeetings={3}
          completedMeetings={5}
          attendanceRate="88%"
          cancelledMeetings={0}
        />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <UpcomingMeetings meetings={upcomingMeetings} />
        <RecentMeetings meetings={recentMeetings} />
      </div>

      <div className="mt-6">
        <QuickActions />
      </div>
    </div>
  );
}