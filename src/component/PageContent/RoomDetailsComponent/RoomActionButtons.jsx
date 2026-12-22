"use client";
import { authClient } from "@/app/lib/auth-client";
import Link from "next/link";
import { useState } from "react";

export default function RoomActionButtons({ room }) {
    const { data: session, isPending } = authClient.useSession();
    const [showBooking, setShowBooking] = useState(false);
    const isOwner = session?.user?.id === room?.userId;

    if (isPending || !room) return null;

    return (
        <div className="flex flex-col gap-4">
            {!session ? (
                <Link href={`/signin?callbackUrl=${encodeURIComponent(`/rooms/${room._id}`)}`} className="block text-center w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-lg transition">Login to Book</Link>
            ) : (
                <button onClick={() => setShowBooking(true)} className="w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-lg transition">Book Now</button>
            )}
            {isOwner && (
                <div className="mt-2 pt-5 border-t border-gray-200 flex flex-col gap-3">
                    <p className="font-semibold text-gray-800">Manage Your Room</p>
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition">Edit Room</button>
                    <button className="w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition">Delete Room</button>
                </div>
            )}
        </div>
    );
}