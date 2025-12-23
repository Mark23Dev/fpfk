'use client';
import { useEffect, useState } from "react";

const Footer = () => {
  const [year, setYear] = useState<number>(new Date().getFullYear());

  return (
    <footer className="bg-blue-950 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8 mb-12 border-b border-blue-800 pb-12">
        
        {/* Brand */}
        <div>
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <img src="/fpfk-logo.png" alt="" className="h-10" />
            FPFK Rombo
          </h3>
          <p className="text-blue-200 text-sm leading-relaxed">
            Proclaiming the gospel of Jesus Christ to Rombo and beyond. Join us as we grow in faith and love together.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold mb-4 text-amber-500">Quick Links</h4>
          <ul className="space-y-2 text-sm text-blue-200">
            <li><a href="#" className="hover:text-white transition">About Us</a></li>
            <li><a href="#" className="hover:text-white transition">Our Ministries</a></li>
            <li><a href="#" className="hover:text-white transition">Sermon Archive</a></li>
            <li><a href="#" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Ministries */}
        <div>
          <h4 className="font-bold mb-4 text-amber-500">Ministries</h4>
          <ul className="space-y-2 text-sm text-blue-200">
            <li><a href="#" className="hover:text-white transition">Youth Fellowship</a></li>
            <li><a href="#" className="hover:text-white transition">Mid-week Fellowship</a></li>
            <li><a href="#" className="hover:text-white transition">Sunday School</a></li>
            <li><a href="#" className="hover:text-white transition">Mid-week Prayers</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="font-bold mb-4 text-amber-500">Stay Connected</h4>
          <p className="text-sm text-blue-200 mb-4">Subscribe to our weekly newsletter.</p>
          <div className="flex">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-2 rounded-l-lg text-gray-900 focus:outline-none"
            />
            <button className="bg-amber-500 px-4 py-2 rounded-r-lg font-bold hover:bg-amber-600 transition">
              Go
            </button>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="text-center text-blue-400 text-sm">
        &copy; {year} FPFK Rombo Church. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
