import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / App Name */}
          <Link to="/" className="text-xl font-bold text-gray-900 tracking-tight">
            PLMM
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-600 hover:text-gray-900 font-medium">
              Home
            </Link>
            <Link to="/dashboard" className="text-gray-600 hover:text-gray-900 font-medium">
              Dashboard
            </Link>
            <Link to="/mentors" className="text-gray-600 hover:text-gray-900 font-medium">
              Mentors
            </Link>
            <Link to="/ai-quiz" className="text-gray-600 hover:text-gray-900 font-medium">
              AI Quiz
            </Link>
          </div>

          {/* Desktop Login Button */}
          <div className="hidden md:flex items-center">
            <Link
              to="/login"
              className="px-4 py-2 rounded-md bg-gray-900 text-white text-sm font-medium hover:bg-gray-700 transition"
            >
              Login
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-3 space-y-2">
          <Link to="/" onClick={() => setMenuOpen(false)} className="block py-2 text-gray-700 font-medium">
            Home
          </Link>
          <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="block py-2 text-gray-700 font-medium">
            Dashboard
          </Link>
          <Link to="/mentors" onClick={() => setMenuOpen(false)} className="block py-2 text-gray-700 font-medium">
            Mentors
          </Link>
          <Link to="/ai-quiz" onClick={() => setMenuOpen(false)} className="block py-2 text-gray-700 font-medium">
            AI Quiz
          </Link>
          <Link
            to="/login"
            onClick={() => setMenuOpen(false)}
            className="block mt-2 text-center px-4 py-2 rounded-md bg-gray-900 text-white font-medium"
          >
            Login
          </Link>
        </div>
      )}
    </nav>
  );
}
