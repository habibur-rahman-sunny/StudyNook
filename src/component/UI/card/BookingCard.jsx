import Image from "next/image";

export default function BookingCard({ booking, onCancel }) {
    const today = new Date();
    const todayDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

    const canCancel = booking.status === "confirmed" && booking.bookingDate >= todayDate;

    return (
        <div className="border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col h-full">

            {/* Room Image */}
            <div className="relative h-52 shrink-0 bg-gray-100">
                {booking.room?.imageUrl ? (
                    <Image src={booking.room.imageUrl} alt={booking.room.roomName || booking.roomName} fill className="object-cover" />
                ) : (
                    <div className="flex items-center justify-center h-full text-gray-400">Image Not Found</div>
                )}
            </div>

            {/* Booking Information */}
            <div className="p-5 flex flex-col flex-1">
                <div className="flex justify-between items-center gap-2 mb-4">
                    <h2 className="text-xl font-bold text-gray-800">{booking.room?.roomName || booking.roomName}</h2>

                    <span className={`text-xs font-semibold px-3 py-1 rounded-full capitalize whitespace-nowrap ${booking.status === "confirmed" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                        {booking.status}
                    </span>
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                    <p><span className="font-semibold">Date:</span> {booking.bookingDate}</p>
                    <p><span className="font-semibold">Time:</span> {booking.startTime} - {booking.endTime}</p>
                    <p><span className="font-semibold">Duration:</span> {booking.totalHours} Hours</p>
                    <p><span className="font-semibold">Total Cost:</span> ৳{booking.totalCost}</p>
                    {booking.specialNote && <p><span className="font-semibold">Note:</span> {booking.specialNote}</p>}
                </div>

                {/* Bottom Button */}
                <div className="mt-auto pt-5">
                    {canCancel && (
                        <button onClick={() => onCancel(booking)} className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-2 rounded-lg transition-colors">
                            Cancel Booking
                        </button>
                    )}

                    {booking.status === "cancelled" && (
                        <div className="text-center bg-red-50 text-red-600 font-medium py-2 rounded-lg">
                            Booking Cancelled
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}