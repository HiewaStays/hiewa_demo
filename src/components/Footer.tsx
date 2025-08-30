import React from 'react';
import { Instagram, Facebook, Twitter } from 'lucide-react';
import Link from 'next/link';
import { Button } from './ui/button';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* About Section */}
        <div>
          <h4 className="text-lg font-bold text-white mb-4">Hiewa Stays & Trails</h4>
          <p className="text-sm">
            Discover a hidden paradise in the Eastern Ghats. We offer a unique eco-tourism experience with serene stays and thrilling trails.
          </p>
          <div className="flex space-x-4 mt-4">
            <a href="#" aria-label="Instagram" className="hover:text-white transition-colors">
              <Instagram size={24} />
            </a>
            <a href="#" aria-label="Facebook" className="hover:text-white transition-colors">
              <Facebook size={24} />
            </a>
            <a href="#" aria-label="Twitter" className="hover:text-white transition-colors">
              <Twitter size={24} />
            </a>
          </div>
        </div>
        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
            <li><Link href="/stays" className="hover:text-white transition-colors">Stays</Link></li>
            <li><Link href="/trails" className="hover:text-white transition-colors">Trails</Link></li>
            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>
        {/* Contact Info */}
        <div>
          <h4 className="text-lg font-bold text-white mb-4">Contact</h4>
          <p className="text-sm">
            <span className="block">Vanjangi Hills, Eastern Ghats</span>
            <span className="block">Visakhapatnam, Andhra Pradesh</span>
            <span className="block mt-2">hiewastays@example.com</span>
            <span className="block">+91-9876543210</span>
          </p>
        </div>
        {/* Newsletter (Placeholder) */}
        <div>
          <h4 className="text-lg font-bold text-white mb-4">Newsletter</h4>
          <p className="text-sm">
            Stay updated with our latest offers and news.
          </p>
          <form className="mt-4">
            <input
              type="email"
              placeholder="Your email"
              className="w-full p-2 rounded text-gray-900"
            />
            <Button className="w-full mt-2 bg-blue-600 hover:bg-blue-700">
              Subscribe
            </Button>
          </form>
        </div>
      </div>
      <div className="container mx-auto px-4 text-center mt-8 pt-8 border-t border-gray-700">
        <p className="text-sm">&copy; {new Date().getFullYear()} Hiewa Stays & Trails. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
