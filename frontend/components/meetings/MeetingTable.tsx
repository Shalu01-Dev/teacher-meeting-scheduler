import { Meeting } from "@/types/meeting";
import Table from "@/components/ui/Table";
import MeetingRow from "./MeetingRow";

interface MeetingTableProps {
  meetings: Meeting[];
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function MeetingTable({
  meetings,
  onEdit,
  onDelete,
}: MeetingTableProps) {
  const headers = [
    "Title",
    "Start Time",
    "End Time",
    "Teacher",
    "Candidates",
    "Actions",
  ];

  return (
    <Table headers={headers}>
      {meetings.map((meeting) => (
        <MeetingRow
          key={meeting._id}
          meeting={meeting}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </Table>
  );
}
