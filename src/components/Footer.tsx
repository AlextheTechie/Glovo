import React from 'react';
import { ShoppingBag, Instagram, Twitter, Facebook, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark text-white pt-24 pb-12">
      <div className="max-w-[1440px] mx-auto px-10">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-3 h-3 bg-primary rounded-[2px]" />
              <span className="font-display font-black text-3xl tracking-tighter uppercase">
                Glovo
              </span>
            </div>
            <p className="text-white/60 max-w-sm text-lg leading-relaxed mb-8 font-medium">
              Lagos' most reliable on-demand delivery platform. We bring your city to your doorstep in minutes.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-dark transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-dark transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-dark transition-all">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-black text-xs uppercase tracking-[2px] mb-8 text-primary">Company</h4>
            <ul className="space-y-4 text-white/60 font-medium text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Career</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Become a Rider</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-black text-xs uppercase tracking-[2px] mb-8 text-primary">Support</h4>
            <ul className="space-y-4 text-white/60 font-medium text-sm">
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Cookies</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm font-medium">
            © {new Date().getFullYear()} Glovo Technology Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-gray-500 text-sm font-bold">
            Built for Nigeria <span className="text-red-500">❤️</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
