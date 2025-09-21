import React from "react";

export default function Navbar() {
  return (
    <nav className="w-full bg-gradient-to-r from-[#04203a] to-[#071f3a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Left: Brand / Legacy Website */}
          <div className="flex-shrink-0">
            <a href="/" className="flex items-center">
              <span className="inline-block w-3 h-3 bg-blue-400 rounded-full mr-3" />
              <span className="text-lg font-semibold tracking-wide">Legacy Website</span>
            </a>
          </div>

          {/* Right: Nav links */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <a
              href="/"
              className="text-sm font-medium hover:text-blue-300 transition-colors duration-150"
            >
              Home
            </a>
            <a
              href="/about"
              className="text-sm font-medium hover:text-blue-300 transition-colors duration-150"
            >
              About
            </a>
            <a
              href="/contact"
              className="text-sm font-medium hover:text-blue-300 transition-colors duration-150"
            >
              Contact Us
            </a>
          </div>

          {/* Mobile: simple hamburger toggler (purely visual - no JS) */}
          <div className="md:hidden">
            <button
              type="button"
              aria-label="open menu"
              className="inline-flex items-center justify-center p-2 rounded-md hover:bg-white/5 focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile: stacked links (visible on small screens) */}
      <div className="md:hidden px-4 pb-4">
        <div className="flex flex-col space-y-2">
          <a href="/" className="text-sm font-medium hover:text-blue-300 transition-colors duration-150">
            Home
          </a>
          <a href="/about" className="text-sm font-medium hover:text-blue-300 transition-colors duration-150">
            About
          </a>
          <a href="/contact" className="text-sm font-medium hover:text-blue-300 transition-colors duration-150">
            Contact Us
          </a>
        </div>
      </div>
    </nav>
  );
}
