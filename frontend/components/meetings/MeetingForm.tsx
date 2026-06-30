"use client";

import { useForm } from "react-hook-form";
import { IMeeting } from "@/types/meeting";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

interface Props {
  onSubmit: (data: IMeeting) => void;
}

export default function MeetingForm({ onSubmit }: Props) {
  const { register, handleSubmit } = useForm<IMeeting>();

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-5"
    >
      <Input
        label="Meeting Title"
        {...register("title")}
      />

      <Input
        label="Description"
        {...register("description")}
      />

      <div>
        <label className="block mb-2">
          Meeting Type
        </label>

        <select
          {...register("meetingType")}
          className="w-full border rounded-lg p-3"
        >
          <option>Interview</option>
          <option>Technical Assessment</option>
          <option>Training</option>
          <option>Classroom</option>
          <option>Mentorship</option>
          <option>Mock Interview</option>
          <option>Group Discussion</option>
        </select>
      </div>

      <Input
        label="Date"
        type="date"
        {...register("date")}
      />

      <Input
        label="Start Time"
        type="time"
        {...register("startTime")}
      />

      <Input
        label="End Time"
        type="time"
        {...register("endTime")}
      />

      <Input
        label="Notes"
        {...register("notes")}
      />

      <Button type="submit">
        Create Meeting
      </Button>
    </form>
  );
}