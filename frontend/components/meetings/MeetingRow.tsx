import { Meeting } from "@/types/meeting";
import Button from "@/components/ui/Button";

interface MeetingRowProps {
  meeting: Meeting;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function MeetingRow({
  meeting,
  onEdit,
  onDelete,
}: MeetingRowProps) {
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
          <Button
            variant="secondary"
            onClick={() => onEdit(meeting._id)}
          >
            Edit
          </Button>

          <Button
            variant="danger"
            onClick={() => onDelete(meeting._id)}
          >
            Delete
          </Button>
        </div>
      </td>
    </tr>
  );
}
