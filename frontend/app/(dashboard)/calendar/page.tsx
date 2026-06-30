"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import meetingService from "@/services/meeting.service";
import CalendarView from "@/components/calendar/CalendarView";
import Loader from "@/components/ui/Loader";

import { Meeting } from "@/types/meeting";

export default function CalendarPage() {
  const router = useRouter();

  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMeetings();
  }, []);

  const fetchMeetings = async () => {
    try {
      const response = await meetingService.getMeetings();
      setMeetings(response.data);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="p-8">
      <h1 className="mb-6 text-3xl font-bold">
        Calendar
      </h1>

      <CalendarView
        meetings={meetings}
        onSelectMeeting={(meeting) =>
          router.push(`/meetings/${meeting._id}`)
        }
      />
    </div>
  );
}