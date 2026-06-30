import { Meeting } from "@/types/meeting";
import Button from "@/components/ui/Button";
import { useRouter } from "next/navigation";
interface MeetingRowProps {
  meeting: Meeting;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
  canManageMeeting: boolean;
}

export default function MeetingRow({
  meeting,
  onEdit,
  onDelete,
  canManageMeeting,
}: MeetingRowProps) {
  const router = useRouter();
  return (
    <tr className="hover:bg-gray-50">
      <td className="px-4 py-3">
        <div className="font-medium text-gray-900">
          {meeting.title}
        </div>
        <div className="text-sm text-gray-500">
          {meeting.description}
        </div>
      </td>

      <td className="px-4 py-3 text-sm text-gray-600">
        {new Date(meeting.startTime).toLocaleString()}
      </td>

      <td className="px-4 py-3 text-sm text-gray-600">
        {new Date(meeting.endTime).toLocaleString()}
      </td>

      <td className="px-4 py-3 text-sm text-gray-600">
        {meeting.teacherId?.name}
      </td>

      <td className="px-4 py-3 text-sm text-gray-600">
        {meeting.candidateIds.length}
      </td>

      
      <td className="px-4 py-3">
        <div className="flex gap-2">
          {/* Everyone can view */}
          <button
            onClick={() => router.push(`/meetings/${meeting._id}`)}
            className="rounded bg-blue-100 px-3 py-1 text-blue-700 hover:bg-blue-200"
          >
            View
          </button>

          {/* Only Teacher/Admin */}
          {canManageMeeting && (
            <>
              <button
                onClick={() => onEdit(meeting._id)}
                className="rounded bg-yellow-100 px-3 py-1 text-yellow-700 hover:bg-yellow-200"
              >
                Edit
              </button>

              <button
                onClick={() => onDelete(meeting._id)}
                className="rounded bg-red-100 px-3 py-1 text-red-700 hover:bg-red-200"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </td>
     
    </tr>
  );
}
