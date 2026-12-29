import { Link } from "react-router-dom";
import { useContext, useState, useEffect } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import logo from "../assets/logo.png";

import {
  FiHome,
  FiBookOpen,
  FiGrid,
  FiZap,
  FiInfo,
  FiPhone,
  FiHeart,
  FiShoppingCart,
  FiUser,
  FiMenu,
  FiUsers,
  FiMessageSquare,
  FiLogOut
} from "react-icons/fi";

function Navbar() {
  const { cart } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext) || { wishlist: [] };

  const [user, setUser] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const syncUser = () => {
      const savedUser = localStorage.getItem("user");
      setUser(savedUser ? JSON.parse(savedUser) : null);
    };

    syncUser();

    window.addEventListener("storage", syncUser);      
    window.addEventListener("authChange", syncUser);     

    return () => {
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("authChange", syncUser);
    };
  }, []);

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setProfileOpen(false);
    setMenuOpen(false);
    window.dispatchEvent(new Event("authChange"));
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#1c1b1c] border-b border-white/10 w-full shadow-md">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 h-20 md:h-28 flex items-center justify-between gap-4">
        
        {/* LEFT ZONE */}
        <div className="flex items-center gap-4 flex-1 justify-start min-w-0">
          <button
            onClick={() => setMenuOpen(true)}
            className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/5 text-[#CC8E8A] text-2xl md:text-3xl flex items-center justify-center hover:bg-white/10 hover:scale-105 transition shrink-0"
            aria-label="Open navigation menu"
          >
            <FiMenu />
          </button>

          {/* Changed breakpoint to 2xl to prevent early crowding */}
          <div className="hidden 2xl:flex items-center gap-4 whitespace-nowrap">
            <Link className="flex items-center gap-1.5 text-base text-white hover:text-[#CC8E8A] transition" to="/">
              <FiHome className="text-xl" /> Home
            </Link>
            <Link className="flex items-center gap-1.5 text-base text-white hover:text-[#CC8E8A] transition" to="/books">
              <FiBookOpen className="text-xl" /> Books
            </Link>
            <Link className="flex items-center gap-1.5 text-base text-white hover:text-[#CC8E8A] transition" to="/categories">
              <FiGrid className="text-xl" /> Categories
            </Link>
            <Link className="flex items-center gap-1.5 text-base text-white hover:text-[#CC8E8A] transition" to="/services">
              <FiZap className="text-xl" /> Services
            </Link>
          </div>
        </div>

        {/* CENTER ZONE */}
        <div className="flex-none flex items-center justify-center px-4 z-10">
          <Link to="/" className="block">
            <img 
              src={logo} 
              alt="logo" 
              className="h-14 sm:h-16 md:h-24 max-w-[120px] sm:max-w-[180px] md:max-w-[220px] drop-shadow-lg object-contain transition-all" 
            />
          </Link>
        </div>

        {/* RIGHT ZONE */}
        <div className="flex items-center gap-3 md:gap-5 flex-1 justify-end min-w-0">
          {/* Changed breakpoint to 2xl to prevent early crowding */}
          <div className="hidden 2xl:flex items-center gap-4 whitespace-nowrap">
            <Link className="flex items-center gap-1.5 text-base text-white hover:text-[#CC8E8A] transition" to="/about">
              <FiInfo className="text-xl" /> About
            </Link>
            <Link className="flex items-center gap-1.5 text-base text-white hover:text-[#CC8E8A] transition" to="/contact">
              <FiPhone className="text-xl" /> Contact
            </Link>
          </div>

          {/* Action Icons group */}
          <div className="hidden 2xl:flex items-center gap-4 whitespace-nowrap">
            <Link to="/wishlist" className="relative flex items-center gap-1 text-white hover:text-[#CC8E8A] transition">
              <FiHeart className="text-xl md:text-2xl" />
              <span className="text-base">Wishlist</span>
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-[#CC8E8A] text-black text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-mono font-bold">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <Link to="/cart" className="relative flex items-center gap-1 text-white hover:text-[#CC8E8A] transition">
              <FiShoppingCart className="text-xl md:text-2xl" />
              <span className="text-base">Cart</span>
              {cart.length > 0 && (
                <span className="absolute -top-1.5 -right-2 bg-[#CC8E8A] text-black text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-mono font-bold">
                  {cart.length}
                </span>
              )}
            </Link>
          </div>

          {/* User Account Context */}
          <div className="whitespace-nowrap ml-1 shrink-0">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-full transition text-sm md:text-base border border-white/5"
                >
                  <FiUser className="text-lg md:text-xl text-[#CC8E8A]" />
                  {/* Strict max-width and truncate guards against layout breaking */}
                  <span className="text-white hidden sm:inline max-w-[70px] md:max-w-[100px] truncate">{user.username}</span>
                </button>
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-58 bg-[#2A2A2A] border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden">
                    <Link className="block px-4 py-2.5 text-white hover:bg-white/10 text-sm" to="/profile" onClick={() => setProfileOpen(false)}>Profile</Link>
                    
                    {user.role !== "admin" && (
                      <Link className="block px-4 py-2.5 text-white hover:bg-white/10 text-sm" to="/inbox" onClick={() => setProfileOpen(false)}>
                        Support Inbox
                      </Link>
                    )}
                    
                    <Link className="block px-4 py-2.5 text-white hover:bg-white/10 text-sm" to="/wishlist" onClick={() => setProfileOpen(false)}>Wishlist</Link>
                    <Link className="block px-4 py-2.5 text-white hover:bg-white/10 text-sm" to="/cart" onClick={() => setProfileOpen(false)}>Cart</Link>
                    <Link className="block px-4 py-2.5 text-white hover:bg-white/10 text-sm" to="/orders" onClick={() => setProfileOpen(false)}>Orders</Link>
                    
                    {user.role === "admin" && (
                      <>
                        <Link className="block px-4 py-2.5 text-[#CC8E8A] hover:bg-white/10 text-sm font-bold border-t border-white/5" to="/admin" onClick={() => setProfileOpen(false)}>Admin Console</Link>
                        <Link className="block px-4 py-2.5 text-[#CC8E8A] hover:bg-white/10 text-sm font-bold flex items-center gap-2" to="/admin/messages" onClick={() => setProfileOpen(false)}>
                          Messages Inbox
                        </Link>
                        <Link className="block px-4 py-2.5 text-[#CC8E8A] hover:bg-white/10 text-sm font-bold border-t border-b border-white/5 bg-[#CC8E8A]/5" to="/admin-reviews" onClick={() => setProfileOpen(false)}>
                          Review Console
                        </Link>
                      </>
                    )}
                    <button onClick={logout} className="w-full text-left px-4 py-2.5 text-red-400 hover:bg-red-500/10 text-sm transition flex items-center gap-2 border-t border-white/5">
                      <FiLogOut /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm md:text-base font-medium">
                <Link to="/login" className="text-white hover:text-[#CC8E8A] transition">Login</Link>
                <span className="text-white/20">|</span>
                <Link to="/register" className="text-white hover:text-[#CC8E8A] transition">Register</Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SIDE DRAWER OVERLAY */}
      {menuOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
          <div className="absolute left-0 top-0 w-72 sm:w-80 h-full bg-[#1c1b1c] p-6 text-white border-r border-white/10 overflow-y-auto flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-white/5">
                <span className="font-mono text-xs tracking-widest text-[#CC8E8A] uppercase font-bold">Navigation Menu</span>
                <button className="text-2xl text-white/60 hover:text-white transition" onClick={() => setMenuOpen(false)}>✕</button>
              </div>

              <div className="flex flex-col gap-1">
                {/* Updated fallback inside sidebar for screens below 2xl */}
                <div className="flex flex-col gap-1 2xl:hidden">
                  <Link to="/" onClick={() => setMenuOpen(false)} className="flex items-center gap-4 text-lg py-2.5 px-3 rounded-xl hover:bg-white/5 transition">
                    <FiHome className="text-xl text-[#CC8E8A]" /> Home
                  </Link>
                  <Link to="/books" onClick={() => setMenuOpen(false)} className="flex items-center gap-4 text-lg py-2.5 px-3 rounded-xl hover:bg-white/5 transition">
                    <FiBookOpen className="text-xl text-[#CC8E8A]" /> Books
                  </Link>
                  <Link to="/categories" onClick={() => setMenuOpen(false)} className="flex items-center gap-4 text-lg py-2.5 px-3 rounded-xl hover:bg-white/5 transition">
                    <FiGrid className="text-xl text-[#CC8E8A]" /> Categories
                  </Link>
                  <Link to="/about" onClick={() => setMenuOpen(false)} className="flex items-center gap-4 text-lg py-2.5 px-3 rounded-xl hover:bg-white/5 transition">
                    <FiInfo className="text-xl text-[#CC8E8A]" /> About
                  </Link>
                  <Link to="/contact" onClick={() => setMenuOpen(false)} className="flex items-center gap-4 text-lg py-2.5 px-3 rounded-xl hover:bg-white/5 transition">
                    <FiPhone className="text-xl text-[#CC8E8A]" /> Contact
                  </Link>
                  
                  <Link to="/wishlist" onClick={() => setMenuOpen(false)} className="flex items-center justify-between text-lg py-2.5 px-3 rounded-xl hover:bg-white/5 transition">
                    <div className="flex items-center gap-4">
                      <FiHeart className="text-xl text-[#CC8E8A]" /> Wishlist
                    </div>
                    {wishlist.length > 0 && (
                      <span className="bg-[#CC8E8A] text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center font-mono">
                        {wishlist.length}
                      </span>
                    )}
                  </Link>
                  <Link to="/cart" onClick={() => setMenuOpen(false)} className="flex items-center justify-between text-lg py-2.5 px-3 rounded-xl hover:bg-white/5 transition">
                    <div className="flex items-center gap-4">
                      <FiShoppingCart className="text-xl text-[#CC8E8A]" /> Cart
                    </div>
                    {cart.length > 0 && (
                      <span className="bg-[#CC8E8A] text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center font-mono">
                        {cart.length}
                      </span>
                    )}
                  </Link>
                  <div className="border-t border-white/5 my-2" />
                </div>

                {user && user.role !== "admin" && (
                  <Link to="/inbox" onClick={() => setMenuOpen(false)} className="flex items-center gap-4 text-lg py-2.5 px-3 rounded-xl hover:bg-white/5 transition">
                    Support Inbox
                  </Link>
                )}
                
                <Link to="/services" onClick={() => setMenuOpen(false)} className="flex items-center gap-4 text-lg py-2.5 px-3 rounded-xl hover:bg-white/5 transition">
                  <FiZap className="text-xl text-[#CC8E8A]" /> Services
                </Link>
                <Link to="/ebooks" onClick={() => setMenuOpen(false)} className="flex items-center gap-4 text-lg py-2.5 px-3 rounded-xl hover:bg-white/5 transition">
                  <FiBookOpen className="text-xl text-[#CC8E8A]" /> E-Book Library
                </Link>
                <Link to="/membership" onClick={() => setMenuOpen(false)} className="flex items-center gap-4 text-lg py-2.5 px-3 rounded-xl hover:bg-white/5 transition">
                  <FiUsers className="text-xl text-[#CC8E8A]" /> Membership
                </Link>
                <Link to="/feedback" onClick={() => setMenuOpen(false)} className="flex items-center gap-4 text-lg py-2.5 px-3 rounded-xl hover:bg-white/5 transition">
                  <FiMessageSquare className="text-xl text-[#CC8E8A]" /> Feedback
                </Link>
              </div>
            </div>

            <div className="pt-4 border-t border-white/5">
              {user ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-3 px-2">
                    <div className="w-9 h-9 rounded-full bg-[#CC8E8A]/10 text-[#CC8E8A] flex items-center justify-center text-sm font-bold">
                      {user.username.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-white truncate">{user.username}</p>
                    </div>
                  </div>
                  <button 
                    onClick={logout} 
                    className="w-full mt-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2"
                  >
                    <FiLogOut /> Logout
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <Link to="/login" onClick={() => setMenuOpen(false)} className="w-full bg-[#CC8E8A] hover:opacity-90 text-black font-bold text-center py-2 rounded-xl text-xs transition">
                    Login
                  </Link>
                  <Link to="/register" onClick={() => setMenuOpen(false)} className="w-full bg-white/5 hover:bg-white/10 text-white font-semibold text-center py-2 rounded-xl text-xs transition border border-white/10">
                    Register
                  </Link>
                </div>
              )}
            </div>

          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;