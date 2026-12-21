import Image from "next/image";
import Link from "next/link";

const RoomCard = ({ room }) => {
    return (
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition flex flex-col h-full">
            <div className="relative h-52 shrink-0">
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

            <div className="p-5 flex flex-col flex-1">
                <div className="flex-1">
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
                            <span key={item} className="bg-green-50 text-green-700 text-xs px-3 py-1 rounded-full">
                                {item}
                            </span>
                        ))}
                    </div>
                </div>

                <Link href={`/rooms/${room._id}`} className="block text-center bg-green-700 hover:bg-green-800 text-white font-medium py-2 rounded-md mt-5 transition">
                    View Details
                </Link>
            </div>
        </div>
    );
};

export default RoomCard;