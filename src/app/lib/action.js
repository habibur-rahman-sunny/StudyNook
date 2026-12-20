"use server";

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