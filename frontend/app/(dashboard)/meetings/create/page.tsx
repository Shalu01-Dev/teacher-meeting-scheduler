"use client";

import { useRouter } from "next/navigation";
import MeetingForm from "@/components/meetings/MeetingForm";
import { createMeeting } from "@/services/meeting.service";
import { IMeeting } from "@/types/meeting";

export default function CreateMeetingPage() {
  const router = useRouter();

  const handleCreateMeeting = async (
    data: IMeeting
  ) => {
    try {
      await createMeeting(data);

      alert("Meeting Created Successfully");

      router.push("/meetings");
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="max-w-3xl">
      <h1 className="text-3xl font-bold mb-6">
        Create Meeting
      </h1>

      <MeetingForm
        onSubmit={handleCreateMeeting}
      />
    </div>
  );
}