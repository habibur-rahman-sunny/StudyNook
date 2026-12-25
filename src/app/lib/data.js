// Fetch all rooms data from the backend server
export const getRooms = async () => {
    try {
        const res = await fetch("http://localhost:5000/rooms", {
            cache: "no-store"
        });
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

// For get a specific item
export const getRoomDetails = async (id) => {
    const res = await fetch(`http://localhost:5000/rooms/${id}`);
    return res.json();
};

// Update room data in the database
export const updateRoom = async (id, formData) => {
    try {
        const res = await fetch(`http://localhost:5000/rooms/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                ...formData,
                capacity: Number(formData.capacity),
                hourlyRate: Number(formData.hourlyRate)
            })
        });
        const result = await res.json();
        return result;
    } catch (error) {
        console.error("Update Room Error:", error);
        return { success: false };
    }
};

// Get My Bookings
export const getMyBookings = async (userId) => {
    try {
        const res = await fetch(`http://localhost:5000/my-bookings/${userId}`, {
            cache: "no-store"
        });
        return await res.json();
    } catch (error) {
        console.error("Get My Bookings Error:", error);
        return { success: false, data: [] };
    }
};