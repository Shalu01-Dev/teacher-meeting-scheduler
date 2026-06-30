"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import meetingService from "@/services/meeting.service";
import { CreateMeetingPayload, MeetingType } from "@/types/meeting";
import { getUser } from "@/utils/auth";

export default function CreateMeetingPage() {
  const router = useRouter();
  const user = getUser();

  const [formData, setFormData] = useState<CreateMeetingPayload>({
    title: "",
    description: "",
    teacherId: user?._id || "",
    candidateIds: [],
    meetingType: MeetingType.INTERVIEW,
    startTime: "",
    endTime: "",
    meetLink: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setError("");
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.title.trim()) {
      setError("Title is required.");
      return;
    }

    if (!formData.startTime || !formData.endTime) {
      setError("Start time and end time are required.");
      return;
    }

    if (new Date(formData.startTime) >= new Date(formData.endTime)) {
      setError("Start time must be before end time.");
      return;
    }

    try {
      setLoading(true);
      await meetingService.createMeeting(formData);
      router.push("/meetings");
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to create meeting.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-8">
        Create Meeting
      </h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Title *
          </label>
          <input
            name="title"
            placeholder="Meeting Title"
            value={formData.title}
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
            value={formData.description}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
            rows={4}
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Meeting Type *
          </label>
          <select
            name="meetingType"
            value={formData.meetingType}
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
              value={formData.startTime}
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
              value={formData.endTime}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 p-3 focus:border-blue-500 focus:outline-none"
              required
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700">
            Meeting Link
          </label>
          <input
            name="meetLink"
            placeholder="https://meet.google.com/..."
            value={formData.meetLink}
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
            value={formData.notes}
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
            disabled={loading}
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create Meeting"}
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