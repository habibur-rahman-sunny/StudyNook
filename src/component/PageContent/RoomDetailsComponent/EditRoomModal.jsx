"use client";
import { useState } from "react";
import { Button, Modal } from "@heroui/react";
import { updateRoom } from "@/app/lib/data";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export default function EditRoomModal({ room }) {
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({});
    const router = useRouter();

    const availableAmenities = ["Whiteboard", "Projector", "Wi-Fi", "Power Outlets", "Quiet Zone", "Air Conditioning"];

    const handleOpen = () => {
        setFormData({
            roomName: room.roomName || "",
            floor: room.floor || "",
            capacity: room.capacity || "",
            hourlyRate: room.hourlyRate || "",
            imageUrl: room.imageUrl || "",
            description: room.description || "",
            amenities: room.amenities || []
        });
        setIsOpen(true);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleAmenityChange = (amenity) => {
        setFormData({
            ...formData,
            amenities: formData.amenities.includes(amenity)
                ? formData.amenities.filter(item => item !== amenity)
                : [...formData.amenities, amenity]
        });
    };

    const handleSubmit = async () => {
        const result = await updateRoom(room._id, formData);
        if (result.success) {
            toast.success("Room updated successfully!");
            setIsOpen(false);
            router.refresh();
        } else {
            toast.error("Failed to update room!");
        }
    };
    const inputStyle = "w-full border border-gray-200 bg-gray-50 rounded-md px-3 py-3 text-sm outline-none focus:border-green-600";
    const labelStyle = "block text-sm font-medium text-gray-800 mb-2";

    return (
        <Modal>
            <Button onPress={handleOpen} className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold">
                Edit Room
            </Button>
            <Modal.Backdrop isOpen={isOpen} onOpenChange={setIsOpen}>
                <Modal.Container size="lg" scroll="inside">
                    <Modal.Dialog>
                        <Modal.CloseTrigger />
                        <Modal.Header>
                            <Modal.Heading>Update Room</Modal.Heading>
                        </Modal.Header>
                        <Modal.Body>
                            <div className="space-y-4">
                                <div>
                                    <label className={labelStyle}>Room Name *</label>
                                    <input name="roomName" value={formData.roomName || ""} onChange={handleChange} className={inputStyle} required />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className={labelStyle}>Floor</label>
                                        <input name="floor" value={formData.floor || ""} onChange={handleChange} className={inputStyle} />
                                    </div>
                                    <div>
                                        <label className={labelStyle}>Capacity</label>
                                        <input type="number" name="capacity" value={formData.capacity || ""} onChange={handleChange} className={inputStyle} />
                                    </div>
                                </div>
                                <div>
                                    <label className={labelStyle}>Hourly Rate ($)</label>
                                    <input type="number" name="hourlyRate" value={formData.hourlyRate || ""} onChange={handleChange} className={inputStyle} />
                                </div>
                                <div>
                                    <label className={labelStyle}>Image URL</label>
                                    <input type="url" name="imageUrl" value={formData.imageUrl || ""} onChange={handleChange} className={inputStyle} />
                                </div>
                                <div>
                                    <label className={labelStyle}>Description *</label>
                                    <textarea name="description" value={formData.description || ""} onChange={handleChange} rows={4} className={`${inputStyle} resize-none`} required />
                                </div>
                                <div>
                                    <label className={labelStyle}>Amenities</label>
                                    <div className="grid grid-cols-2 gap-4 mt-3">
                                        {availableAmenities.map(amenity => (
                                            <label key={amenity} className="flex items-center gap-2 text-sm cursor-pointer">
                                                <input type="checkbox" checked={(formData.amenities || []).includes(amenity)} onChange={() => handleAmenityChange(amenity)} className="size-4 accent-green-600" />
                                                {amenity}
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Modal.Body>
                        <Modal.Footer>
                            <Button variant="outline" onPress={() => setIsOpen(false)}>Cancel</Button>
                            <Button onPress={handleSubmit} className="bg-green-700 text-white">Update Room</Button>
                        </Modal.Footer>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
}