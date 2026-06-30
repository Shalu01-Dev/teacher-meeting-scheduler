import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";

interface MeetingFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  filterType: string;
  onFilterTypeChange: (value: string) => void;
}

export default function MeetingFilters({
  searchTerm,
  onSearchChange,
  filterType,
  onFilterTypeChange,
}: MeetingFiltersProps) {
  return (
    <div className="mb-6 flex gap-4">
      <Input
        label="Search"
        placeholder="Search meetings..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <Select
        label="Filter by Type"
        options={[
          { value: "all", label: "All" },
          { value: "interview", label: "Interview" },
          { value: "review", label: "Review" },
          { value: "other", label: "Other" },
        ]}
        value={filterType}
        onChange={(e) => onFilterTypeChange(e.target.value)}
      />
    </div>
  );
}
