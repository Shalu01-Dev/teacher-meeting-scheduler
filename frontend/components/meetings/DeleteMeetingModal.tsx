import Modal from "@/components/ui/Modal";
import Button from "@/components/ui/Button";

interface DeleteMeetingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  meetingTitle: string;
}

export default function DeleteMeetingModal({
  isOpen,
  onClose,
  onConfirm,
  meetingTitle,
}: DeleteMeetingModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Meeting"
    >
      <div className="space-y-4">
        <p className="text-gray-600">
          Are you sure you want to delete the meeting "{meetingTitle}"? This action cannot be undone.
        </p>

        <div className="flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>

          <Button variant="danger" onClick={onConfirm}>
            Delete
          </Button>
        </div>
      </div>
    </Modal>
  );
}
