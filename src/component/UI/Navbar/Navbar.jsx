import Link from "next/link";
import { Home, BedDouble, LogIn, UserPlus, Plus, CalendarCheck } from "lucide-react";
import ReusableNav from "./ReusableNav";
import MobileMenu from "./MobileMenu";
const NavItems = [
    { path: "/", text: "Home", icon: Home },
    { path: "/rooms", text: "Rooms", icon: BedDouble },
    { path: "/add-rooms", text: "Add Rooms", icon: Plus },
    { path: "/my-bookings", text: "My Bookings", icon: CalendarCheck },
];
const Navbar = () => {
    return (
        <nav className="w-full bg-white px-6 py-3 shadow-sm">
            <div className="mx-auto grid max-w-7xl grid-cols-3 items-center">
                {/* Logo - Left */}
                <div className="flex justify-start">
                    <Link href="/" className="text-2xl font-bold tracking-tight text-indigo-700">StudyNook</Link>
                </div>
                {/* Main Navigation - Center */}
                <div className="hidden items-center justify-center gap-4 md:flex">
                    {NavItems.map((item) => {
                        const Icon = item.icon;
                        return (
                            <ReusableNav key={item.path} href={item.path}>
                                <Icon size={17} />{item.text}
                            </ReusableNav>
                        );
                    })}
                </div>
                {/* Auth - Right */}
                <div className="hidden items-center justify-end gap-2 md:flex">
                    <Link href="/signin" className="flex items-center gap-1 rounded-md border border-green-800 px-2.5 py-1 text-xs font-medium text-green-800 transition-colors hover:bg-green-50">
                        <LogIn size={14} /> Login
                    </Link>
                    <Link href="/signup" className="flex items-center gap-1 rounded-md bg-green-800 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-green-900">
                        <UserPlus size={14} /> Register
                    </Link>
                </div>
                {/* Mobile Menu */}
                <div className="col-start-3 flex justify-end md:hidden">
                    <MobileMenu />
                </div>
            </div>
        </nav>
    );
};
export default Navbar;