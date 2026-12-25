"use server";
// Send room data to the backend server using POST request
export const addRoom = async (roomData) => {
    console.log(roomData);
    try {
        const res = await fetch("http://localhost:5000/rooms", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(roomData)
        });
        const result = await res.json();
        return result;
    } catch (error) {
        console.error("Add Room Error:", error);
        return { success: false, message: "Failed to add room" };
    }
};

// Fetch all room data from the backend server using GET request
export const getRooms = async () => {
    try {
        const res = await fetch("http://localhost:5000/rooms");
        const result = await res.json();
        return result;
    } catch (error) {
        console.error("Get Rooms Error:", error);
        return {
            success: false,
            message: "Failed to get rooms"
        };
    }
};

// Delete room data from database
export const deleteRoom = async (id) => {
    try {
        const res = await fetch(`http://localhost:5000/rooms/${id}`, {
            method: "DELETE"
        });
        return await res.json();
    } catch (error) {
        console.error("Delete Room Error:", error);
        return { success: false };
    }
};

// Create a new room booking by sending booking data to the server.
export const createBooking = async (bookingData) => {
    const response = await fetch("http://localhost:5000/bookings", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(bookingData)
    });

    return await response.json();
};