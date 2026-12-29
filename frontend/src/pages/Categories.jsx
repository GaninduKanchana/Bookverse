import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { 
  FiBookOpen, 
  FiEye, 
  FiInbox, 
  FiLayers, 
  FiTag, 
  FiAward, 
  FiPercent, 
  FiSearch, 
  FiSliders, 
  FiChevronRight,
  FiZap,
  FiTrendingUp
} from "react-icons/fi";

function Categories() {
  const [books, setBooks] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/books");
        
        if (res.data && res.data.length > 0) {
          const formattedBooks = res.data.map((book) => ({
            ...book,
            price: Number(book.price) || 0
          }));
          setBooks(formattedBooks);
          localStorage.setItem("books", JSON.stringify(formattedBooks));
        } else {
          const local = JSON.parse(localStorage.getItem("books")) || [];
          setBooks(local);
        }
      } catch (err) {
        console.log("Database connection failed. Falling back to cache:", err);
        const local = JSON.parse(localStorage.getItem("books")) || [];
        setBooks(local);
      }
    };

    fetchBooks();
  }, []);

  const safeBooks = useMemo(() => books.filter((b) => b?.title), [books]);

  // Standardizes string formatting across both data elements
  const normalizeString = (str) => {
    if (!str) return "uncategorized";
    return str
      .toLowerCase()
      .replace(/[\s-_]/g, "") 
      .trim();
  };

  const MASTER_CATEGORIES = [
    "all",
    "Self Help",
    "Finance",
    "Productivity",
    "Lifestyle",
    "Fiction",
    "History",
    "Business",
    "Startup",
    "Motivation",
    "Biography",
    "Fantasy",
    "Sci-Fi",
    "Romance",
    "Children",
    "Sinhala Literature",
    "Drama"
  ];

  const getBookDiscount = (bookId) => {
    const idNum = parseInt(bookId) || 0;
    if (idNum % 3 === 0) return 15; 
    if (idNum % 5 === 0) return 25; 
    if (idNum % 7 === 0) return 10; 
    return 0; 
  };

  const getCategoryCount = (categoryName) => {
    if (categoryName.toLowerCase() === "all") return safeBooks.length;
    const targetNormalized = normalizeString(categoryName);
    return safeBooks.filter((b) => normalizeString(b.genre || b.tag) === targetNormalized).length;
  };

  // High Fidelity Filter Pipeline Matrix
  const processedBooks = useMemo(() => {
    let result = [...safeBooks];

    // 1. Filter by category
    if (activeCategory.toLowerCase() !== "all") {
      result = result.filter((b) => normalizeString(b.genre || b.tag) === normalizeString(activeCategory));
    }

    // 2. Filter by Search Query
    if (searchQuery.trim() !== "") {
      const normalizedQuery = searchQuery.toLowerCase();
      result = result.filter((b) => 
        b.title.toLowerCase().includes(normalizedQuery) || 
        (b.author && b.author.toLowerCase().includes(normalizedQuery))
      );
    }

    // 3. Apply Sorting Matrices
    if (sortBy === "price-low") {
      result.sort((a, b) => {
        const pA = a.price * (1 - getBookDiscount(a.id) / 100);
        const pB = b.price * (1 - getBookDiscount(b.id) / 100);
        return pA - pB;
      });
    } else if (sortBy === "price-high") {
      result.sort((a, b) => {
        const pA = a.price * (1 - getBookDiscount(a.id) / 100);
        const pB = b.price * (1 - getBookDiscount(b.id) / 100);
        return pB - pA;
      });
    } else if (sortBy === "discount") {
      result.sort((a, b) => getBookDiscount(b.id) - getBookDiscount(a.id));
    }

    return result;
  }, [safeBooks, activeCategory, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-[#0d0710] text-[#e5dee9] px-4 md:px-8 py-24 relative overflow-hidden pb-32 font-sans antialiased">
      
      {/* Cinematic Ambient Mesh Lighting Layer */}
      <div className="fixed w-[900px] h-[900px] bg-[radial-gradient(circle,rgba(218,164,188,0.08)_0%,transparent_70%)] -top-[400px] -left-[200px] pointer-events-none rounded-full blur-3xl z-0"></div>
      <div className="fixed w-[900px] h-[900px] bg-[radial-gradient(circle,rgba(224,158,159,0.05)_0%,transparent,70%)] bottom-0 -right-[200px] pointer-events-none rounded-full blur-3xl z-0"></div>

      <div className="max-w-7xl mx-auto relative z-10 space-y-12">
        
        {/* LUXURY HERO DISPLAY MODULE */}
        <div className="relative border border-white/[0.04] bg-gradient-to-b from-[#150d1a]/80 to-[#0e0812]/50 backdrop-blur-3xl rounded-3xl p-8 md:p-16 text-center flex flex-col items-center shadow-2xl overflow-hidden group">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(218,164,188,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#e09e9f]/30 bg-[#e09e9f]/5 text-[#e09e9f] text-xs font-black tracking-widest uppercase mb-6 shadow-sm shadow-black/20">
            <FiLayers className="text-sm text-[#daa4bc] animate-spin-slow" /> Structural Repository Index
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter uppercase mb-4 text-white">
            EXPLORE{" "}
            <span className="bg-gradient-to-r from-[#daa4bc] via-[#e09e9f] to-[#ecd1dc] bg-clip-text text-transparent bg-[length:200%_auto] animate-pulse-slow">
              COLLECTIONS
            </span>
          </h1>
          
          <p className="text-white/50 text-base md:text-lg font-light max-w-2xl leading-relaxed tracking-wide px-4">
            Isolate specific reading vectors from our global distribution matrix. Use specialized taxonomic sorting pipelines to find your next book asset.
          </p>

          {/* QUICK REPOSITORY METRICS FOOTER */}
          <div className="flex gap-8 mt-8 pt-8 border-t border-white/[0.04] w-full max-w-md justify-center text-xs font-mono tracking-wider uppercase text-white/40">
            <div className="flex items-center gap-1.5"><FiBookOpen className="text-[#daa4bc]" /> <b>{safeBooks.length}</b> System Titles</div>
            <div className="w-px h-4 bg-white/10"></div>
            <div className="flex items-center gap-1.5"><FiZap className="text-[#e09e9f]" /> <b>{MASTER_CATEGORIES.length - 1}</b> Active Nodes</div>
          </div>
        </div>

        {/* COMPREHENSIVE FILTER & SEARCH PROTOCOL BAR */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto bg-white/[0.02] border border-white/[0.04] p-4 rounded-2xl backdrop-blur-xl">
          {/* Real-time String Entry Engine */}
          <div className="relative md:col-span-2">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-lg" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search specific log titles or creator signatures..."
              className="w-full bg-black/40 border border-white/5 rounded-xl pl-12 pr-4 py-3 text-sm text-white placeholder-white/20 outline-none focus:border-[#e09e9f]/50 focus:bg-black/60 transition-all duration-300 font-mono"
            />
          </div>

          {/* Metric Sorting Command Selection Dropdown */}
          <div className="relative flex items-center bg-black/40 border border-white/5 rounded-xl px-3 py-2 md:py-0">
            <FiSliders className="text-white/30 text-sm mr-2 shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-transparent border-none outline-none font-mono text-xs uppercase tracking-wider text-white/80 cursor-pointer"
            >
              <option value="default" className="bg-[#130d17]">Default Matrix Sorting</option>
              <option value="price-low" className="bg-[#130d17]">Price: Low Vector Allocation</option>
              <option value="price-high" className="bg-[#130d17]">Price: High Vector Allocation</option>
              <option value="discount" className="bg-[#130d17]">Maximum Yield Discount</option>
            </select>
          </div>
        </div>

        {/* INTERACTIVE CATEGORY PILLS INDEX GRID */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 max-w-7xl mx-auto">
          {MASTER_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat;
            const count = getCategoryCount(cat);
            
            return (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setSearchQuery(""); // Reset query layout to show clean category metrics
                }}
                className={`group flex flex-col justify-between items-start p-4 rounded-xl text-left border transition-all duration-300 relative overflow-hidden h-24 ${
                  isActive
                    ? "text-black bg-gradient-to-br from-[#daa4bc] via-[#e09e9f] to-[#ecd1dc] border-transparent scale-[1.02] shadow-xl shadow-[#e09e9f]/10 font-black"
                    : "bg-white/[0.02] border-white/5 text-white/70 hover:bg-white/[0.05] hover:text-white hover:border-[#e09e9f]/20 hover:-translate-y-0.5"
                }`}
              >
                {/* Micro Ambient Glow Behind Active Pills */}
                {isActive && <div className="absolute -right-2 -bottom-2 w-12 h-12 bg-white/20 rounded-full blur-xl pointer-events-none"></div>}
                
                <div className="flex items-center gap-1.5 w-full">
                  <FiTag className={`text-xs ${isActive ? "text-black/60" : "text-[#daa4bc]/50 group-hover:text-[#daa4bc]"}`} />
                  <span className="text-[11px] uppercase tracking-widest font-mono font-bold truncate block w-full">
                    {cat}
                  </span>
                </div>

                <div className="flex items-baseline justify-between w-full mt-2">
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded-md font-bold ${
                    isActive ? "bg-black/10 text-black/80" : "bg-black/30 text-white/30 group-hover:text-[#e09e9f]"
                  }`}>
                    {count} items
                  </span>
                  <FiChevronRight className={`text-sm transition-transform duration-300 ${isActive ? "text-black/40 translate-x-0.5" : "text-white/10 group-hover:text-[#e09e9f] group-hover:translate-x-1"}`} />
                </div>
              </button>
            );
          })}
        </div>

        {/* PRIMARY BOOK REPOSITORY GRID MATRIX */}
        <div>
          {processedBooks.length === 0 ? (
            <div className="text-center py-28 bg-white/[0.01] border border-white/5 rounded-3xl max-w-xl mx-auto flex flex-col items-center justify-center backdrop-blur-md">
              <div className="p-6 rounded-full bg-white/5 text-white/20 mb-4 text-5xl">
                <FiInbox />
              </div>
              <h3 className="text-xl font-bold mb-1 tracking-wide">No Manifest Payloads Found</h3>
              <p className="text-white/40 text-sm max-w-xs leading-relaxed text-center font-light px-4">
                We couldn't map matching assets to your combined criteria label parameters.
              </p>
              <button 
                onClick={() => {
                  setActiveCategory("all");
                  setSearchQuery("");
                  setSortBy("default");
                }}
                className="mt-6 px-5 py-2.5 bg-white/5 border border-white/10 hover:bg-white/10 text-white text-xs font-mono uppercase tracking-widest rounded-xl transition-all duration-200"
              >
                Clear Filter Pipeline
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {processedBooks.map((b) => {
                const discountPercent = getBookDiscount(b.id);
                const hasDiscount = discountPercent > 0;
                const finalPrice = hasDiscount 
                  ? Math.round(b.price * (1 - discountPercent / 100)) 
                  : b.price;

                return (
                  <Link
                    key={b.id}
                    to={`/book/${b.id}`}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.05] to-transparent p-4 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-2 hover:border-[#e09e9f]/30 hover:shadow-[0_20px_60px_rgba(224,158,159,0.12)]"
                  >
                    {/* Media Frame Overlay Container */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-black/40 p-4 flex items-center justify-center group-hover:bg-black/50 transition-colors duration-300">
                      <img
                        src={b.image || "https://via.placeholder.com/150"}
                        className="max-h-full object-contain rounded-lg shadow-2xl transition-transform duration-700 ease-out group-hover:scale-[1.04] group-hover:rotate-1"
                        alt={b.title}
                        loading="lazy"
                      />
                      
                      {/* Genre Metadata Badge */}
                      <div className="absolute top-2 left-2 flex items-center gap-1.5 px-2 py-1 rounded bg-black/60 border border-white/5 backdrop-blur-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#daa4bc] shadow-inner"></span>
                        <span className="text-[9px] text-white/70 uppercase font-mono tracking-wider truncate max-w-[90px]">
                          {b.genre || "General"}
                        </span>
                      </div>

                      {/* Premium Ribbon Offer Tag */}
                      {hasDiscount && (
                        <div className="absolute top-2 right-2 z-20 bg-gradient-to-r from-rose-500 via-pink-500 to-amber-500 text-white font-black text-[9px] px-2 py-1 rounded shadow-md border border-white/10 tracking-wider flex items-center gap-0.5 scale-100 group-hover:scale-105 transition-transform duration-300">
                          <FiPercent className="text-[8px]" /> {discountPercent}% OFF
                        </div>
                      )}

                      {/* Inline Dynamic Eye Tracker Overlay */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                        <div className="h-11 w-11 flex items-center justify-center rounded-full bg-white text-black shadow-xl transition-all duration-300 translate-y-3 group-hover:translate-y-0 scale-90 hover:scale-100">
                          <FiEye className="text-lg" />
                        </div>
                      </div>
                    </div>

                    {/* Metadata Content Grid Wrapper */}
                    <div className="mt-4 flex flex-col flex-grow justify-between space-y-4">
                      <div>
                        {b.author && (
                          <p className="text-[10px] font-mono tracking-widest text-[#daa4bc]/60 uppercase truncate mb-1">
                            {b.author}
                          </p>
                        )}
                        <h3 className="font-bold text-base md:text-lg text-white/90 line-clamp-2 min-h-[2.75rem] group-hover:text-white transition-colors duration-300 leading-snug">
                          {b.title}
                        </h3>
                      </div>
                      
                      {/* Financial Value Row Base Display */}
                      <div className="flex items-center justify-between bg-white/[0.02] border border-white/5 rounded-xl px-3 py-2.5 group-hover:bg-white/[0.04] transition-colors">
                        <span className="text-[9px] uppercase tracking-wider font-mono text-white/30 flex items-center gap-1">
                          <FiAward className="text-[#daa4bc]" /> Asset Value
                        </span>
                        <div className="flex flex-col items-end">
                          <div className="flex items-baseline gap-0.5">
                            <span className="text-[9px] font-black text-[#e09e9f] mr-0.5">LKR</span>
                            <span className="text-base font-black text-white tracking-tight">
                              {Number(finalPrice).toLocaleString()}
                            </span>
                          </div>
                          {hasDiscount && (
                            <span className="text-[9px] text-white/20 line-through font-mono font-medium -mt-0.5">
                              Rs. {Number(b.price).toLocaleString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                  </Link>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default Categories;