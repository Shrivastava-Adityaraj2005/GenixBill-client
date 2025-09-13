import React from "react";
import logo from "../assets/logo.png";
import { Facebook, Twitter, Instagram, Github } from "lucide-react";

function Footer() {
    return (
        <footer className="bg-gradient-to-t from-black via-[#130731] to-[#1a132d] text-purple-300 py-12 px-8">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">

                {/* Logo and Brand */}
                <div className="flex items-center space-x-4">
                    <img
                        src={logo}
                        alt="GenixBill"
                        className="w-12 h-12 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.5)] border border-purple-600/50"
                    />
                    <span className="text-2xl font-extrabold tracking-wide bg-gradient-to-r from-[#81dbfe] via-[#c17cff] to-[#7e42e2] bg-clip-text text-transparent select-none">
                        GenixBill
                    </span>
                </div>

                {/* Beautiful Quote */}
                <blockquote className="text-center max-w-md italic text-lg text-purple-400 font-semibold select-none">
                    Efficient billing is the heartbeat of every successful business <br />
                    
                </blockquote>


                {/* Social Icons */}
                <div className="flex space-x-6">
                    <a
                        href="https://facebook.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Facebook"
                        className="hover:text-[#81dbfe] transition"
                    >
                        <Facebook size={24} />
                    </a>
                    <a
                        href="https://twitter.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Twitter"
                        className="hover:text-[#7e42e2] transition"
                    >
                        <Twitter size={24} />
                    </a>
                    <a
                        href="https://instagram.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        className="hover:text-[#c17cff] transition"
                    >
                        <Instagram size={24} />
                    </a>
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Github"
                        className="hover:text-[#81dbfe] transition"
                    >
                        <Github size={24} />
                    </a>
                </div>
            </div>

            {/* Bottom copyright */}
            <div className="mt-12 text-center text-purple-600 text-sm select-none">
                &copy; {new Date().getFullYear()} GenixBill. All rights reserved.
            </div>
        </footer>
    );
}

export default Footer;
