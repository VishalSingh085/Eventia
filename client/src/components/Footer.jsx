import React from "react";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-slate-900 via-purple-900/20 to-black text-slate-300 mt-12 border-t border-slate-800 pt-10 pb-6">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-10 text-center md:text-left">
        

        {/* Center: Logo / Info */}
        <div className="max-w-md">
          {/* <h3 className="text-white font-semibold text-lg mb-2">Eventia</h3> */}
          <p className="text-sm text-slate-400 leading-relaxed">
            Discover and book amazing events near you — from concerts and food
            fests to workshops. Experience moments that matter.
          </p>
        </div>

        
        {/* Right: Creator Credit */}
        <div className="text-sm text-slate-400">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="text-white font-semibold">Eventia</span>
          </p>
          <p>
            Crafted with ❤️ by{" "}
            <span className="text-pink-500 font-medium">Vivekraj</span>
          </p>
        </div>
      </div>

      {/* Bottom Divider Line */}
      {/* <div className="border-t border-slate-800 mt-8 pt-4 text-center text-xs text-slate-500">
        Inspired by <span className="text-white font-semibold">BookMyShow</span>
      </div> */}
    </footer>
  );
}
