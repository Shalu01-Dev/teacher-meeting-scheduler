import { CalendarIcon, ClockIcon, UserIcon } from "@heroicons/react/24/outline";

interface Meeting {
  id: string;
  title: string;
  date: string;
  time: string;
  duration: string;
  attendee?: string;
}

interface UpcomingMeetingsProps {
  meetings?: Meeting[];
}

export default function UpcomingMeetings({
  meetings = [],
}: UpcomingMeetingsProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-lg font-semibold mb-4">Upcoming Meetings</h2>
      
      {meetings.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No upcoming meetings</p>
      ) : (
        <div className="space-y-4">
          {meetings.map((meeting) => (
            <div
              key={meeting.id}
              className="flex items-center gap-4 p-4 bg-blue-50 rounded-lg border-l-4 border-blue-600 hover:bg-blue-100 transition"
            >
              <div className="flex-shrink-0">
                <div className="bg-blue-600 text-white rounded-lg p-3 text-center min-w-[60px]">
                  <p className="text-xs font-medium uppercase">
                    {new Date(meeting.date).toLocaleDateString("en-US", {
                      month: "short",
                    })}
                  </p>
                  <p className="text-xl font-bold">
                    {new Date(meeting.date).getDate()}
                  </p>
                </div>
              </div>
              
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">{meeting.title}</h3>
                <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <ClockIcon className="h-4 w-4" />
                    {meeting.time} ({meeting.duration})
                  </div>
                  {meeting.attendee && (
                    <div className="flex items-center gap-1">
                      <UserIcon className="h-4 w-4" />
                      {meeting.attendee}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
