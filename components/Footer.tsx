import React from 'react';
import { Facebook, Instagram, Youtube, Twitter, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-gray-400 pt-20 pb-10 overflow-hidden relative">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#EA002A] opacity-[0.03] blur-[100px] -mr-48 -mt-48 rounded-full"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand & Newsletter */}
          <div className="space-y-8">
            <Link href="/" className="flex items-center gap-3">
              <div>
                <Image src="/burger.png" alt="Burger Labs" width={28} height={28} className="" />
              </div>
              <span className="font-black text-2xl text-white tracking-tighter uppercase italic">
                Burger<span className="text-[#EA002A]">Lab</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs">
              Crafting more than just burgers. We're on a mission to deliver the ultimate flavor experience to your doorstep.
            </p>
            <div className="space-y-4">
              <h4 className="text-white font-bold text-sm uppercase tracking-widest">Join the Lab</h4>
              <div className="relative group">
                <input 
                  type="email" 
                  placeholder="Enter your email"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-4 pr-12 text-sm focus:outline-none focus:border-[#EA002A] focus:bg-white/10 transition-all"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#EA002A] p-2 rounded-lg text-white hover:bg-red-700 transition-colors">
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:pl-8">
            <h3 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Explore</h3>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link href="#" className="hover:text-[#EA002A] transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-[#EA002A] opacity-0 group-hover:opacity-100 transition-all"></span>Our Menu</Link></li>
              <li><Link href="#" className="hover:text-[#EA002A] transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-[#EA002A] opacity-0 group-hover:opacity-100 transition-all"></span>Special Offers</Link></li>
              <li><Link href="#" className="hover:text-[#EA002A] transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-[#EA002A] opacity-0 group-hover:opacity-100 transition-all"></span>Store Locator</Link></li>
              <li><Link href="#" className="hover:text-[#EA002A] transition-colors flex items-center gap-2 group"><span className="w-1.5 h-1.5 rounded-full bg-[#EA002A] opacity-0 group-hover:opacity-100 transition-all"></span>Track Order</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Company</h3>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link href="#" className="hover:text-[#EA002A] transition-colors">About Burger Lab</Link></li>
              <li><Link href="#" className="hover:text-[#EA002A] transition-colors">Scholarship Program</Link></li>
              <li><Link href="#" className="hover:text-[#EA002A] transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-[#EA002A] transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-[#EA002A] transition-colors text-[#EA002A]">Careers</Link></li>
            </ul>
          </div>

          {/* Get In Touch */}
          <div className="space-y-8">
            <div>
              <h3 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Contact</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-[#EA002A] shrink-0" />
                  <span>Main Boulevard, Gulberg III, Lahore, Pakistan</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={18} className="text-[#EA002A] shrink-0" />
                  <span>111-111-532</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={18} className="text-[#EA002A] shrink-0" />
                  <span>hello@burgerlab.com</span>
                </li>
              </ul>
            </div>
            {/* Socials */}
            <div className="flex gap-4">
              {[
                { icon: Facebook, color: 'hover:bg-blue-600' },
                { icon: Instagram, color: 'hover:bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500' },
                { icon: Youtube, color: 'hover:bg-red-600' },
                { icon: Twitter, color: 'hover:bg-sky-500' }
              ].map((social, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className={`w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white transition-all transform hover:-translate-y-1 ${social.color}`}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Apps & Copyright */}
        <div className="pt-10 border-t border-white/5 flex flex-col lg:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:opacity-80 transition-opacity">
              <img src="https://upload.wikimedia.org/wikipedia/commons/3/3c/Download_on_the_App_Store_Badge.svg" alt="App Store" className="h-8 md:h-10" />
            </Link>
            <Link href="#" className="hover:opacity-80 transition-opacity">
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-8 md:h-10" />
            </Link>
          </div>
          
          <div className="flex flex-col items-center lg:items-end gap-1">
            <p className="text-xs tracking-wider">© 2025 BURGER LAB. ALL RIGHTS RESERVED.</p>
            <p className="text-[10px] text-gray-600 flex items-center gap-1">
              DESIGNED BY <span className="text-white font-bold tracking-tighter italic uppercase underline decoration-[#EA002A] decoration-2">DevClyst</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}