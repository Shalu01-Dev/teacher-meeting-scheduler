import { ClockIcon, UserIcon } from "@heroicons/react/24/outline";

interface Meeting {
  id: string;
  title: string;
  date: string;
  time: string;
  status: "completed" | "cancelled" | "upcoming";
  attendee?: string;
}

interface RecentMeetingsProps {
  meetings?: Meeting[];
}

export default function RecentMeetings({
  meetings = [],
}: RecentMeetingsProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      case "upcoming":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-lg font-semibold mb-4">Recent Meetings</h2>
      
      {meetings.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No recent meetings</p>
      ) : (
        <div className="space-y-4">
          {meetings.map((meeting) => (
            <div
              key={meeting.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
            >
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">{meeting.title}</h3>
                <div className="flex items-center gap-4 mt-1 text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <ClockIcon className="h-4 w-4" />
                    {meeting.date} at {meeting.time}
                  </div>
                  {meeting.attendee && (
                    <div className="flex items-center gap-1">
                      <UserIcon className="h-4 w-4" />
                      {meeting.attendee}
                    </div>
                  )}
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(
                  meeting.status
                )}`}
              >
                {meeting.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
