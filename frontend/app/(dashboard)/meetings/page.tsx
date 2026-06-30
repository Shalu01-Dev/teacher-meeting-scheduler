"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import meetingService from "@/services/meeting.service";
import { Meeting, MeetingType, MeetingStatus } from "@/types/meeting";
import { getToken } from "@/utils/auth";
import MeetingTable from "@/components/meetings/MeetingTable";
import DeleteMeetingModal from "@/components/meetings/DeleteMeetingModal";
import Loader from "@/components/ui/Loader";
import EmptyState from "@/components/ui/EmptyState";
import { useAppSelector } from "@/redux/hooks";

export default function MeetingsPage() {
  const user = useAppSelector((state) => state.auth.user);
  const router = useRouter();
  const [meetings, setMeetings] = useState<Meeting[]>([]);
  const [filteredMeetings, setFilteredMeetings] = useState<Meeting[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [meetingToDelete, setMeetingToDelete] = useState<Meeting | null>(null);

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<MeetingType | "all">("all");
  const [filterStatus, setFilterStatus] = useState<MeetingStatus | "all">("all");

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.replace("/login");
      return;
    }
    fetchMeetings();
  }, [router]);

  useEffect(() => {
    filterMeetings();
  }, [meetings, searchTerm, filterType, filterStatus]);

  const canManageMeeting =
    user?.role === "admin" || user?.role === "teacher";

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

  const filterMeetings = () => {
    let filtered = [...meetings];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (meeting) =>
          meeting.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          meeting.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Type filter
    if (filterType !== "all") {
      filtered = filtered.filter((meeting) => meeting.meetingType === filterType);
    }

    // Status filter
    if (filterStatus !== "all") {
      filtered = filtered.filter((meeting) => meeting.status === filterStatus);
    }

    setFilteredMeetings(filtered);
    setCurrentPage(1);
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
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to delete meeting.");
    }
  };

  // Pagination logic
  const totalPages = Math.ceil(filteredMeetings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedMeetings = filteredMeetings.slice(startIndex, startIndex + itemsPerPage);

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
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Meetings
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

      {/* Search and Filters */}
      <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div>
          <input
            type="text"
            placeholder="Search meetings..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as MeetingType | "all")}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
          >
            <option value="all">All Types</option>
            <option value={MeetingType.INTERVIEW}>Interview</option>
            <option value={MeetingType.REVIEW}>Review</option>
            <option value={MeetingType.OTHER}>Other</option>
          </select>
        </div>

        <div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as MeetingStatus | "all")}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
          >
            <option value="all">All Statuses</option>
            <option value={MeetingStatus.UPCOMING}>Upcoming</option>
            <option value={MeetingStatus.COMPLETED}>Completed</option>
            <option value={MeetingStatus.CANCELLED}>Cancelled</option>
          </select>
        </div>
      </div>

      {/* Results count */}
      <div className="mb-4 text-sm text-gray-600">
        Showing {paginatedMeetings.length} of {filteredMeetings.length} meetings
      </div>

      {filteredMeetings.length === 0 ? (
        <EmptyState
          title="No meetings found"
          description={searchTerm || filterType !== "all" || filterStatus !== "all"
            ? "Try adjusting your search or filters."
            : "Create your first meeting to get started."
          }
        />
      ) : (
        <>
          <MeetingTable
            meetings={paginatedMeetings}
            onEdit={handleEdit}
            onDelete={handleDeleteClick}
            canManageMeeting={canManageMeeting}
          />

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-6 flex items-center justify-center gap-2">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="rounded-lg border border-gray-300 px-3 py-2 disabled:opacity-50"
              >
                Previous
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`rounded-lg px-3 py-2 ${
                    currentPage === page
                      ? "bg-blue-600 text-white"
                      : "border border-gray-300"
                  }`}
                >
                  {page}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="rounded-lg border border-gray-300 px-3 py-2 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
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