import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="h-[10vh] w-full bg-gradient-to-r from-black via-purple-950 to-black shadow-lg font-[Orbitron] z-50 relative">
      <div className="flex items-center justify-between px-6 h-full">
        
        
        <div className="flex items-center space-x-3">
          {/* Logo with glowing gradient ring */}
          <div className="p-[2px] rounded-full bg-gradient-to-tr from-purple-900 via-purple-600 to-purple-400 shadow-[0_0_20px_#7c3aed]">
            <div className="w-[42px] h-[42px] rounded-full bg-black flex items-center justify-center">
              <img
                src={logo}
                alt="logo"
                className="w-7 h-7 object-contain"
              />
            </div>
          </div>

          
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-[0.15em] transition duration-300">
            <span className="text-purple-400 hover:text-purple-300">Genix</span>
            <span className="text-purple-600 hover:text-purple-500">Bill</span>
          </h1>
        </div>

        
        <div className="hidden md:flex space-x-10 text-gray-300 font-medium">
          <NavLink to="/" text="Control Hub" />
          <NavLink to="/products" text="Catalog Vault" />
          <NavLink to="/add" text="Add Nexus" />
          <NavLink to="/bill" text="Bill Forge" />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-purple-400 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden flex flex-col items-center bg-black/95 backdrop-blur-md text-gray-200 font-medium py-6 space-y-6 animate-fadeIn shadow-xl border-t border-purple-800">
          <NavLink to="/" text="Control Hub" onClick={() => setIsOpen(false)} />
          <NavLink to="/products" text="Catalog Vault" onClick={() => setIsOpen(false)} />
          <NavLink to="/add" text="Add Nexus" onClick={() => setIsOpen(false)} />
          <NavLink to="/bill" text="Bill Forge" onClick={() => setIsOpen(false)} />
        </div>
      )}
    </nav>
  );
}


function NavLink({ to, text, onClick }) {
  return (
    <Link
      to={to}
      onClick={onClick}
      className="relative group text-lg tracking-wide"
    >
      <span className="hover:text-purple-400 transition duration-300">{text}</span>
      <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-purple-500 shadow-[0_0_8px_#a855f7] transition-all duration-500 group-hover:w-full"></span>
    </Link>
  );
}
