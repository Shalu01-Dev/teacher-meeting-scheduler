"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import meetingService from "@/services/meeting.service";
import userService from "@/services/user.service";
import { UpdateMeetingPayload, Meeting, MeetingType, MeetingStatus } from "@/types/meeting";
import { User, UserRole } from "@/types/user";
import { getToken } from "@/utils/auth";
import Loader from "@/components/ui/Loader";
import toast from "react-hot-toast";

export default function EditMeetingPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [meeting, setMeeting] = useState<Meeting | null>(null);
  const [formData, setFormData] = useState<UpdateMeetingPayload>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [teachers, setTeachers] = useState<User[]>([]);
  const [candidates, setCandidates] = useState<User[]>([]);
  const [selectedCandidates, setSelectedCandidates] = useState<string[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      router.replace("/login");
      return;
    }
    fetchMeeting();
    fetchUsers();
  }, [id, router]);

  const fetchUsers = async () => {
    try {
      const [teachersRes, candidatesRes] = await Promise.all([
        userService.getUsers(UserRole.TEACHER),
        userService.getUsers(UserRole.CANDIDATE),
      ]);
      setTeachers(teachersRes.data);
      setCandidates(candidatesRes.data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch users.");
    } finally {
      setLoadingUsers(false);
    }
  };

  const fetchMeeting = async () => {
    try {
      const response = await meetingService.getMeetingById(id);
      if (response.success === false) {
        setError(response.message || "Failed to fetch meeting.");
        return;
      }
      setMeeting(response.data);
      setSelectedCandidates(response.data.candidateIds.map((c: any) => c._id || c));
      setFormData({
        title: response.data.title,
        description: response.data.description,
        teacherId: response.data.teacherId?._id || response.data.teacherId,
        candidateIds: response.data.candidateIds.map((c: any) => c._id || c),
        meetingType: response.data.meetingType,
        startTime: response.data.startTime,
        endTime: response.data.endTime,
        meetLink: response.data.meetLink,
        notes: response.data.notes,
        status: response.data.status,
      });
      setError("");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch meeting.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setError("");
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleCandidateToggle = (candidateId: string) => {
    setSelectedCandidates((prev) => {
      if (prev.includes(candidateId)) {
        return prev.filter((id) => id !== candidateId);
      }
      return [...prev, candidateId];
    });
    setFormData((prev) => ({
      ...prev,
      candidateIds: selectedCandidates.includes(candidateId)
        ? selectedCandidates.filter((id) => id !== candidateId)
        : [...selectedCandidates, candidateId],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.title?.trim()) {
      setError("Title is required.");
      return;
    }

    if (formData.startTime && formData.endTime) {
      if (new Date(formData.startTime) >= new Date(formData.endTime)) {
        setError("Start time must be before end time.");
        return;
      }
    }

    try {
      setSubmitting(true);
      await meetingService.updateMeeting(id, formData);
      toast.success("Meeting updated successfully!");
      router.replace("/meetings");
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to update meeting.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || loadingUsers) {
    return <Loader />;
  }

  if (error && !meeting) {
    return (
      <div className="max-w-3xl mx-auto p-8">
        <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-red-600">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">
        Edit Meeting
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Title *
          </label>
          <input
            name="title"
            placeholder="Meeting Title"
            value={formData.title || ""}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
            required
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Description
          </label>
          <textarea
            name="description"
            placeholder="Description"
            value={formData.description || ""}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
            rows={4}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Teacher *
          </label>
          <select
            name="teacherId"
            value={formData.teacherId || ""}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
            required
          >
            {teachers.length === 0 ? (
              <option value="">No teachers available</option>
            ) : (
              teachers.map((teacher) => (
                <option key={teacher._id} value={teacher._id}>
                  {teacher.name}
                </option>
              ))
            )}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Candidates
          </label>
          <div className="space-y-2 max-h-40 overflow-y-auto border border-gray-300 rounded-lg p-3">
            {candidates.length === 0 ? (
              <p className="text-gray-500 text-sm">No candidates available</p>
            ) : (
              candidates.map((candidate) => (
                <label key={candidate._id} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedCandidates.includes(candidate._id)}
                    onChange={() => handleCandidateToggle(candidate._id)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm">{candidate.name}</span>
                </label>
              ))
            )}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Meeting Type *
          </label>
          <select
            name="meetingType"
            value={formData.meetingType || MeetingType.INTERVIEW}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
          >
            <option value={MeetingType.INTERVIEW}>Interview</option>
            <option value={MeetingType.REVIEW}>Review</option>
            <option value={MeetingType.OTHER}>Other</option>
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Start Time *
            </label>
            <input
              name="startTime"
              type="datetime-local"
              value={formData.startTime ? formData.startTime.slice(0, 16) : ""}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              End Time *
            </label>
            <input
              name="endTime"
              type="datetime-local"
              value={formData.endTime ? formData.endTime.slice(0, 16) : ""}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
              required
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Status
          </label>
          <select
            name="status"
            value={formData.status || MeetingStatus.UPCOMING}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
          >
            <option value={MeetingStatus.UPCOMING}>Upcoming</option>
            <option value={MeetingStatus.COMPLETED}>Completed</option>
            <option value={MeetingStatus.CANCELLED}>Cancelled</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Meeting Link
          </label>
          <input
            name="meetLink"
            placeholder="https://meet.google.com/..."
            value={formData.meetLink || ""}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Notes
          </label>
          <textarea
            name="notes"
            placeholder="Additional notes..."
            value={formData.notes || ""}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
            rows={3}
          />
        </div>

        {error && (
          <div className="rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
          >
            {submitting ? "Updating..." : "Update Meeting"}
          </button>

          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-lg border border-gray-300 px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}