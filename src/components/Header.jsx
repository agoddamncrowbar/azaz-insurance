import React, { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-3">
          {/* Logo & Tagline */}
          <div className="flex-col items-center space-x-2">
            <img
              src="/logo.png"
              alt="AZAZ Insurance Logo"
              className="w-28 h-auto object-contain"
              onError={(e) => {
                e.currentTarget.src = "/azaz.svg";
                e.currentTarget.onerror = null;
              }}
            />
            <div className="flex flex-col leading-tight">
              <span className="text-xs text-gray-500 italic tracking-wide">
                Confidence in every cover
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="/#home" className="text-gray-700 hover:text-blue-600 font-medium transition">Home</a>
            <a href="/#services" className="text-gray-700 hover:text-blue-600 font-medium transition">Services</a>
            <a href="/about" className="text-gray-700 hover:text-blue-600 font-medium transition">About</a>
            <a href="/#contact" className="text-gray-700 hover:text-blue-600 font-medium transition">Contact</a>
          </nav>

          {/* Contact Info + Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center text-gray-600 space-x-2">
              <i className="fas fa-phone text-blue-600"></i>
              <span className="text-sm font-medium">+254 712 661 514</span>
            </div>
            <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
              Get Quote
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t shadow-sm">
            <nav className="flex flex-col py-3 space-y-3">
              <a href="#home" className="text-gray-700 hover:text-blue-600 font-medium px-4">Home</a>
              <a href="#services" className="text-gray-700 hover:text-blue-600 font-medium px-4">Services</a>
              <a href="#about" className="text-gray-700 hover:text-blue-600 font-medium px-4">About</a>
              <a href="#contact" className="text-gray-700 hover:text-blue-600 font-medium px-4">Contact</a>
              <div className="px-4 pt-3 border-t">
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition w-full">
                  Get Quote
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
