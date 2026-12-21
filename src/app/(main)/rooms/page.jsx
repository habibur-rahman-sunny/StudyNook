import { Suspense } from "react";
import { getRooms } from "../../lib/data";
import Image from "next/image";
import RoomCard from "@/component/UI/card/RoomCard";

const RoomsContent = async () => {
    const result = await getRooms();
    const rooms = result?.success ? result.data : [];

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-12">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-semibold text-gray-800">
                        All Study Rooms
                    </h1>
                    <p className="text-gray-500 mt-2">
                        Explore and find your perfect study space.
                    </p>
                </div>

                {rooms.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {rooms.map((room) => (
                            <RoomCard key={room._id} room={room}></RoomCard>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20">
                        <h2 className="text-xl font-medium text-gray-700">
                            No rooms found
                        </h2>
                        <p className="text-gray-500 mt-2">
                            No study rooms are available right now.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

const RoomsPage = () => {
    return (
        <Suspense fallback={<div className="text-center py-20">Loading rooms...</div>}>
            <RoomsContent />
        </Suspense>
    );
};
export default RoomsPage;