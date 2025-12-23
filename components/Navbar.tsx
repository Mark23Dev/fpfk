'use client';

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="sticky top-0 z-50 bg-purple-900 text-white shadow-md">
      <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
        
        {/* Logo / Church Name */}
        <div className="flex items-center space-x-3 text-xl font-semibold tracking-wide">
          <img src="/fpfk-logo.png" alt="FPFK Rombo Logo" className="h-10" />
          <Link href="/" className="hover:text-purple-200 transition">
            FPFK Rombo
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8 text-base font-medium">
          <Link href="/" className="hover:text-yellow-300 transition">Home</Link>
          <Link href="/about" className="hover:text-yellow-300 transition">About</Link>
          <Link href="/sermons" className="hover:text-yellow-300 transition">Sermons</Link>
          <Link href="/ministries" className="hover:text-yellow-300 transition">Ministries</Link>
          <Link href="/events" className="hover:text-yellow-300 transition">Events</Link>
          <Link href="/contact" className="hover:text-yellow-300 transition">Contact</Link>
        </div>

        {/* Give Button (Desktop) */}
        <div className="hidden md:block">
          <Link
            href="/give"
            className="rounded-lg bg-yellow-400 px-5 py-2 text-purple-900 font-semibold hover:bg-yellow-300 transition"
          >
            Give
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-400"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-purple-900 text-white px-6 pb-4 space-y-4 transition-all">
          <Link href="/" className="block hover:text-yellow-300 transition" onClick={() => setIsOpen(false)}>Home</Link>
          <Link href="/about" className="block hover:text-yellow-300 transition" onClick={() => setIsOpen(false)}>About</Link>
          <Link href="/sermons" className="block hover:text-yellow-300 transition" onClick={() => setIsOpen(false)}>Sermons</Link>
          <Link href="/ministries" className="block hover:text-yellow-300 transition" onClick={() => setIsOpen(false)}>Ministries</Link>
          <Link href="/events" className="block hover:text-yellow-300 transition" onClick={() => setIsOpen(false)}>Events</Link>
          <Link href="/contact" className="block hover:text-yellow-300 transition" onClick={() => setIsOpen(false)}>Contact</Link>
          <Link
            href="/give"
            className="block mt-2 rounded-lg bg-yellow-400 px-5 py-2 text-purple-900 font-semibold hover:bg-yellow-300 transition"
            onClick={() => setIsOpen(false)}
          >
            Give
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
