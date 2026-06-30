"use client";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";

import { Meeting } from "@/types/meeting";

interface Props {
  meetings: Meeting[];
  onSelectMeeting: (meeting: Meeting) => void;
}

export default function CalendarView({
  meetings,
  onSelectMeeting,
}: Props) {

  const events = meetings.map((meeting) => ({
  id: meeting._id,
  title: meeting.title,
  start: meeting.startTime,
  end: meeting.endTime,

  backgroundColor:
    meeting.status === "completed"
      ? "#16a34a"
      : meeting.status === "cancelled"
      ? "#dc2626"
      : "#2563eb",

  borderColor:
    meeting.status === "completed"
      ? "#16a34a"
      : meeting.status === "cancelled"
      ? "#dc2626"
      : "#2563eb",

  extendedProps: {
    meeting,
  },
}));


  return (
    <div className="rounded-xl bg-white p-5 shadow">
      <FullCalendar
        plugins={[
          dayGridPlugin,
          timeGridPlugin,
          interactionPlugin,
        ]}
        initialView="dayGridMonth"
        height="80vh"
        headerToolbar={{
          left: "prev,next today",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay",
        }}
        events={events}
        eventClick={(info) => {
          onSelectMeeting(info.event.extendedProps.meeting);
        }}
      />
    </div>
  );
}