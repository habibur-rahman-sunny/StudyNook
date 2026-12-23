"use client";

import { addRoom } from "@/app/lib/action";
import { authClient } from "@/app/lib/auth-client";
import { Button, TextField, Label, Input, FieldError, TextArea } from "@heroui/react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";


const AddRoom = () => {
    const { data: session, isPending } = authClient.useSession();
    const router = useRouter();

    const addRoomWrapper = async (formData) => {
        // const { data, error } = await authClient.token();
        // if (error || !data?.token) {
        //     toast.error("Please login first to add a room!");
        //     return;
        // }
        if (isPending || !session) {
            toast.error("Please login first!");
            return;
        }

        const roomData = {
            roomName: formData.get("roomName"),
            description: formData.get("description"),
            imageUrl: formData.get("imageUrl"),
            floor: formData.get("floor"),
            capacity: Number(formData.get("capacity")),
            hourlyRate: Number(formData.get("hourlyRate")),
            amenities: formData.getAll("amenities"),
            userId: session.user.id
        };
        const result = await addRoom(roomData);

        if (result.success) {
            toast.success("Room added successfully");
            router.push("/rooms");
        } else {
            toast.error(result.message || "Failed to add room");
        }
    };

    const amenitiesOptions = [
        "Whiteboard",
        "Projector",
        "Wi-Fi",
        "Power Outlets",
        "Quiet Zone",
        "Air Conditioning"
    ];

    return (
        <div className="min-h-screen bg-white p-6">
            <h1 className="text-3xl font-light mb-12">Add New Room</h1>

            <div className="max-w-md mx-auto bg-white border border-gray-100 shadow-md p-6">

                <form action={addRoomWrapper} className="space-y-5">

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-3 gap-y-3">

                        {/* Room Name */}
                        <div className="md:col-span-2">
                            <TextField isRequired>
                                <Label className="text-xs">Room Name</Label>
                                <Input
                                    name="roomName"
                                    placeholder="Study Room A"
                                    required
                                    className="rounded-none bg-gray-50 border border-gray-100 h-9 text-xs px-2"
                                />
                                <FieldError />
                            </TextField>
                        </div>

                        {/* Floor */}
                        <TextField>
                            <Label className="text-xs">Floor</Label>
                            <Input
                                name="floor"
                                placeholder="3rd Floor"
                                className="rounded-none bg-gray-50 border border-gray-100 h-9 text-xs px-2"
                            />
                            <FieldError />
                        </TextField>

                        {/* Capacity */}
                        <TextField>
                            <Label className="text-xs">Capacity</Label>
                            <Input
                                name="capacity"
                                type="number"
                                min="1"
                                placeholder="4"
                                className="rounded-none bg-gray-50 border border-gray-100 h-9 text-xs px-2"
                            />
                            <FieldError />
                        </TextField>

                        {/* Hourly Rate */}
                        <div className="md:col-span-2">
                            <TextField>
                                <Label className="text-xs">Hourly Rate ($)</Label>
                                <Input
                                    name="hourlyRate"
                                    type="number"
                                    min="0"
                                    placeholder="5"
                                    className="rounded-none bg-gray-50 border border-gray-100 h-9 text-xs px-2"
                                />
                                <FieldError />
                            </TextField>
                        </div>

                        {/* Image URL */}
                        <div className="md:col-span-2">
                            <TextField>
                                <Label className="text-xs">Image URL</Label>
                                <Input
                                    name="imageUrl"
                                    type="url"
                                    placeholder="https://example.com/room.jpg"
                                    className="rounded-none bg-gray-50 border border-gray-100 h-9 text-xs px-2"
                                />
                                <FieldError />
                            </TextField>
                        </div>

                        {/* Description */}
                        <div className="md:col-span-2">
                            <TextField isRequired>
                                <Label className="text-xs">Description</Label>
                                <TextArea
                                    name="description"
                                    required
                                    placeholder="Describe your study room..."
                                    className="rounded-none bg-gray-50 border border-gray-100 text-xs p-2 h-20 resize-none"
                                />
                                <FieldError />
                            </TextField>
                        </div>

                        {/* Amenities */}
                        <div className="md:col-span-2">
                            <Label className="text-xs font-medium">Amenities</Label>

                            <div className="grid grid-cols-2 gap-3 mt-3">
                                {amenitiesOptions.map((item) => (
                                    <label
                                        key={item}
                                        className="flex items-center gap-2 text-xs cursor-pointer"
                                    >
                                        <input
                                            type="checkbox"
                                            name="amenities"
                                            value={item}
                                            className="accent-green-700"
                                        />
                                        {item}
                                    </label>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end gap-2 pt-1">
                        <Button
                            type="reset"
                            variant="outline"
                            className="rounded-none border border-red-400 text-red-500 text-xs px-4 h-8"
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            className="rounded-none bg-green-700 text-white text-xs px-4 h-8"
                        >
                            Add Room
                        </Button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default AddRoom;