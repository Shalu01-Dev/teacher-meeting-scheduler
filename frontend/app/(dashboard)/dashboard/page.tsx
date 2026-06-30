"use client";

import { useEffect, useState } from "react";
import meetingService from "@/services/meeting.service";
import { Meeting } from "@/types/meeting";

export default function DashboardPage() {
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMeetings();
  }, []);

  const fetchMeetings = async () => {
    try {
      const response = await meetingService.getMeetings();
      setMeetings(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">

      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Meetings
        </h1>

        <button className="rounded-lg bg-blue-600 px-4 py-2 text-white">
          + New Meeting
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : meetings.length === 0 ? (
        <div className="rounded-lg border bg-white p-8 text-center">
          No meetings found.
        </div>
      ) : (
        <div className="space-y-4">
          {meetings.map((meeting) => (
            <div
              key={meeting._id}
              className="rounded-lg border bg-white p-4 shadow-sm"
            >
              <h2 className="text-lg font-semibold">
                {meeting.title}
              </h2>

              <p className="text-gray-600">
                {meeting.description}
              </p>

              <div className="mt-3 text-sm text-gray-500">
                Teacher: {meeting.teacherId?.name}
              </div>

              <div className="text-sm text-gray-500">
                Candidates: {meeting.candidateIds.length}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}