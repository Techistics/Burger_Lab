import React from 'react';
import { Facebook, Instagram, Youtube } from 'lucide-react';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-gray-50 text-gray-700 py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Logo & Social Icons */}
          <div className="flex flex-col items-center md:items-start">
            <Image src = '/burger.png' alt = 'Burger' width={60} height = {20}/>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:shadow-lg transition-shadow"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5 text-red-600" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:shadow-lg transition-shadow"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-pink-600" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center hover:shadow-lg transition-shadow"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-blue-600" />
              </a>
            </div>
          </div>

          {/* Column 1 */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">About Us</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-red-600 transition">Mitao Bhook</a></li>
              <li><a href="#" className="hover:text-red-600 transition">Mitao Bhook - Scholarship</a></li>
              <li><a href="#" className="hover:text-red-600 transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-red-600 transition">Careers</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Contact Us</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-red-600 transition">Store Locator</a></li>
              <li><a href="#" className="hover:text-red-600 transition">Track Order</a></li>
            </ul>
          </div>

          {/* Column 3 + App Store */}
          <div className="flex flex-col items-start">
            <h3 className="font-semibold text-gray-900 mb-3">Terms & Conditions</h3>
            <div className="mt-6 space-y-3">
              <a
                href="#"
                className="block w-full max-w-[150px]"
                aria-label="Download on App Store"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg"
                  alt="Download on the App Store"
                  className="h-10 w-auto"
                />
              </a>
              <a
                href="#"
                className="block w-full max-w-[150px]"
                aria-label="Get it on Google Play"
              >
                <img
                  src="data:image/jpeg;base64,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"
                  alt="Get it on Google Play"
                  className="h-20 w-full"
                />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="mt-10 pt-6 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600">
          <p>© 2025 KFC. All rights reserved</p>
          <div className="mt-3 md:mt-0 text-right">
            <p className="text-red-600 font-medium">Powered by</p>
            <p className="underline decoration-red-600">SimpleX Technology Solutions</p>
          </div>
        </div>
      </div>
    </footer>
  );
}