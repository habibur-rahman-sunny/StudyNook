"use client";
import { useState } from "react";
import Link from "next/link";
import { Button, Modal } from "@heroui/react";
import { createBooking } from "@/app/lib/action";
import { toast } from "react-toastify";

export default function BookingModal({ room, session }) {
    const [isOpen, setIsOpen] = useState(false);
    const [bookingDate, setBookingDate] = useState("");
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");
    const [specialNote, setSpecialNote] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const timeSlots = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00"];
    const totalHours = startTime && endTime ? Number(endTime.split(":")[0]) - Number(startTime.split(":")[0]) : 0;
    const totalCost = totalHours * Number(room.hourlyRate || 0);
    const today = new Date().toLocaleDateString("en-CA");

    const handleBooking = async (e) => {
        e.preventDefault();

        if (!bookingDate || !startTime || !endTime) {
            return toast.error("Please select date and time");
        }

        if (startTime >= endTime) {
            return toast.error("End time must be after start time");
        }

        const bookingData = {
            roomId: room._id,
            userId: session.user.id,
            bookingDate,
            startTime,
            endTime,
            specialNote
        };

        try {
            setIsSubmitting(true);
            const result = await createBooking(bookingData);

            if (result.success) {
                toast.success("Room booked successfully!");
                setIsOpen(false);
                setBookingDate("");
                setStartTime("");
                setEndTime("");
                setSpecialNote("");
            } else {
                toast.error(result.message || "Booking failed");
            }
        } catch (error) {
            toast.error("Something went wrong");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <>
            {!session ? (
                <Link href={`/signin?callbackUrl=${encodeURIComponent(`/rooms/${room._id}`)}`} className="block text-center w-full bg-green-700 hover:bg-green-800 text-white font-semibold py-3 rounded-lg transition">Login to Book</Link>
            ) : (
                <Button className="w-full bg-green-700 text-white" onPress={() => setIsOpen(true)}>Book Now</Button>
            )}
            <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
                <Modal.Backdrop>
                    <Modal.Container>
                        <Modal.Dialog className="sm:max-w-112.5">
                            <Modal.CloseTrigger />
                            <Modal.Header>
                                <Modal.Heading>Book This Room</Modal.Heading>
                            </Modal.Header>
                            <Modal.Body>
                                <p className="text-gray-500 mb-4">{room.roomName}</p>
                                <form id="booking-form" className="space-y-4" onSubmit={handleBooking}>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Booking Date</label>
                                        <input type="date" min={today} value={bookingDate} onChange={(e) => setBookingDate(e.target.value)} required className="w-full border border-gray-300 rounded-lg p-3" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Start Time</label>
                                        <select value={startTime} onChange={(e) => { setStartTime(e.target.value); setEndTime(""); }} required className="w-full border border-gray-300 rounded-lg p-3">
                                            <option value="">Select Start Time</option>
                                            {timeSlots.slice(0, -1).map(time => <option key={time} value={time}>{time}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">End Time</label>
                                        <select value={endTime} onChange={(e) => setEndTime(e.target.value)} disabled={!startTime} required className="w-full border border-gray-300 rounded-lg p-3">
                                            <option value="">Select End Time</option>
                                            {timeSlots.filter(time => time > startTime).map(time => <option key={time} value={time}>{time}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-2">Special Note (Optional)</label>
                                        <textarea value={specialNote} onChange={(e) => setSpecialNote(e.target.value)} rows={3} placeholder="Write your note..." className="w-full border border-gray-300 rounded-lg p-3" />
                                    </div>
                                    <div className="bg-green-50 p-4 rounded-lg flex justify-between">
                                        <span className="font-medium text-gray-700">Total Cost ({totalHours} Hours)</span>
                                        <span className="font-bold text-green-700">৳{totalCost}</span>
                                    </div>
                                </form>
                            </Modal.Body>
                            <Modal.Footer>
                                <Button variant="secondary" onPress={() => setIsOpen(false)}>Cancel</Button>
                                <Button className="bg-green-700 text-white" type="submit" form="booking-form" isDisabled={isSubmitting}>
                                    {isSubmitting ? "Booking..." : "Confirm Booking"}
                                </Button>
                            </Modal.Footer>
                        </Modal.Dialog>
                    </Modal.Container>
                </Modal.Backdrop>
            </Modal>
        </>
    );
}