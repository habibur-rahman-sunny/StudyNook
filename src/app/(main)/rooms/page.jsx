import { Suspense } from "react";
import { getRooms } from "../../lib/data";
import Image from "next/image";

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
                            <div
                                key={room._id}
                                className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition"
                            >
                                <div className="relative h-52">
                                    {room.imageUrl ? (
                                        <Image
                                            src={room.imageUrl}
                                            alt={room.roomName || "Study Room"}
                                            fill
                                            className="object-cover"
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        />
                                    ) : (
                                        <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500 text-sm">
                                            No Image Available
                                        </div>
                                    )}
                                </div>

                                <div className="p-5">
                                    <h2 className="text-xl font-semibold text-gray-800">
                                        {room.roomName}
                                    </h2>

                                    <p className="text-sm text-gray-500 mt-2 line-clamp-2">
                                        {room.description}
                                    </p>

                                    <div className="flex justify-between text-sm text-gray-600 mt-4">
                                        <span>{room.floor}</span>
                                        <span>Capacity: {room.capacity}</span>
                                    </div>

                                    <p className="text-green-700 font-semibold mt-3">
                                        ${room.hourlyRate} / hour
                                    </p>

                                    <div className="flex flex-wrap gap-2 mt-4">
                                        {room.amenities?.map((item) => (
                                            <span
                                                key={item}
                                                className="bg-green-50 text-green-700 text-xs px-3 py-1 rounded-full"
                                            >
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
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