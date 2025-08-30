'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-gray-800">
          <span className="text-blue-600">HIEWA</span> STAYS
        </Link>
        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6 lg:space-x-8 text-sm lg:text-base font-medium">
          <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors">
            HOME
          </Link>
          <Link href="/stays" className="text-gray-600 hover:text-blue-600 transition-colors">
            STAYS
          </Link>
          <Link href="/trails" className="text-gray-600 hover:text-blue-600 transition-colors">
            TRAILS
          </Link>
          <Link href="/about" className="text-gray-600 hover:text-blue-600 transition-colors">
            ABOUT
          </Link>
          <Link href="/contact" className="text-gray-600 hover:text-blue-600 transition-colors">
            CONTACT
          </Link>
        </nav>
        {/* Mobile menu button */}
        <div className="md:hidden">
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg p-4 transition-all duration-300 ease-in-out">
          <nav className="flex flex-col space-y-4 font-medium">
            <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors" onClick={() => setIsOpen(false)}>
              HOME
            </Link>
            <Link href="/stays" className="text-gray-600 hover:text-blue-600 transition-colors" onClick={() => setIsOpen(false)}>
              STAYS
            </Link>
            <Link href="/trails" className="text-gray-600 hover:text-blue-600 transition-colors" onClick={() => setIsOpen(false)}>
              TRAILS
            </Link>
            <Link href="/about" className="text-gray-600 hover:text-blue-600 transition-colors" onClick={() => setIsOpen(false)}>
              ABOUT
            </Link>
            <Link href="/contact" className="text-gray-600 hover:text-blue-600 transition-colors" onClick={() => setIsOpen(false)}>
              CONTACT
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
