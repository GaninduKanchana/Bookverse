import { useContext, useMemo } from "react";
import { WishlistContext } from "../context/WishlistContext";
import { Link } from "react-router-dom";
import {
  FiHeart,
  FiBookOpen,
  FiLayers,
  FiArrowRight,
  FiEye,
  FiTrash2,
  FiFrown,
  FiTrendingUp,
  FiDollarSign,
  FiAlertOctagon,
  FiZap,
  FiCompass,
  FiActivity
} from "react-icons/fi";
import { FaTag } from "react-icons/fa";

function Wishlist() {
  const { wishlist, removeFromWishlist, clearWishlist } = useContext(WishlistContext);

  // Compute live analytical context parameters from the staged book nodes
  const stats = useMemo(() => {
    if (!wishlist || wishlist.length === 0) return { count: 0, totalValue: 0 };
    const totalValue = wishlist.reduce((acc, curr) => acc + (Number(curr.price) || 0), 0);
    return {
      count: wishlist.length,
      totalValue
    };
  }, [wishlist]);

  // Premium Pre-seeded Discovery Nodes to elegantly populate the UI when the wishlist is blank
  const curatedSuggestions = [
    { id: "1", title: "Neuromancer Chronicles", author: "William Gibson", genre: "Cyberpunk", price: 2450, image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=400" },
    { id: "2", title: "Architectures of Zero", author: "K. Vansz", genre: "Sci-Fi Deep Tech", price: 3100, image: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=400" },
    { id: "3", title: "The Sovereign Codebase", author: "Linus M. Sterling", genre: "Data Sovereignty", price: 1850, image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=400" }
  ];

  return (
    <div className="min-h-screen bg-[#0d0710] text-[#e5dee9] relative overflow-hidden pb-32 font-sans antialiased">
      
      {/* High Fidelity Fixed Ambient Glow Mesh */}
      <div className="fixed w-[900px] h-[900px] bg-[radial-gradient(circle,rgba(219,165,190,0.07)_0%,transparent_75%)] -top-[350px] -left-[200px] pointer-events-none rounded-full blur-3xl z-0"></div>
      <div className="fixed w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(225,158,158,0.05)_0%,transparent_75%)] top-[30%] -right-[250px] pointer-events-none rounded-full blur-3xl z-0"></div>

      <div className="max-w-6xl mx-auto px-4 md:px-6 relative z-10 space-y-10 mt-16">
        
        {/* LUXURY HERO HEADER PLATFORM AREA */}
        <div className="relative border border-white/[0.04] bg-gradient-to-b from-[#150d1a]/80 to-[#0e0812]/40 backdrop-blur-3xl rounded-3xl p-8 md:p-12 text-center flex flex-col items-center shadow-2xl overflow-hidden group">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(219,165,190,0.015)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#dba5be]/30 bg-[#dba5be]/5 text-[#dba5be] text-xs font-black tracking-widest uppercase mb-5 shadow-sm shadow-black/20">
            <FiLayers className="text-xs text-[#e19e9e]" /> Saved Asset Repository
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-3 text-white flex items-center gap-3">
            MY <span className="bg-gradient-to-r from-[#dba5be] via-[#e19e9e] to-[#ecd1dc] bg-clip-text text-transparent bg-[length:200%_auto]">WISHLIST</span>
            <FiHeart className="text-[#e19e9e] text-3xl md:text-5xl fill-[#e19e9e]/10 animate-pulse" />
          </h1>

          <p className="text-white/50 text-sm md:text-base font-light max-w-xl leading-relaxed tracking-wide px-4">
            Staged database index variables allocated for systematic integration inside checkout operations.
          </p>

          {/* DYNAMIC PIPELINE ANALYTICS SUMMARY MODULE */}
          {wishlist.length > 0 && (
            <div className="grid grid-cols-2 gap-4 md:gap-8 mt-8 pt-6 border-t border-white/[0.05] w-full max-w-lg font-mono uppercase tracking-wider text-xs">
              <div className="flex flex-col items-center p-3 rounded-xl bg-white/[0.01] border border-white/[0.03]">
                <span className="text-white/30 text-[10px] flex items-center gap-1 mb-1"><FiBookOpen className="text-[#dba5be]" /> Volume Load</span>
                <span className="text-white font-black text-sm">{stats.count} Allocated {stats.count === 1 ? 'Book' : 'Books'}</span>
              </div>
              <div className="flex flex-col items-center p-3 rounded-xl bg-white/[0.01] border border-white/[0.03]">
                <span className="text-white/30 text-[10px] flex items-center gap-1 mb-1"><FiDollarSign className="text-[#e19e9e]" /> Combined Matrix Value</span>
                <span className="text-[#e19e9e] font-black text-sm">LKR {stats.totalValue.toLocaleString()}</span>
              </div>
            </div>
          )}
        </div>

        {/* SYSTEM REPOSITORY OPERATIONS CONTROLS */}
        {wishlist.length > 0 && (
          <div className="flex justify-between items-center bg-white/[0.01] border border-white/[0.04] px-5 py-3.5 rounded-2xl backdrop-blur-xl">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/40">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              Cache Stream Operational
            </div>
            
            {/* Context Flush Trigger Action */}
            {clearWishlist && (
              <button 
                onClick={clearWishlist}
                className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-rose-400/70 hover:text-rose-400 px-3 py-1.5 rounded-lg border border-rose-500/10 hover:border-rose-500/30 bg-rose-500/[0.02] hover:bg-rose-500/[0.05] transition-all duration-300"
              >
                <FiAlertOctagon className="text-sm" /> Purge Entire Repository
              </button>
            )}
          </div>
        )}

        {/* CONDITION STATE SWITCHBOARD */}
        {wishlist.length === 0 ? (
          
          /* PREMIUM HOVER EMPTY STATE ENGINE ARCHITECTURE */
          <div className="space-y-16 animate-fadeIn">
            
            {/* Massive Immersive Luxury Centerpiece Card */}
            <div className="max-w-xl mx-auto text-center border border-white/[0.05] bg-gradient-to-b from-white/[0.03] to-transparent backdrop-blur-2xl rounded-3xl p-10 md:p-14 relative z-10 shadow-[0_30px_70px_rgba(0,0,0,0.5)] flex flex-col items-center group">
              
              {/* Internal Abstract Cyber-Glow Target */}
              <div className="absolute w-36 h-36 bg-[#e19e9e]/5 blur-2xl rounded-full top-6 pointer-events-none group-hover:bg-[#e19e9e]/10 transition-all duration-75"></div>
              
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 flex items-center justify-center text-3xl text-[#dba5be] mb-6 shadow-inner relative overflow-hidden group-hover:border-[#e19e9e]/30 transition-colors duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
                <FiCompass className="animate-spin-[spin_8s_linear_infinite] text-[#e19e9e]" />
              </div>
              
              <h2 className="text-2xl font-black text-white uppercase tracking-tight sm:text-3xl">
                Vault Matrix Vacant
              </h2>
              
              <p className="text-white/40 text-xs sm:text-sm mt-3 font-light leading-relaxed max-w-sm tracking-wide">
                There are currently no targeted data parameters cataloged in your local cache. Fill your repository with top-tier technical masterworks.
              </p>

              <Link
                to="/books"
                className="mt-8 inline-flex items-center gap-2.5 bg-gradient-to-r from-[#dba5be] via-[#e19e9e] to-[#ecd1dc] text-black px-8 py-3.5 rounded-xl font-black hover:scale-[1.03] transition-all duration-300 shadow-xl shadow-[#e19e9e]/10 uppercase tracking-widest text-xs relative overflow-hidden group"
              >
                <span>Initialize Asset Search</span>
                <FiArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* HIGH END POPULATED DISCOVERY CORRIDOR */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/[0.05] pb-4 gap-2">
                <div className="flex items-center gap-2">
                  <FiZap className="text-[#dba5be] text-lg animate-pulse" />
                  <h3 className="font-black tracking-widest uppercase text-xs text-white/80 font-mono">
                    System Recommendations // Curated Core Vectors
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-white/30 uppercase tracking-wider flex items-center gap-1.5">
                  <FiActivity className="text-emerald-500" /> Hot Streams Evaluated
                </span>
              </div>

              {/* Suggestions Grid Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {curatedSuggestions.map((book) => (
                  <div 
                    key={book.id} 
                    className="group border border-white/[0.03] bg-gradient-to-b from-white/[0.02] to-transparent rounded-2xl p-4 flex flex-col justify-between hover:border-white/10 hover:bg-white/[0.03] transition-all duration-300 shadow-lg"
                  >
                    <div>
                      {/* Book Thumbnail frame */}
                      <div className="h-44 bg-black/30 rounded-xl border border-white/[0.03] flex items-center justify-center p-4 relative overflow-hidden mb-4">
                        <img 
                          src={book.image} 
                          alt={book.title} 
                          className="h-full object-contain filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)] transform group-hover:scale-[1.03] transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <Link 
                            to={`/book/${book.id}`}
                            className="p-2.5 bg-white text-black rounded-full shadow-2xl hover:scale-110 transition-transform"
                          >
                            <FiEye className="text-sm" />
                          </Link>
                        </div>
                      </div>

                      {/* Info Text */}
                      <span className="text-[8px] font-mono uppercase tracking-wider text-[#dba5be]/60 border border-[#dba5be]/20 px-2 py-0.5 rounded bg-[#dba5be]/5 w-fit block mb-2">
                        {book.genre}
                      </span>
                      <h4 className="font-bold text-sm text-white/90 group-hover:text-[#e19e9e] transition-colors truncate">
                        {book.title}
                      </h4>
                      <p className="text-white/40 text-[11px] font-light truncate mb-3">by {book.author}</p>
                    </div>

                    {/* Footer Row */}
                    <div className="flex items-center justify-between pt-3 border-t border-white/[0.03] mt-2">
                      <span className="text-xs font-black text-white/80 font-mono">LKR {book.price.toLocaleString()}</span>
                      <Link 
                        to={`/book/${book.id}`}
                        className="text-[10px] uppercase font-mono font-black text-[#e19e9e] hover:text-white transition-colors flex items-center gap-1"
                      >
                        Details <FiArrowRight />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        ) : (

          /* HIGH-END INTERACTIVE MESH PRODUCT GRID */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 relative z-10">
            {wishlist.map((book) => {
              const bookId = book.id || book._id;
              return (
                <div
                  key={bookId}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.04] to-transparent backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:border-[#e19e9e]/30 hover:shadow-[0_20px_50px_rgba(225,158,158,0.1)]"
                >
                  
                  {/* ASSET MEDIA DISPLAY FRAME */}
                  <div className="h-64 bg-[#050207]/40 border-b border-white/[0.02] flex items-center justify-center p-6 relative overflow-hidden group-hover:bg-black/20 transition-colors duration-300">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0 pointer-events-none"></div>
                    
                    <img
                      src={book.image || "https://via.placeholder.com/150"}
                      alt={book.title}
                      className="h-full max-w-full object-contain transform transition-transform duration-700 ease-out group-hover:scale-[1.04] group-hover:rotate-1 relative z-10 filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
                      loading="lazy"
                    />

                    {/* Inline Quick Display Overlay Button */}
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[1px] z-20">
                      <Link 
                        to={`/book/${bookId}`}
                        className="h-10 w-10 bg-white text-black rounded-full flex items-center justify-center shadow-2xl scale-75 group-hover:scale-100 transition-all duration-300 hover:scale-110"
                      >
                        <FiEye className="text-base" />
                      </Link>
                    </div>
                  </div>

                  {/* CORE METADATA BLOCK CONTEXT */}
                  <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                    
                    <div className="space-y-1">
                      {book.genre && (
                        <span className="inline-flex items-center gap-1 text-[9px] font-mono uppercase tracking-widest text-[#dba5be]/70 mb-1">
                          <FaTag className="text-[7px]" /> {book.genre}
                        </span>
                      )}
                      <h2 className="font-bold text-base md:text-lg text-white group-hover:text-[#e19e9e] transition-colors duration-300 line-clamp-1">
                        {book.title}
                      </h2>
                      <p className="text-white/40 text-xs font-mono truncate">
                        by {book.author || "Unknown Signature"}
                      </p>
                    </div>

                    {/* Financial Allocation Footprint Frame */}
                    <div className="flex items-center justify-between bg-white/[0.02] border border-white/5 rounded-xl px-3 py-2.5 group-hover:bg-white/[0.04] transition-colors">
                      <span className="text-[9px] uppercase tracking-wider font-mono text-white/30 flex items-center gap-1">
                        <FiTrendingUp className="text-[#dba5be]" /> Pricing Matrix
                      </span>
                      <div className="flex items-baseline gap-0.5">
                        <span className="text-[9px] font-black text-[#e19e9e] mr-0.5">LKR</span>
                        <span className="text-base font-black text-white tracking-tight">
                          {(Number(book.price) || 0).toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* TWO-CHANNEL ACCESS CONTROL ASSIGNMENT FOOTER */}
                    <div className="flex gap-2 pt-2 border-t border-white/[0.04]">
                      <Link
                        to={`/book/${bookId}`}
                        className="flex-1 bg-gradient-to-r from-white/[0.06] to-white/[0.01] border border-white/10 text-white hover:border-[#dba5be]/40 hover:text-[#dba5be] text-center py-2.5 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-1.5"
                      >
                        Inspect Node
                      </Link>

                      <button
                        onClick={() => removeFromWishlist(bookId)}
                        className="bg-rose-950/10 hover:bg-rose-500 border border-rose-500/10 hover:border-transparent text-rose-400 hover:text-black px-3.5 py-2.5 rounded-xl transition-all duration-300 flex items-center justify-center text-xs"
                        title="Delete entry payload"
                      >
                        <FiTrash2 />
                      </button>
                    </div>

                  </div>

                </div>
              );
            })}
          </div>

        )}

      </div>
    </div>
  );
}

export default Wishlist;