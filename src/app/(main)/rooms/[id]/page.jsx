import { Suspense } from "react";
import { getRoomDetails } from "@/app/lib/data";

const RoomDetails = async ({ params }) => {
    const { id } = await params;

    const room = await getRoomDetails(id);

    return (
        <div>
            <h1>{room.roomName}</h1>
        </div>
    );
};

const RoomDetailsPage = ({ params }) => {
    return (
        <Suspense fallback={<div>Loading room details...</div>}>
            <RoomDetails params={params} />
        </Suspense>
    );
};

export default RoomDetailsPage;