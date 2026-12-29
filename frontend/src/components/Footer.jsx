import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

import {
  FaBookOpen,
  FaUser,
  FaShoppingCart,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaBolt,
  FaLock,
  FaTruck,
  FaMobileAlt,
  FaTools,
  FaCreditCard,
  FaHeadset,
  FaHome,
  FaInfoCircle,
  FaPhoneAlt,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="relative bg-[#1d1a1c] text-[#fefefe] w-full border-t border-[#e29e9e]/20">
      {/* Glow effects using new colours */}
      <div className="absolute w-[600px] h-[600px] bg-[#e29e9e] blur-3xl opacity-10 -top-40 -left-40 rounded-full pointer-events-none"></div>
      <div className="absolute w-[600px] h-[600px] bg-[#dca5bf] blur-3xl opacity-10 bottom-0 right-0 rounded-full pointer-events-none"></div>

      {/* MAIN FOOTER */}
      <div className="relative z-10 max-w-[1700px] mx-auto px-6 lg:px-20 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-16">

        {/* BRAND SECTION */}
        <div className="lg:col-span-2">
          <img
            src={logo}
            alt="BookVerse"
            className="h-28 mb-5 object-contain drop-shadow-lg"
          />
          <p className="text-[#fefefe]/70 leading-relaxed max-w-xl text-sm md:text-base">
            BookVerse is your modern digital bookstore built for passionate readers.
            Explore best sellers, trending releases, educational books, fiction worlds,
            and immersive reading experiences from one beautiful platform.
          </p>

          {/* FIXED RESPONSIVE STATS CARDS CONTAINER */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8">
            <div className="bg-white/5 backdrop-blur-sm border border-[#e29e9e]/30 rounded-xl p-4 text-center transition hover:bg-[#e29e9e]/10 hover:border-[#e29e9e]/50">
              <h3 className="text-3xl font-bold text-[#e29e9e]">10K+</h3>
              <div className="flex items-center justify-center gap-2 mt-1 text-[#fefefe]/60 text-sm">
                <FaBookOpen /> Books
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-[#dca5bf]/30 rounded-xl p-4 text-center transition hover:bg-[#dca5bf]/10 hover:border-[#dca5bf]/50">
              <h3 className="text-3xl font-bold text-[#dca5bf]">5K+</h3>
              <div className="flex items-center justify-center gap-2 mt-1 text-[#fefefe]/60 text-sm">
                <FaUser /> Readers
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-[#e29e9e]/30 rounded-xl p-4 text-center transition hover:bg-[#e29e9e]/10">
              <h3 className="text-3xl font-bold text-[#e29e9e]">24/7</h3>
              <div className="flex items-center justify-center gap-2 mt-1 text-[#fefefe]/60 text-sm">
                <FaHeadset /> Support
              </div>
            </div>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-[#e29e9e] text-xl font-bold mb-6 border-l-3 border-[#e29e9e] pl-3">
            Quick Links
          </h3>
          <ul className="space-y-4 text-[#fefefe]/70">
            <li>
              <Link to="/" className="flex items-center gap-3 hover:text-[#e29e9e] transition group">
                <FaHome className="group-hover:scale-110 transition-transform" /> Home
              </Link>
            </li>
            <li>
              <Link to="/books" className="flex items-center gap-3 hover:text-[#e29e9e] transition group">
                <FaBookOpen className="group-hover:scale-110 transition-transform" /> Books
              </Link>
            </li>
            <li>
              <Link to="/about" className="flex items-center gap-3 hover:text-[#e29e9e] transition group">
                <FaInfoCircle className="group-hover:scale-110 transition-transform" /> About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="flex items-center gap-3 hover:text-[#e29e9e] transition group">
                <FaPhoneAlt className="group-hover:scale-110 transition-transform" /> Contact
              </Link>
            </li>
            <li>
              <Link to="/cart" className="flex items-center gap-3 hover:text-[#e29e9e] transition group">
                <FaShoppingCart className="group-hover:scale-110 transition-transform" /> Cart
              </Link>
            </li>
            <li>
              <Link to="/profile" className="flex items-center gap-3 hover:text-[#e29e9e] transition group">
                <FaUser className="group-hover:scale-110 transition-transform" /> Profile
              </Link>
            </li>
          </ul>
        </div>

        {/* FEATURES */}
        <div>
          <h3 className="text-[#dca5bf] text-xl font-bold mb-6 border-l-3 border-[#dca5bf] pl-3">
            Features
          </h3>
          <ul className="space-y-4 text-[#fefefe]/70">
            <li className="flex items-center gap-3"><FaBolt /> Fast Browsing</li>
            <li className="flex items-center gap-3"><FaLock /> Secure Login</li>
            <li className="flex items-center gap-3"><FaTruck /> Live Tracking</li>
            <li className="flex items-center gap-3"><FaCreditCard /> Smooth Checkout</li>
            <li className="flex items-center gap-3"><FaMobileAlt /> Responsive Design</li>
            <li className="flex items-center gap-3"><FaTools /> Admin Dashboard</li>
          </ul>
        </div>

        {/* NEWSLETTER + SOCIALS */}
        <div>
          <h3 className="text-[#e29e9e] text-xl font-bold mb-6 border-l-3 border-[#e29e9e] pl-3">
            Newsletter
          </h3>
          <p className="text-[#fefefe]/70 text-sm mb-5 leading-relaxed">
            Subscribe for discounts, new arrivals, trending releases and exclusive updates.
          </p>
          <div className="space-y-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-white/5 border border-[#e29e9e]/30 rounded-xl p-3 text-[#fefefe] placeholder-[#fefefe]/40 outline-none focus:ring-2 focus:ring-[#e29e9e] transition"
            />
            <button
              className="w-full bg-gradient-to-r from-[#e29e9e] to-[#dca5bf] py-3 rounded-xl font-bold hover:opacity-90 transition shadow-md text-[#1d1a1c]"
            >
              Subscribe
            </button>
          </div>

          {/* Social Icons */}
          <div className="flex gap-3 mt-8">
            <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-[#e29e9e] hover:text-[#1d1a1c] transition text-[#fefefe]">
              <FaFacebookF />
            </a>
            <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-[#dca5bf] hover:text-[#1d1a1c] transition text-[#fefefe]">
              <FaInstagram />
            </a>
            <a href="#" className="bg-white/5 p-3 rounded-full hover:bg-[#e29e9e] hover:text-[#1d1a1c] transition text-[#fefefe]">
              <FaTwitter />
            </a>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="relative z-10 border-t border-[#e29e9e]/20">
        <div className="max-w-[1700px] mx-auto px-6 py-6 flex flex-col lg:flex-row items-center justify-between gap-4 text-sm text-[#fefefe]/50">
          <p>© {new Date().getFullYear()} BookVerse. All rights reserved.</p>
          
          {/* LINK CONFIGURATION UPDATED HERE */}
          <div className="flex flex-wrap gap-6">
            <Link to="/privacy" className="hover:text-[#e29e9e] transition">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-[#e29e9e] transition">
              Terms of Service
            </Link>
            <Link to="/help" className="hover:text-[#e29e9e] transition">
              Help Center
            </Link>
          </div>
          
        </div>
      </div>
    </footer>
  );
}

export default Footer;