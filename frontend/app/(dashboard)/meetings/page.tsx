"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import meetingService from "@/services/meeting.service";
import { Meeting } from "@/types/meeting";
import { getToken } from "@/utils/auth";
import MeetingTable from "@/components/meetings/MeetingTable";
import DeleteMeetingModal from "@/components/meetings/DeleteMeetingModal";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";

export default function MeetingsPage() {
  const router = useRouter();
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [meetingToDelete, setMeetingToDelete] = useState<Meeting | null>(null);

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
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (id: string) => {
    router.push(`/meetings/${id}/edit`);
  };

  const handleDeleteClick = (id: string) => {
    const meeting = meetings.find((m) => m._id === id);
    if (meeting) {
      setMeetingToDelete(meeting);
      setDeleteModalOpen(true);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!meetingToDelete) return;

    try {
      await meetingService.deleteMeeting(meetingToDelete._id);
      setMeetings(meetings.filter((m) => m._id !== meetingToDelete._id));
      setDeleteModalOpen(false);
      setMeetingToDelete(null);
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="p-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Meetings
        </h1>

        <button
          onClick={() => router.push("/meetings/create")}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white font-semibold hover:bg-blue-700 transition"
        >
          + New Meeting
        </button>
      </div>

      {meetings.length === 0 ? (
        <EmptyState
          title="No meetings found"
          description="Create your first meeting to get started."
        />
      ) : (
        <MeetingTable
          meetings={meetings}
          onEdit={handleEdit}
          onDelete={handleDeleteClick}
        />
      )}

      <DeleteMeetingModal
        isOpen={deleteModalOpen}
        onClose={() => {
          setDeleteModalOpen(false);
          setMeetingToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
        meetingTitle={meetingToDelete?.title || ""}
      />
    </div>
  );
}