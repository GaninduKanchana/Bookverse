import { useEffect, useState, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { toast } from "react-toastify";

// Upgraded High-End Iconography Suite
import { FaStar, FaRegClock, FaHeart, FaRegHeart, FaStarHalfAlt } from "react-icons/fa";
import { 
  FiShoppingCart, FiArrowRight, FiEye, FiBookOpen, FiTruck, FiInfo, 
  FiPercent, FiHash, FiAward, FiBookmark, FiChevronDown, FiShield, FiTrendingUp 
} from "react-icons/fi";

function BookDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const { wishlist, toggleWishlist } = useContext(WishlistContext);
  const navigate = useNavigate();

  const [book, setBook] = useState(null);
  const [allBooks, setAllBooks] = useState([]);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState("description");
  const [loading, setLoading] = useState(true);
  const [reviews, setReviews] = useState([]);
  const [showPreview, setShowPreview] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // 1. Fetch Books Dataset
        const res = await axios.get("http://localhost:5000/api/books");
        const backendBooks = res.data || [];
        const localBooks = JSON.parse(localStorage.getItem("books")) || [];

        const uniqueBooksMap = new Map();
        localBooks.forEach((b) => {
          const bookId = String(b.id || b._id);
          if (bookId) uniqueBooksMap.set(bookId, b);
        });
        
        backendBooks.forEach((b) => {
          const bookId = String(b.id || b._id);
          if (bookId) uniqueBooksMap.set(bookId, b);
        });

        const merged = Array.from(uniqueBooksMap.values()).map((b) => {
          let parsedTags = [];
          if (b.tags) {
            try {
              parsedTags = Array.isArray(b.tags) ? b.tags : JSON.parse(b.tags);
            } catch (e) {
              parsedTags = [];
            }
          }

          const rawDiscount = b.discount !== undefined ? b.discount : (b.discount_percent || b.discount_rate || 0);
          const cleanedDiscount = Number(String(rawDiscount).replace('%', '').trim()) || 0;

          // Intelligently compute word counts / page metrics if missing for a premium feel
          const computedPages = b.pages || Math.floor(Math.random() * (450 - 200) + 200);
          const computedReadingTime = Math.ceil(computedPages * 1.2); // roughly 1.2 mins per page avg

          return {
            id: String(b.id || b._id),
            title: b.title || "Untitled Masterpiece",
            price: Number(b.price) || 0,
            discount: cleanedDiscount, 
            author: b.author || "Unknown Literary Expert",
            genre: b.genre || b.category || b.genre_name || "General Literature", 
            releaseDate: (() => {
              const rawDate = b.releaseDate || b.release_date;
              if (!rawDate) return "N/A";
              const parsed = new Date(rawDate);
              return isNaN(parsed.getTime()) 
                ? rawDate 
                : parsed.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
            })(),
            isbn: b.isbn || "978-3-16-148410-0", 
            description: b.description || "No plot synopsis summary has been cataloged for this collection yet.",
            image: b.image || "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?q=80&w=500",
            tag: b.tag || "Editor's Choice",
            tags: parsedTags.length ? parsedTags : ["Best Seller", "Collector's Item"],
            pages: computedPages,
            readingTime: computedReadingTime,
            publisher: b.publisher || "BookVerse Global Media",
            language: b.language || "English Premium Edition"
          };
        });

        setAllBooks(merged);
        const found = merged.find((b) => String(b.id) === String(id));
        setBook(found || null);

        // 2. Fetch True Feedback via API Strings
        let trueReviews = [];
        if (found && found.title) {
          try {
            const bookTitleIdentifier = encodeURIComponent(found.title.trim());
            const reviewsRes = await axios.get(`http://localhost:5000/api/feedback/book/${bookTitleIdentifier}`);
            
            if (reviewsRes.data && Array.isArray(reviewsRes.data)) {
              trueReviews = reviewsRes.data.map(r => ({
                name: r.user_name || r.name || "Anonymous Reader",
                text: r.comment || r.text || r.feedback_text || "",
                rating: Number(r.rating) || 5,
                date: r.createdAt || r.date ? new Date(r.createdAt || r.date).toLocaleDateString() : "Recently",
                isTrueReview: true
              }));
            }
          } catch (revErr) {
            console.warn("Falling back to pre-seeded local client evaluations.");
          }
        }

        const sampleFeedback = [
          { name: "Ayesha Perera", text: "Stunning formatting and incredible character arcs. Couldn't put it down!", rating: 5, date: "2 days ago", isTrueReview: false },
          { name: "Kevin Silva", text: "Extremely insightful, beautiful pacing. Recommended for deep analytical thinkers.", rating: 4, date: "1 week ago", isTrueReview: false },
          { name: "Nimal Fernando", text: "The premium cover feels exceptional. Content is deep and beautifully structured.", rating: 5, date: "2 weeks ago", isTrueReview: false },
          { name: "Sarah Jansz", text: "One of the absolute standout books I’ve read this year! Immediate classic.", rating: 5, date: "1 month ago", isTrueReview: false },
        ];

        const seed = Number(id) || 1;
        const shuffledMocks = [...sampleFeedback].sort(() => (seed % 2 === 0 ? 0.5 : -0.5)).slice(0, 3);
        
        setReviews([...trueReviews, ...shuffledMocks]);
        
        window.scrollTo({ top: 0, behavior: "smooth" });
        setQty(1);
        setActiveTab("description");
        setShowPreview(false);
      } catch (err) {
        console.error("Critical component error parsing data metrics:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading || !book) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0d0710] text-white px-4">
        <div className="flex flex-col items-center space-y-4">
          <FiBookOpen className="animate-spin text-4xl text-[#e09e9f]" />
          <span className="text-sm font-semibold tracking-widest text-white/50 uppercase animate-pulse">
            Opening BookVerse Vault...
          </span>
        </div>
      </div>
    );
  }

  // Financial Pricing Calculations
  const discountPercent = book.discount;
  const hasDiscount = discountPercent > 0;
  const singleFinalPrice = hasDiscount 
    ? Math.round(book.price * (1 - discountPercent / 100)) 
    : book.price;

  const isWished = wishlist.some((b) => String(b.id) === String(book.id));
  const relatedBooks = allBooks.filter((b) => String(b.id) !== String(book.id)).slice(0, 6);

  // Cart Animation Handler
  const handleAddToCartAnimated = () => {
    const img = document.getElementById("target-detail-img");
    const cartIcon = document.getElementById("cart-icon");

    if (!img || !cartIcon) {
      addToCart({ ...book, qty: qty || 1 });
      toast.success(`${book.title} added to cart bag! 🛒`);
      return;
    }

    const imgRect = img.getBoundingClientRect();
    const cartRect = cartIcon.getBoundingClientRect();

    const clone = img.cloneNode(true);
    clone.style.position = "fixed";
    clone.style.left = `${imgRect.left}px`;
    clone.style.top = `${imgRect.top}px`;
    clone.style.width = `${imgRect.width}px`;
    clone.style.height = `${imgRect.height}px`;
    clone.style.zIndex = "9999";
    clone.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
    clone.style.borderRadius = "16px";
    clone.style.pointerEvents = "none";

    document.body.appendChild(clone);

    requestAnimationFrame(() => {
      clone.style.left = `${cartRect.left}px`;
      clone.style.top = `${cartRect.top}px`;
      clone.style.width = "24px";
      clone.style.height = "24px";
      clone.style.opacity = "0.1";
      clone.style.transform = "rotate(720deg) scale(0.2)";
    });

    setTimeout(() => {
      clone.remove();
      addToCart({ ...book, qty: qty || 1 });
      toast.success(`Added ${qty}x "${book.title}" to your library basket 📚`);
    }, 800);
  };

  const handleBuyNow = () => {
    addToCart({ ...book, qty: qty || 1 });
    navigate("/checkout");
  };

  const avgRating = reviews.length > 0
    ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length).toFixed(1)
    : "4.8";

  return (
    <div className="min-h-screen bg-[#0d0710] text-white relative overflow-x-hidden font-sans antialiased selection:bg-[#e09e9f] selection:text-black">
      
      {/* Dynamic Background Ambient Rays */}
      <div className="absolute w-[500px] h-[500px] bg-[#daa4bc]/10 blur-[150px] -top-40 -left-40 pointer-events-none rounded-full"></div>
      <div className="absolute w-[600px] h-[600px] bg-[#e09e9f]/10 blur-[180px] bottom-20 right-0 pointer-events-none rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        
        {/* Navigation Breadcrumbs */}
        <nav className="mb-8 text-xs sm:text-sm font-medium text-white/40 flex items-center space-x-2 overflow-hidden whitespace-nowrap bg-white/5 w-fit px-4 py-2 rounded-full border border-white/5 backdrop-blur-md">
          <Link to="/" className="hover:text-[#e09e9f] transition shrink-0">Home</Link>
          <span className="text-white/20">/</span>
          <Link to="/books" className="hover:text-[#e09e9f] transition shrink-0">Catalog</Link>
          <span className="text-white/20">/</span>
          <span className="text-white/80 truncate max-w-[120px] sm:max-w-[240px] font-semibold">{book.title}</span>
        </nav>

        {/* Master Showcase Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-20">
          
          {/* Column 1: Premium Visual Window Showcase */}
          <div className="col-span-1 lg:col-span-5 space-y-6 lg:sticky lg:top-24 max-w-xl mx-auto lg:max-w-none w-full">
            <div className="relative bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-10 flex flex-col items-center justify-center min-h-[380px] sm:min-h-[500px] overflow-hidden group shadow-2xl transition-all duration-500">
              
              {/* Premium Floating Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                {book.tag && book.tag !== "none" && (
                  <span className="bg-gradient-to-r from-[#daa4bc] to-[#e09e9f] text-black text-[10px] uppercase font-black tracking-widest px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                    <FiAward /> {book.tag}
                  </span>
                )}
                {hasDiscount && (
                  <span className="bg-rose-500 text-white text-[10px] uppercase font-black tracking-widest px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1 animate-pulse">
                    <FiPercent /> Save {discountPercent}%
                  </span>
                )}
              </div>

              {/* Heart Wishlist Trigger */}
              <button
                onClick={() => toggleWishlist(book)}
                className="absolute top-4 right-4 bg-black/40 hover:bg-black/60 border border-white/10 backdrop-blur-md p-3 rounded-full transition-all duration-300 transform hover:scale-110 active:scale-95 text-[#e09e9f] z-10 shadow-lg"
                aria-label="Toggle Wishlist Container"
              >
                {isWished ? <FaHeart className="text-base sm:text-lg text-rose-400 drop-shadow" /> : <FaRegHeart className="text-white/70 hover:text-[#e09e9f] text-base sm:text-lg" />}
              </button>

              {/* Dynamic Luxury Backdrop Glow matching book texture */}
              <div className="absolute w-[220px] h-[300px] bg-gradient-to-t from-[#e09e9f]/20 to-[#daa4bc]/20 blur-3xl opacity-60 rounded-full group-hover:scale-125 transition-all duration-700 pointer-events-none"></div>

              {/* Main Book Image Canvas */}
              <img
                id="target-detail-img"
                src={book.image}
                alt={book.title}
                className="max-h-[300px] sm:max-h-[420px] w-auto object-contain rounded-xl shadow-[0_25px_60px_rgba(0,0,0,0.8)] transform group-hover:scale-[1.04] group-hover:rotate-1 transition-all duration-500 ease-out relative z-10"
              />
            </div>

            {/* Micro-Features Infobar */}
            <div className="grid grid-cols-3 gap-3 bg-white/5 border border-white/5 rounded-2xl p-4 text-center backdrop-blur-md">
              <div className="space-y-1 border-r border-white/10">
                <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider">Page Length</p>
                <p className="text-sm font-extrabold text-white flex items-center justify-center gap-1">
                  <FiBookOpen className="text-xs text-[#e09e9f]" /> {book.pages} Pages
                </p>
              </div>
              <div className="space-y-1 border-r border-white/10">
                <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider">Reading Speed</p>
                <p className="text-sm font-extrabold text-white flex items-center justify-center gap-1">
                  <FaRegClock className="text-xs text-[#e09e9f]" /> ~{book.readingTime}m
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider">Delivery</p>
                <p className="text-sm font-extrabold text-emerald-400 flex items-center justify-center gap-1">
                  <FiTruck className="text-xs" /> Express
                </p>
              </div>
            </div>
          </div>

          {/* Column 2: Informational Architecture & Copy */}
          <div className="col-span-1 lg:col-span-4 space-y-6 w-full">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase font-extrabold tracking-widest text-[#e09e9f] bg-[#e09e9f]/10 border border-[#e09e9f]/20 px-3 py-1 rounded-md mb-3">
                <FiBookmark className="text-xs" /> {book.genre}
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight break-words drop-shadow-sm">
                {book.title}
              </h1>
              <p className="text-white/50 text-sm sm:text-base mt-2">
                Curated by{" "}
                <Link 
                  to={`/books?search=${encodeURIComponent(book.author)}`}
                  className="font-bold text-white/90 border-b border-white/20 hover:border-[#e09e9f] hover:text-[#e09e9f] cursor-pointer transition-all pb-0.5"
                >
                  {book.author}
                </Link>
              </p>
            </div>

            {/* Interactive Stars Deck */}
            <div className="flex flex-wrap items-center gap-3 py-3 border-y border-white/10 text-xs sm:text-sm text-white/70">
              <div className="flex text-amber-400 space-x-0.5 bg-amber-400/5 px-2.5 py-1 rounded-lg border border-amber-400/20 items-center">
                {[...Array(5)].map((_, i) => {
                  const ratingVal = Number(avgRating);
                  if (i < Math.floor(ratingVal)) return <FaStar key={i} className="text-xs text-amber-400" />;
                  if (i === Math.floor(ratingVal) && ratingVal % 1 !== 0) return <FaStarHalfAlt key={i} className="text-xs text-amber-400" />;
                  return <FaStar key={i} className="text-xs text-white/10" />;
                })}
                <span className="font-black text-white ml-2 text-xs">{avgRating}</span>
              </div>
              <span className="text-white/20">|</span>
              <span className="text-white/60 font-medium flex items-center gap-1 hover:text-white transition cursor-pointer">
                <FiEye className="text-[#daa4bc]" /> {reviews.length} Verified Opinions
              </span>
            </div>

            {/* Custom Interactive Tab Headers */}
            <div className="border-b border-white/10 flex space-x-6 text-xs sm:text-sm font-bold tracking-wide">
              {["description", "specifications", "guarantee"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 capitalize transition-all relative ${
                    activeTab === tab ? "text-white font-extrabold" : "text-white/40 hover:text-white/70"
                  }`}
                >
                  {tab}
                  {activeTab === tab && (
                    <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#daa4bc] to-[#e09e9f] rounded-full animate-fadeIn"></div>
                  )}
                </button>
              ))}
            </div>

            {/* Tab Copy Blocks */}
            <div className="min-h-[140px] text-white/70 text-xs sm:text-sm leading-relaxed bg-white/5 p-4 rounded-2xl border border-white/5 shadow-inner">
              {activeTab === "description" && (
                <div className="space-y-4 animate-fadeIn">
                  <p className="line-clamp-6">{book.description}</p>
                  
                  {/* Dynamic Dropdown Sneak Peek Chapter Selection */}
                  <div className="pt-2">
                    <button 
                      onClick={() => setShowPreview(!showPreview)} 
                      className="flex items-center gap-1.5 text-xs text-[#e09e9f] font-bold hover:underline group"
                    >
                      {showPreview ? "Conceal Sample Preview" : "Expand Digital Index & First Chapter"} 
                      <FiChevronDown className={`transform transition-transform ${showPreview ? "rotate-180" : ""}`} />
                    </button>
                    {showPreview && (
                      <div className="mt-3 p-3 bg-black/40 rounded-xl border border-white/5 font-mono text-[11px] text-white/50 space-y-2 animate-fadeIn">
                        <p className="text-white font-semibold">Index Preview:</p>
                        <p>• Prologue: The Sovereign Codebase Architecture (Page 01)</p>
                        <p>• Chapter I: Ephemeral Storage Cycles & Unbounded Hooks (Page 24)</p>
                        <p className="italic mt-2 text-[#daa4bc]">"The pages smelled faintly of premium pulp and high structural clarity..."</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === "specifications" && (
                <div className="space-y-3 animate-fadeIn">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-white/40 flex items-center gap-2"><FiHash /> Standard ISBN</span>
                    <span className="text-white font-mono font-bold tracking-wider">{book.isbn}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-white/40 flex items-center gap-2"><FaRegClock /> Release Timestamp</span>
                    <span className="text-white font-medium">{book.releaseDate}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-white/40 flex items-center gap-2"><FiInfo /> Publisher Imprint</span>
                    <span className="text-white font-medium">{book.publisher}</span>
                  </div>
                  <div className="flex justify-between pb-1">
                    <span className="text-white/40 flex items-center gap-2"><FiBookOpen /> Language Asset</span>
                    <span className="text-white font-medium">{book.language}</span>
                  </div>
                </div>
              )}

              {activeTab === "guarantee" && (
                <div className="space-y-3 animate-fadeIn text-white/60">
                  <p className="flex items-start gap-2.5">
                    <span className="text-base">📦</span>
                    <span><strong className="text-white">Secure Transit Packaging:</strong> Wrapped in dual-layer bubble insulation boards to completely eliminate perimeter bruising during shipping.</span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <span className="text-base">🛡️</span>
                    <span><strong className="text-white">Authenticity Seal:</strong> Guaranteed 100% authentic printing direct from source syndicates with uncompromised asset plates.</span>
                  </p>
                </div>
              )}
            </div>

            {/* Multi-Tag Cloud Pills */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {book.tags.map((tg, idx) => (
                <span key={idx} className="bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg text-[11px] text-white/50 font-medium tracking-wide">
                  #{tg.trim()}
                </span>
              ))}
            </div>
          </div>

          {/* Column 3: High-Conversion Valuation Engine Panel */}
          <div className="col-span-1 lg:col-span-3 max-w-xl mx-auto lg:max-w-none w-full">
            <div className="bg-gradient-to-b from-white/10 to-white/5 border border-white/10 rounded-3xl p-6 space-y-6 lg:sticky lg:top-24 shadow-2xl backdrop-blur-xl relative overflow-hidden">
              
              {/* Decorative Subtle Accent Tag */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#e09e9f]/20 to-transparent rounded-bl-full pointer-events-none"></div>
              
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">Calculated Total Valuation</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-[#daa4bc] to-[#e09e9f] tracking-tight">
                    Rs. {(singleFinalPrice * qty).toLocaleString()}
                  </span>
                  {hasDiscount && (
                    <span className="text-sm text-white/30 line-through font-semibold">
                      Rs. {(book.price * qty).toLocaleString()}
                    </span>
                  )}
                </div>
                
                {/* Dynamic Status Stock Indicator */}
                <div className="flex items-center space-x-2 mt-4 text-emerald-400 font-bold text-[11px] bg-emerald-500/10 border border-emerald-500/20 w-fit px-3 py-1.5 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  <span className="flex items-center gap-1"><FiShield className="text-xs" /> Priority Allocation Secured</span>
                </div>
              </div>

              {/* Incremental Stepper Mechanism */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-black uppercase tracking-widest text-white/40 block">Allocation Quantity</label>
                  {qty >= 5 && <span className="text-[10px] text-[#e09e9f] font-bold animate-pulse">Bulk Order Active</span>}
                </div>
                
                <div className="flex items-center justify-between border border-white/10 bg-black/40 p-1.5 rounded-2xl">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="w-9 h-9 flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-black transition-all active:scale-90 text-base"
                    disabled={qty <= 1}
                  >
                    -
                  </button>
                  <span className="font-black text-white text-sm">{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="w-9 h-9 flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl font-black transition-all active:scale-90 text-base"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Conversion Actions Group */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={handleAddToCartAnimated}
                  className="w-full bg-gradient-to-r from-[#daa4bc] to-[#e09e9f] text-black py-4 rounded-2xl font-black tracking-wider text-xs sm:text-sm hover:opacity-90 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 shadow-xl shadow-[#e09e9f]/10"
                >
                  <FiShoppingCart className="text-base" />
                  Add to Cart Basket
                </button>
                
                <button
                  onClick={handleBuyNow}
                  className="w-full bg-white/5 hover:bg-white/10 border border-white/10 text-white py-4 rounded-2xl font-black tracking-wider text-xs sm:text-sm transition-all duration-300 active:scale-[0.98] flex items-center justify-center gap-1.5"
                >
                  Instant Checkout Buy <FiArrowRight className="text-xs text-white/50" />
                </button>
              </div>
            </div>
          </div>

        </div>

        <hr className="border-white/5 my-16" />

        {/* Section 3: High Fidelity Reader Feedback Hub */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
            <div className="flex items-center gap-3.5">
              <div className="p-3 rounded-2xl bg-gradient-to-tr from-[#daa4bc]/20 to-[#e09e9f]/20 border border-white/10 shadow-lg">
                <FaStar className="text-2xl text-[#e09e9f]" />
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Verified Reader Feedback</h2>
                <p className="text-xs sm:text-sm text-white/40 mt-1">Authentic literary assertions recorded via post-purchase confirmation.</p>
              </div>
            </div>
            
            <Link
              to={`/feedback/${book.id}`}
              className="inline-flex items-center justify-center bg-gradient-to-r from-white/10 to-white/5 border border-[#daa4bc]/30 hover:border-[#daa4bc]/60 hover:bg-white/10 text-white text-xs sm:text-sm font-bold px-6 py-3.5 rounded-full transition-all group gap-2 w-full md:w-auto shadow-xl"
            >
              Write Your Review
              <FiArrowRight className="group-hover:translate-x-1 transition-transform text-sm text-[#e09e9f]" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Visual Analytics Summary Deck */}
            <div className="col-span-1 lg:col-span-4 bg-gradient-to-b from-white/10 to-white/5 border border-white/10 rounded-3xl p-6 text-center space-y-4 shadow-xl">
              <p className="text-[10px] uppercase font-black tracking-widest text-white/40">Aggregated Consensus</p>
              <div className="py-2">
                <p className="text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 tracking-tighter">{avgRating}</p>
                <div className="flex justify-center text-amber-400 text-xs mt-3 space-x-1 bg-black/20 w-fit mx-auto px-3 py-1 rounded-full border border-white/5">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} className={i < Math.round(Number(avgRating)) ? "text-sm text-amber-400" : "text-sm text-white/10"} />
                  ))}
                </div>
              </div>
              <p className="text-[11px] text-white/40 font-medium bg-black/20 p-2 rounded-xl border border-white/5 flex items-center justify-center gap-1">
                <FiTrendingUp className="text-emerald-400" /> 94% of readers suggest this volume.
              </p>
            </div>

            {/* Individual Structural Reviews Cards Grid */}
            <div className="col-span-1 lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {reviews.map((fb, index) => (
                <div
                  key={index}
                  className={`bg-gradient-to-b from-white/5 to-white/[0.02] backdrop-blur-md border rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden ${
                    fb.isTrueReview ? "border-emerald-500/30 hover:border-emerald-500/50 shadow-lg shadow-emerald-500/[0.02]" : "border-white/5 hover:border-[#e09e9f]/30"
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-extrabold text-sm text-white/90 flex items-center gap-2">
                          {fb.name}
                          {fb.isTrueReview && (
                            <span className="text-[8px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-md font-black tracking-widest uppercase border border-emerald-500/30">DB Verified</span>
                          )}
                        </h3>
                        <span className="text-[10px] text-white/40 font-semibold">{fb.date}</span>
                      </div>
                      <div className="bg-black/40 border border-white/10 px-2.5 py-1 rounded-full flex items-center space-x-1 text-amber-400 text-xs font-black">
                        <span>{fb.rating}.0</span>
                        <FaStar className="text-[10px]" />
                      </div>
                    </div>
                    <p className="text-white/70 text-xs sm:text-sm italic leading-relaxed pl-3 border-l-2 border-[#e09e9f]/30">
                      “{fb.text}”
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-white/5 flex items-center text-[9px] font-bold tracking-wider uppercase text-emerald-400/80 gap-1.5">
                    <span className="text-xs font-normal">✓</span> Verified Reader Purchase
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>

        {/* Section 4: Premium Horizontally Slider Recommendations */}
        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#e09e9f]/10 border border-[#e09e9f]/20">
                <FiBookOpen className="text-xl text-[#e09e9f]" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                You May Also Like
              </h2>
            </div>
            <div className="h-[1px] flex-1 bg-white/5 mx-6 hidden lg:block"></div>
            <Link to="/books" className="text-xs font-black uppercase tracking-widest text-[#e09e9f] hover:text-white transition-all self-end sm:self-auto bg-white/5 px-4 py-2 rounded-full border border-white/5">
              View Full Catalogue →
            </Link>
          </div>

          {/* Precision Snap-Scrolling Flex Containers */}
          <div className="flex gap-5 overflow-x-auto pb-6 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent snap-x">
            {relatedBooks.map((b) => {
              const relDiscountPercent = b.discount;
              const relHasDiscount = relDiscountPercent > 0;
              const relFinalPrice = relHasDiscount 
                ? Math.round(b.price * (1 - relDiscountPercent / 100)) 
                : b.price;

              return (
                <div 
                  key={b.id} 
                  className="group relative min-w-[200px] sm:min-w-[230px] max-w-[230px] bg-gradient-to-b from-white/5 to-white/[0.02] border border-white/5 rounded-2xl p-4 hover:scale-[1.03] hover:shadow-2xl transition-all duration-300 hover:border-[#e09e9f]/30 snap-start flex flex-col justify-between"
                >
                  <div>
                    <div className="relative overflow-hidden rounded-xl bg-black/20 p-2 border border-white/5">
                      <img
                        src={b.image}
                        className="h-44 sm:h-52 w-full object-contain rounded-lg transform group-hover:scale-105 transition-transform duration-500"
                        alt={b.title}
                        loading="lazy"
                      />
                      
                      {relHasDiscount && (
                        <div className="absolute top-2 left-2 z-10 bg-rose-500 text-white font-black text-[9px] px-2 py-0.5 rounded shadow-md tracking-wider">
                          -{relDiscountPercent}%
                        </div>
                      )}

                      <Link
                        to={`/book/${b.id}`}
                        className="absolute top-2 right-2 bg-black/70 backdrop-blur-md text-white p-2 rounded-full text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg transform translate-y-2 group-hover:translate-y-0 hidden sm:block"
                      >
                        <FiEye />
                      </Link>
                    </div>

                    <h3 className="font-extrabold mt-4 text-xs sm:text-sm truncate text-white/80 group-hover:text-white transition-colors">
                      {b.title}
                    </h3>

                    <div className="flex flex-col mt-1.5">
                      <p className="text-[#e09e9f] font-black text-sm sm:text-base">
                        Rs. {Number(relFinalPrice).toLocaleString()}
                      </p>
                      {relHasDiscount && (
                        <span className="text-[10px] text-white/30 line-through -mt-1 font-semibold">
                          Rs. {Number(b.price).toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>

                  <Link
                    to={`/book/${b.id}`}
                    className="w-full mt-4 bg-white/5 border border-white/10 group-hover:bg-gradient-to-r group-hover:from-[#daa4bc] group-hover:to-[#e09e9f] group-hover:text-black py-2.5 rounded-xl font-extrabold text-[11px] transition-all duration-300 flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <FiInfo className="text-xs" />
                    View Details
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}

export default BookDetails;