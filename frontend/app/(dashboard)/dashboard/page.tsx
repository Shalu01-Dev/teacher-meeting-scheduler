"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import meetingService from "@/services/meeting.service";
import { Meeting } from "@/types/meeting";
import { getToken } from "@/utils/auth";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import { useAppSelector } from "@/redux/hooks";

export default function DashboardPage() {
  const router = useRouter();
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const user = useAppSelector((state) => state.auth.user);
  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.replace("/login");
      return;
    }
    fetchMeetings();
  }, [router]);

  const fetchMeetings = async () => {
    try {
      const response = await meetingService.getMeetings();
      setMeetings(response.data);
      setError("");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch meetings.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  if (error) {
    return (
      <div className="p-8">
        <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-red-600">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>

        {user?.role !== "candidate" && (
            <button
                onClick={() => router.push("/meetings/create")}
                className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
            >
                + New Meeting
            </button>
            )}
      </div>

      {meetings.length === 0 ? (
        <EmptyState
          title="No meetings found"
          description="Create your first meeting to get started."
        />
      ) : (
        <div className="space-y-4">
          {meetings.map((meeting) => (
            <div
              key={meeting._id}
              className="cursor-pointer rounded-lg border bg-white p-4 shadow-sm transition hover:shadow-md"
              onClick={() => router.push(`/meetings/${meeting._id}`)}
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

              <div className="mt-2 text-sm text-gray-500">
                {new Date(meeting.startTime).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}