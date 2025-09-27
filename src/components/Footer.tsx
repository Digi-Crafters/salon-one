import React from "react";
import {
  Scissors,
  Instagram,
  Facebook,
  Twitter,
  MapPin,
  Phone,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-neutral-950 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start mb-4">
              <Scissors className="w-6 h-6 text-white rotate-45 mr-3" />
              <h3 className="text-2xl font-serif text-white">Lumina Salon</h3>
            </div>
            <p className="text-gray-400 text-sm font-serif italic">
              Where Beauty Meets Artistry
            </p>
          </div>
          <div className="text-center">
            <h4 className="text-white font-serif mb-4">Visit Us</h4>
            <div className="space-y-2 text-gray-400 text-sm">
              <div className="flex items-center justify-center">
                <MapPin className="w-4 h-4 mr-2" />
                <span>Mysuru, Karnataka</span>
              </div>
              <div className="flex items-center justify-center">
                <Phone className="w-4 h-4 mr-2" />
                <span>+91 9999 12345</span>
              </div>
            </div>
          </div>
          <div className="text-center md:text-right">
            <h4 className="text-white font-serif mb-4">Connect</h4>
            <div className="flex justify-center md:justify-end space-x-4 mb-3">
              <Instagram className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Facebook className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              <Twitter className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
            </div>
            <p className="text-gray-400 text-sm">
              Mon-Sat: 9AM-8PM
              <br />
              Sun: 10AM-6PM
            </p>
          </div>
        </div>
        <div className="flex items-center justify-center mb-6">
          <div className="h-px bg-white/10 w-full max-w-md" />
          <Scissors className="mx-4 w-4 h-4 text-white/30 rotate-45" />
          <div className="h-px bg-white/10 w-full max-w-md" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
