"use client";
import { useState } from "react";
import { Button, Modal } from "@heroui/react";
import { useRouter } from "next/navigation";
import { deleteRoom } from "@/app/lib/action";
import { toast } from "react-toastify";

export default function DeleteRoomModal({ room }) {
    const [isOpen, setIsOpen] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const router = useRouter();

    const handleDelete = async () => {
        setIsDeleting(true);
        const result = await deleteRoom(room._id);
        if (result.success) {
            toast.success("Room deleted successfully!");
            setIsOpen(false);
            router.push("/rooms");
            router.refresh();
        } else {
            toast.error("Failed to delete room!");
        }
        setIsDeleting(false);
    };

    return (
        <Modal>
            <Button onPress={() => setIsOpen(true)} className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold">
                Delete Room
            </Button>
            <Modal.Backdrop isOpen={isOpen} onOpenChange={setIsOpen}>
                <Modal.Container size="sm">
                    <Modal.Dialog>
                        <Modal.CloseTrigger />
                        <Modal.Header>
                            <Modal.Heading>Delete Room</Modal.Heading>
                        </Modal.Header>
                        <Modal.Body>
                            <p className="text-gray-600">Are you sure you want to delete this room? This action cannot be undone.</p>
                        </Modal.Body>
                        <Modal.Footer>
                            <Button variant="outline" onPress={() => setIsOpen(false)}>
                                Cancel
                            </Button>
                            <Button onPress={handleDelete} isDisabled={isDeleting} className="bg-red-600 hover:bg-red-700 text-white">
                                {isDeleting ? "Deleting..." : "Confirm Delete"}
                            </Button>
                        </Modal.Footer>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
}