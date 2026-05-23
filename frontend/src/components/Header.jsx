import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 flex-shrink-0">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">EJ</span>
            </div>
            <span className="hidden sm:inline text-xl font-bold text-gray-900">
              Elsevier Journals
            </span>
            <span className="sm:hidden text-lg font-bold text-gray-900">
              EJ
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600 transition">
              Home
            </Link>
            <Link to="/journals" className="text-gray-700 hover:text-blue-600 transition">
              Journals
            </Link>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition">
              About
            </a>
            <a href="#" className="text-gray-700 hover:text-blue-600 transition">
              Contact
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 space-y-2 border-t border-gray-200">
            <Link to="/" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Home
            </Link>
            <Link to="/journals" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Journals
            </Link>
            <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              About
            </a>
            <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded">
              Contact
            </a>
          </div>
        )}
      </nav>
    </header>
  );
}
