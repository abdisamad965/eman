import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#F5F5DC]/90 backdrop-blur-md shadow-md">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-[#B08C42] tracking-wide">
          Beauty Lounge
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-[#333] font-medium">
          <li>
            <a href="#welcome" className="hover:text-[#B08C42] transition">
              Welcome
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-[#B08C42] transition">
              About
            </a>
          </li>
          <li>
            <a href="#services" className="hover:text-[#B08C42] transition">
              Services
            </a>
          </li>
          <li>
            <a href="#gallery" className="hover:text-[#B08C42] transition">
              Gallery
            </a>
          </li>
          <li>
            <Link
              to="/pos"
              className="bg-[#B08C42] text-white px-4 py-2 rounded-full hover:bg-[#a07d35] transition"
            >
              Login
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#B08C42]"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#F5F5DC] text-center py-4 space-y-4">
          <a
            href="#welcome"
            className="block text-[#333] hover:text-[#B08C42] transition"
            onClick={() => setMenuOpen(false)}
          >
            Welcome
          </a>
          <a
            href="#about"
            className="block text-[#333] hover:text-[#B08C42] transition"
            onClick={() => setMenuOpen(false)}
          >
            About
          </a>
          <a
            href="#services"
            className="block text-[#333] hover:text-[#B08C42] transition"
            onClick={() => setMenuOpen(false)}
          >
            Services
          </a>
          <a
            href="#gallery"
            className="block text-[#333] hover:text-[#B08C42] transition"
            onClick={() => setMenuOpen(false)}
          >
            Gallery
          </a>
          <Link
            to="/pos"
            className="inline-block bg-[#B08C42] text-white px-6 py-2 rounded-full hover:bg-[#a07d35] transition"
            onClick={() => setMenuOpen(false)}
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
}
