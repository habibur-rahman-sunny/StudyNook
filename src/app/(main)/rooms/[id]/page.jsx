import { Suspense } from "react";
import { getRoomDetails } from "@/app/lib/data";
import RoomDetailsContent from "@/component/PageContent/RoomDetailsComponent/RoomDetailsContent";

const RoomDetails = async ({ params }) => {
    const { id } = await params;
    const room = await getRoomDetails(id);
    if (!room) {
        return <div className="text-center py-20 text-xl font-semibold text-gray-700">Room not found!</div>;
    }
    return <RoomDetailsContent room={room} />;
};

const RoomDetailsPage = ({ params }) => {
    return (
        <Suspense fallback={<div className="text-center py-20 text-lg text-gray-600">Loading room details...</div>}>
            <RoomDetails params={params} />
        </Suspense>
    );
};

export default RoomDetailsPage;