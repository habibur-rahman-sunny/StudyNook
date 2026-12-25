"use client";

import { authClient } from "@/app/lib/auth-client";
import { getMyBookings } from "@/app/lib/data";
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import BookingCard from "@/component/UI/card/BookingCard";

export default function MyBookings() {
    const { data: session, isPending } = authClient.useSession();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (isPending) return;

        if (!session?.user?.id) return;

        let ignore = false;

        const fetchBookings = async () => {
            try {
                const result = await getMyBookings(session.user.id);

                if (ignore) return;

                if (result.success) {
                    setBookings(result.data);
                } else {
                    toast.error(result.message || "Failed to load bookings");
                }
            } catch (error) {
                if (!ignore) {
                    console.error("Fetch Bookings Error:", error);
                    toast.error("Something went wrong");
                }
            } finally {
                if (!ignore) setLoading(false);
            }
        };

        fetchBookings();

        return () => {
            ignore = true;
        };
    }, [session?.user?.id, isPending]);

    if (isPending || loading) {
        return (
            <div className="text-center py-20 text-lg">
                Loading bookings...
            </div>
        );
    }

    if (!session) {
        return (
            <div className="min-h-[60vh] flex flex-col justify-center items-center text-center px-4">
                <h2 className="text-2xl font-bold mb-3">
                    Please Login First
                </h2>

                <p className="text-gray-500 mb-6">
                    You need to login to see your bookings.
                </p>

                <Link href="/signin" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                    Login Now
                </Link>
            </div>
        );
    }

    return (
        <section className="max-w-7xl mx-auto px-4 py-10">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold">
                    My Bookings
                </h1>

                <p className="text-gray-500 mt-2">
                    Manage all your room bookings from here.
                </p>
            </div>

            {/* Booking List */}
            {bookings.length === 0 ? (
                <div className="min-h-[40vh] flex flex-col justify-center items-center text-center border rounded-xl p-8">
                    <h2 className="text-xl font-semibold mb-2">
                        No Bookings Found
                    </h2>

                    <p className="text-gray-500 mb-6">
                        You have no bookings yet.
                    </p>

                    <Link href="/rooms" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                        Explore Rooms
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                    {bookings.map(booking => (
                        <BookingCard
                            key={booking._id}
                            booking={booking}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}