"use client";
import { authClient } from "@/app/lib/auth-client";
import EditRoomModal from "./EditRoomModal";
import DeleteRoomModal from "./DeleteRoomModal";
import BookingModal from "./BookingModal";

export default function RoomActionButtons({ room }) {
    const { data: session, isPending } = authClient.useSession();
    const isOwner = session?.user?.id === room?.userId;

    if (isPending || !room) return null;

    return (
        <div className="flex flex-col gap-4">
            <BookingModal room={room} session={session} />
            {isOwner && (
                <div className="mt-2 pt-5 border-t border-gray-200 flex flex-col gap-3">
                    <p className="font-semibold text-gray-800">Manage Your Room</p>
                    <EditRoomModal room={room} />
                    <DeleteRoomModal room={room} />
                </div>
            )}
        </div>
    );
}