import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import { BsInstagram } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { LiaLinkedin } from "react-icons/lia";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300">
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 sm:grid-cols-2 md:grid-cols-3">
                {/* Website Info */}
                <div>
                    <Link href="/" className="text-2xl font-bold text-white">StudyNook</Link>
                    <p className="mt-3 max-w-xs text-sm leading-6 text-gray-400">
                        Find your perfect stay and enjoy a comfortable experience wherever you go.
                    </p>
                </div>
                {/* Useful Links */}
                <div>
                    <h3 className="mb-4 text-lg font-semibold text-white">Useful Links</h3>
                    <ul className="space-y-3 text-sm">
                        <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                        <li><Link href="/rooms" className="hover:text-white transition-colors">Rooms</Link></li>
                        <li><Link href="/about" className="hover:text-white transition-colors">About</Link></li>
                    </ul>
                </div>
                {/* Contact & Social */}
                <div>
                    <h3 className="mb-4 text-lg font-semibold text-white">Contact Us</h3>
                    <div className="space-y-3 text-sm">
                        <p className="flex items-center gap-2">
                            <Mail size={17} /> support@staynest.com
                        </p>
                        <p className="flex items-center gap-2">
                            <Phone size={17} /> +880 1234-567890
                        </p>
                    </div>
                    <div className="mt-5 flex items-center gap-4">
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-white transition-colors"><FaFacebook size={20} /></a>
                        <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="X" className="hover:text-white transition-colors">
                            <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                                <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 13.6 4.7 22H1.6l7.3-8.4L1 2h6.5l4.5 7.9L18.9 2Zm-1.1 18h1.7L6.5 3.9H4.7L17.8 20Z" />
                            </svg>
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white transition-colors"><LiaLinkedin size={20} /></a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-white transition-colors"><BsInstagram size={20} /></a>
                    </div>
                </div>
            </div>
            {/* Copyright */}
            <div className="border-t border-gray-700 px-6 py-5 text-center text-sm text-gray-400">
                © 2026 StudyNook. All rights reserved.
            </div>
        </footer>
    );
};
export default Footer;