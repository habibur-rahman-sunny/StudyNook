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