"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const ReusableNav = ({ children, href, onClick }) => {
    const pathname = usePathname();
    const isActive = pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
    return (
        <Link href={href} onClick={onClick} className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium whitespace-nowrap w-max shrink-0 transition-colors ${isActive ? "bg-green-800 text-white" : "bg-gray-100 text-gray-900 hover:bg-gray-200"}`}>
            {children}
        </Link>
    );
};
export default ReusableNav;