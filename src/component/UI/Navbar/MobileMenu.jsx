"use client";
import { useState } from "react";
import { Home, BedDouble, Menu, X, LogIn, UserPlus, CalendarCheck, Plus } from "lucide-react";
import ReusableNav from "./ReusableNav";

const NavItems = [
    { path: "/", text: "Home", icon: Home },
    { path: "/rooms", text: "Rooms", icon: BedDouble },
    { path: "/signin", text: "Sign In", icon: LogIn },
    { path: "/signup", text: "Sign Up", icon: UserPlus },
    { path: "/add-rooms", text: "Add Rooms", icon: Plus },
    { path: "/my-bookings", text: "My Bookings", icon: CalendarCheck },
];

const MobileMenu = () => {
    const [showMenu, setShowMenu] = useState(false);
    return (
        <div className="relative md:hidden">
            <button onClick={() => setShowMenu(!showMenu)} className="p-2 rounded-md hover:bg-gray-100">
                {showMenu ? <X size={24} /> : <Menu size={24} />}
            </button>
            {showMenu && (
                <div className="absolute right-0 top-12 z-50 flex min-w-48 flex-col gap-3 rounded-lg bg-white p-4 shadow-lg">
                    {NavItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <ReusableNav key={item.path} href={item.path} onClick={() => setShowMenu(false)}>
                                <Icon size={18} />{item.text}
                            </ReusableNav>
                        );
                    })}
                </div>
            )}
        </div>
    );
};
export default MobileMenu;