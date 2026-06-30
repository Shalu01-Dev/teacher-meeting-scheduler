"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import meetingService from "@/services/meeting.service";
import { Meeting } from "@/types/meeting";
import { getToken } from "@/utils/auth";
import Button from "@/components/ui/Button";
import Loader from "@/components/ui/Loader";
import { useAppSelector } from "@/redux/hooks";

export default function ViewMeetingPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const user = useAppSelector((state) => state.auth.user);

const canManageMeeting =
  user?.role === "admin" || user?.role === "teacher";

  const [meeting, setMeeting] = useState<Meeting | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.replace("/login");
      return;
    }
    fetchMeeting();
  }, [id, router]);

  const fetchMeeting = async () => {
    try {
      const response = await meetingService.getMeetingById(id);
      if (response.success === false) {
        setError(response.message || "Failed to fetch meeting.");
        return;
      }
      setMeeting(response.data);
      setError("");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch meeting.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this meeting?")) return;

    try {
      await meetingService.deleteMeeting(id);
      router.push("/meetings");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to delete meeting.");
    }
  };

  if (loading) return <Loader />;

  if (error || !meeting) {
    return (
      <div className="max-w-3xl mx-auto p-8">
        <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-red-600">
          {error || "Meeting not found."}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          {meeting.title}
        </h1>

        <div className="flex gap-3">
  {meeting.meetLink && (
    <Button
      onClick={() => window.open(meeting.meetLink, "_blank")}
    >
      Join Meeting
    </Button>
  )}

  {canManageMeeting && (
    <>
      <Button
        variant="secondary"
        onClick={() => router.push(`/meetings/${id}/edit`)}
      >
        Edit
      </Button>

      <Button
        variant="danger"
        onClick={handleDelete}
      >
        Delete
      </Button>
    </>
  )}
</div>
      </div>

      <div className="space-y-6 rounded-lg border bg-white p-6 shadow-sm">
        <div>
          <h3 className="mb-2 text-sm font-semibold text-gray-500">
            Description
          </h3>
          <p className="text-gray-900">
            {meeting.description || "No description provided."}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <h3 className="mb-2 text-sm font-semibold text-gray-500">
              Start Time
            </h3>
            <p className="text-gray-900">
              {new Date(meeting.startTime).toLocaleString()}
            </p>
          </div>

          <div>
            <h3 className="mb-2 text-sm font-semibold text-gray-500">
              End Time
            </h3>
            <p className="text-gray-900">
              {new Date(meeting.endTime).toLocaleString()}
            </p>
          </div>
        </div>

        <div>
          <h3 className="mb-2 text-sm font-semibold text-gray-500">
            Teacher
          </h3>
          <p className="text-gray-900">
            {meeting.teacherId?.name}
          </p>
        </div>

        <div>
          <h3 className="mb-2 text-sm font-semibold text-gray-500">
            Candidates ({meeting.candidateIds.length})
          </h3>
          <div className="space-y-1">
            {meeting.candidateIds.map((candidate) => (
              <p key={candidate._id} className="text-gray-900">
                {candidate.name}
              </p>
            ))}
            {meeting.candidateIds.length === 0 && (
              <p className="text-gray-500">No candidates assigned.</p>
            )}
          </div>
        </div>

        <div>
          <h3 className="mb-2 text-sm font-semibold text-gray-500">
            Meeting Type
          </h3>
          <p className="text-gray-900 capitalize">
            {meeting.meetingType}
          </p>
        </div>

        <div>
          <h3 className="mb-2 text-sm font-semibold text-gray-500">
            Status
          </h3>
          <span className={`inline-block rounded-full px-3 py-1 text-sm font-medium ${
            meeting.status === "upcoming"
              ? "bg-green-100 text-green-800"
              : meeting.status === "completed"
              ? "bg-blue-100 text-blue-800"
              : "bg-red-100 text-red-800"
          }`}>
            {meeting.status}
          </span>
        </div>

        {meeting.meetLink && (
          <div>
            <h3 className="mb-2 text-sm font-semibold text-gray-500">
              Meeting Link
            </h3>
            <Button
              onClick={() => window.open(meeting.meetLink, "_blank")}
            >
              Join Meeting
            </Button>
          </div>
        )}

        {meeting.notes && (
          <div>
            <h3 className="mb-2 text-sm font-semibold text-gray-500">
              Notes
            </h3>
            <p className="text-gray-900 whitespace-pre-wrap">
              {meeting.notes}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
