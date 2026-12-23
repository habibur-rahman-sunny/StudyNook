"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSession } from "@/app/lib/auth-client";
import RoomActionButtons from "./RoomActionButtons";

const RoomDetailsContent = ({ room }) => {
    const { data: session, isPending } = useSession();
    const [showBooking, setShowBooking] = useState(false);
    const user = session?.user;

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="relative w-full h-70 md:h-112.5 rounded-2xl overflow-hidden shadow-lg">
                    {room.imageUrl ? (
                        <Image src={room.imageUrl} alt={room.roomName} fill priority className="object-cover" />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-500">
                            Image Not Found
                        </div>
                    )}
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-10">
                    <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-6 md:p-8">
                        <div className="flex flex-wrap justify-between items-center gap-4">
                            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">Study Room</span>
                            <p className="text-gray-500 text-sm">Booking Count: <span className="font-bold text-gray-800">{room.bookingCount || 0}</span></p>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-6">{room.roomName}</h1>
                        <p className="text-gray-500 mt-3">Floor: {room.floor}</p>
                        <div className="border-t border-gray-200 my-6"></div>
                        <h2 className="text-xl font-bold text-gray-800 mb-3">About This Room</h2>
                        <p className="text-gray-600 leading-7">{room.description}</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
                            <div className="bg-gray-50 p-5 rounded-xl">
                                <p className="text-gray-500 text-sm">Room Capacity</p>
                                <h3 className="text-xl font-bold text-gray-800 mt-2">{room.capacity} People</h3>
                            </div>
                            <div className="bg-gray-50 p-5 rounded-xl">
                                <p className="text-gray-500 text-sm">Hourly Rate</p>
                                <h3 className="text-xl font-bold text-green-700 mt-2">৳{room.hourlyRate}/hour</h3>
                            </div>
                        </div>
                        <div className="mt-8">
                            <h2 className="text-xl font-bold text-gray-800 mb-4">Room Amenities</h2>
                            <div className="flex flex-wrap gap-3">
                                {room.amenities?.map((amenity, index) => (
                                    <span key={index} className="bg-green-50 text-green-700 px-4 py-2 rounded-lg text-sm font-medium">{amenity}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                    <RoomActionButtons user={user} room={room}></RoomActionButtons>
                </div>
            </div>
            {showBooking && (
                <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-md">
                        <h2 className="text-2xl font-bold text-gray-800">Book This Room</h2>
                        <p className="text-gray-500 mt-2">{room.roomName}</p>
                        <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className="block text-sm font-medium mb-2">Booking Date</label>
                                <input type="date" required className="w-full border border-gray-300 rounded-lg p-3" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Booking Time</label>
                                <input type="time" required className="w-full border border-gray-300 rounded-lg p-3" />
                            </div>
                            <div className="flex gap-3 pt-2">
                                <button type="button" onClick={() => setShowBooking(false)} className="w-1/2 bg-gray-200 hover:bg-gray-300 py-3 rounded-lg font-semibold">Cancel</button>
                                <button type="submit" className="w-1/2 bg-green-700 hover:bg-green-800 text-white py-3 rounded-lg font-semibold">Confirm Booking</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
export default RoomDetailsContent;