import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-10 mt-20 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* Brand Section */}
        <div>
          <h3 className="text-2xl font-bold text-white">GeekyFrontend</h3>
          <p className="mt-3 text-gray-400">
            Industry-tested interview kits for modern frontend engineers.
          </p>

          {/* Contact Info */}
          <div className="mt-5 space-y-3 text-sm">
            <p className="flex items-center gap-2">
              <Mail size={16} /> support@geekyfrontend.com
            </p>
            <p className="flex items-center gap-2">
              <Phone size={16} /> +91 98765 43210
            </p>
            <p className="flex items-center gap-2">
              <MapPin size={16} /> Remote — India
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <p className="font-semibold mb-4 text-white text-lg">Quick Links</p>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-white cursor-pointer transition">Kits</li>
            <li className="hover:text-white cursor-pointer transition">Pricing</li>
            <li className="hover:text-white cursor-pointer transition">FAQ</li>
            <li className="hover:text-white cursor-pointer transition">Contact Us</li>
          </ul>
        </div>

        {/* Legal */}
        <div>
     <ul className="space-y-2 text-gray-400">
  <li><Link to="/privacy-policy" className="hover:text-white transition">Privacy Policy</Link></li>
  <li><Link to="/refund-policy" className="hover:text-white transition">Refund Policy</Link></li>
  <li><Link to="/terms-and-conditions" className="hover:text-white transition">Terms & Conditions</Link></li>
</ul>
        </div>

        {/* Social Media */}
        <div>
          <p className="font-semibold mb-4 text-white text-lg">Connect With Us</p>
          <div className="flex gap-4 mt-3">
            <a href="#" className="hover:text-blue-400 transition">
              <Facebook size={20} />
            </a>
            <a href="#" className="hover:text-sky-400 transition">
              <Twitter size={20} />
            </a>
            <a href="#" className="hover:text-blue-500 transition">
              <Linkedin size={20} />
            </a>
            <a href="#" className="hover:text-pink-500 transition">
              <Instagram size={20} />
            </a>
          </div>
        </div>

      </div>

      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
        © 2025 <span className="text-white font-semibold">GeekyFrontend</span>. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
