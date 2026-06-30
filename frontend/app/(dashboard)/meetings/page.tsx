"use client";

import { useEffect, useState } from "react";
import { getMeetings } from "@/services/meeting.service";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function MeetingsPage() {
  const [meetings, setMeetings] = useState<any[]>([]);

  useEffect(() => {
    fetchMeetings();
  }, []);

  async function fetchMeetings() {
    try {
      const response = await getMeetings();
      setMeetings(response.data);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div>
      <div className="mb-6 flex justify-between">
        <h1 className="text-3xl font-bold">
          Meetings
        </h1>

        <Button>Create Meeting</Button>
      </div>

      <Card>
        <table className="w-full">
          <thead>
            <tr>
              <th className="p-3">Title</th>
              <th className="p-3">Date</th>
              <th className="p-3">Type</th>
            </tr>
          </thead>

          <tbody>
            {meetings.map((meeting) => (
              <tr key={meeting._id}>
                <td className="p-3">
                  {meeting.title}
                </td>

                <td className="p-3">
                  {meeting.date}
                </td>

                <td className="p-3">
                  {meeting.meetingType}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}