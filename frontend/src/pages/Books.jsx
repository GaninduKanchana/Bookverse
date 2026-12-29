import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Link, useSearchParams } from "react-router-dom"; // Imported useSearchParams
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";
import { 
  FiSearch, FiEye, FiShoppingCart, FiSliders, FiInbox, 
  FiAward, FiDollarSign, FiLayers, FiBookOpen, FiActivity, 
  FiGlobe, FiX, FiCheckCircle, FiPercent, FiHash 
} from "react-icons/fi";

// SAFELY PARSES JSON ARRAY STRINGS FROM THE DB
const safeParseJSON = (str, fallback = []) => {
  if (!str) return fallback;
  try {
    if (typeof str !== "string") return str;
    return JSON.parse(str);
  } catch (e) {
    console.warn("⚠️ Tag string parse warning:", str, e);
    return fallback;
  }
};

// STRIPS SPACES, DASHES, UNDERSCORES, APOSTROPHES & PLURALS FOR PERFECT MATCHING
const normalizeToken = (text) => {
  if (!text || typeof text !== "string") return "";
  return text.toLowerCase().replace(/[\s\-_']/g, "").replace(/s$/, "");
};

function Books() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedGenres, setSelectedGenres] = useState(["All"]);
  const [selectedBadges, setSelectedBadges] = useState(["All Collections"]);
  const [maxPriceLimit, setMaxPriceLimit] = useState(50000); 
  const [selectedPrice, setSelectedPrice] = useState(50000);

  const { addToCart } = useContext(CartContext);
  
  // React Router hook to capture URL params (?search=...)
  const [searchParams, setSearchParams] = useSearchParams();

  // FETCH & PREPARE REPOSITORY DATA
  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/books");
        let rawBooks = res.data && Array.isArray(res.data) ? res.data : [];

        if (rawBooks.length > 0) {
          localStorage.setItem("books", JSON.stringify(rawBooks));
        } else {
          rawBooks = safeParseJSON(localStorage.getItem("books"), []);
        }

        const formattedBooks = rawBooks.map((book) => ({
          ...book,
          tags: safeParseJSON(book.tags, []),
          price: Number(book.price) || 0,
          discount: Number(book.discount) || 0 // Explicit tracking for API dynamic data
        }));

        setBooks(formattedBooks);

        // Check if an author or search parameter was passed via the URL route string
        const incomingQuery = searchParams.get("search");
        if (incomingQuery) {
          setSearch(decodeURIComponent(incomingQuery));
        }

        if (formattedBooks.length > 0) {
          const highestPrice = Math.max(...formattedBooks.map(b => b.price), 0);
          const roundedMax = Math.ceil(highestPrice / 100) * 100; 
          setMaxPriceLimit(roundedMax || 10000);
          setSelectedPrice(roundedMax || 10000);
        }
      } catch (err) {
        console.log("Using browser fallback cache:", err);
        const localBooks = safeParseJSON(localStorage.getItem("books"), []);
        const fallbackFormatted = localBooks.map(b => ({ 
          ...b, 
          tags: safeParseJSON(b.tags, []), 
          price: Number(b.price) || 0,
          discount: Number(b.discount) || 0
        }));
        
        setBooks(fallbackFormatted);

        // Fallback catch for incomingQuery if network crashes
        const incomingQuery = searchParams.get("search");
        if (incomingQuery) {
          setSearch(decodeURIComponent(incomingQuery));
        }
      }
    };

    fetchBooks();
  }, [searchParams]); // Component checks query variations dynamically

  // EXTRACT DYNAMIC PROPERTY FROM OBJECT SCHEMA
  const getBookDiscount = (book) => {
    return Number(book?.discount) || 0; 
  };

  // 🔥 TAGS-EXCLUSIVE FILTER PIPELINE
  const filteredBooks = books.filter((book) => {
    // 1. Title/Author/ISBN text search
    const matchesSearch = 
      !search ||
      book.title?.toLowerCase().includes(search.toLowerCase()) || 
      book.author?.toLowerCase().includes(search.toLowerCase()) || 
      book.isbn?.toLowerCase().includes(search.toLowerCase()); 
    
    // 2. Genre alignment
    const matchesGenre =
      selectedGenres.includes("All") || 
      selectedGenres.length === 0 || 
      selectedGenres.includes(book.genre);

    // 3. Discount price slider checks
    const discountPercent = getBookDiscount(book);
    const finalPrice = discountPercent > 0 
      ? Math.round(book.price * (1 - discountPercent / 100)) 
      : book.price;
    const matchesPrice = finalPrice <= selectedPrice;

    // 4. Collection Tags checking logic
    const matchesBadge =
      selectedBadges.includes("All Collections") ||
      selectedBadges.length === 0 ||
      selectedBadges.some(selectedBadge => {
        const targetToken = normalizeToken(selectedBadge);
        
        // Scan array values only
        return Array.isArray(book.tags) && book.tags.some(tag => {
          return normalizeToken(tag) === targetToken;
        });
      });

    return matchesSearch && matchesGenre && matchesPrice && matchesBadge;
  });

  const genres = ["All", ...new Set(books.map((b) => b.genre).filter(Boolean))];
  const curatedBadges = ["All Collections", "Featured", "Best Seller", "New Arrivals", "Editor's Pick", "Trending Now", "Classic", "Popular"];

  const handleSearchChange = (value) => {
    setSearch(value);
    // If user interacts or types manually, drop the search query parameter from the URL bar cleanly
    if (searchParams.has("search")) {
      setSearchParams({});
    }
  };

  const handleGenreToggle = (targetGenre) => {
    if (targetGenre === "All") return setSelectedGenres(["All"]);
    setSelectedGenres((prev) => {
      const filtered = prev.filter((g) => g !== "All");
      if (filtered.includes(targetGenre)) {
        const updated = filtered.filter((g) => g !== targetGenre);
        return updated.length === 0 ? ["All"] : updated;
      }
      return [...filtered, targetGenre];
    });
  };

  const handleBadgeToggle = (targetBadge) => {
    if (targetBadge === "All Collections") return setSelectedBadges(["All Collections"]);
    setSelectedBadges((prev) => {
      const filtered = prev.filter((b) => b !== "All Collections");
      if (filtered.includes(targetBadge)) {
        const updated = filtered.filter((b) => b !== targetBadge);
        return updated.length === 0 ? ["All Collections"] : updated;
      }
      return [...filtered, targetBadge];
    });
  };

  const clearFilters = () => {
    setSearch("");
    setSearchParams({}); // Clean out the router parameters state
    setSelectedGenres(["All"]);
    setSelectedBadges(["All Collections"]);
    setSelectedPrice(maxPriceLimit);
  };

  const BookCard = ({ book }) => {
    let displayBadge = null;
    if (Array.isArray(book.tags) && book.tags.length > 0) {
      const dynamicTag = book.tags.find(t => [
        "featured", "bestseller", "newarrival", "editorspick", "trendingnow", "classic", "popular", "retro"
      ].includes(normalizeToken(t)));

      if (dynamicTag) {
        const normalized = normalizeToken(dynamicTag);
        if (normalized === "editorspick") displayBadge = "Editor's Pick";
        else if (normalized === "bestseller") displayBadge = "Best Seller";
        else if (normalized === "newarrival") displayBadge = "New Arrival";
        else if (normalized === "trendingnow") displayBadge = "Trending Now";
        else displayBadge = dynamicTag.charAt(0).toUpperCase() + dynamicTag.slice(1);
      }
    }

    const discountPercent = getBookDiscount(book);
    const hasDiscount = discountPercent > 0;
    const finalPrice = hasDiscount ? Math.round(book.price * (1 - discountPercent / 100)) : book.price;

    return (
      <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.07] to-white/[0.01] p-4 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-[#e09e9f]/40 hover:shadow-[0_20px_50px_rgba(224,158,159,0.15)]">
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-black/50 p-4 flex items-center justify-center group-hover:bg-black/60 transition-colors duration-300">
          <img
            src={book.image || "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80"}
            className="max-h-full object-contain rounded-lg shadow-xl transition-transform duration-500 ease-out group-hover:scale-105 group-hover:rotate-2"
            alt={book.title}
            onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80"; }}
          />
          <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-0.5 rounded bg-black/40 border border-white/10 backdrop-blur-md">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            <span className="text-[9px] text-white/60 uppercase font-mono tracking-wider">Active</span>
          </div>

          {hasDiscount && (
            <div className="absolute top-2 right-2 z-20 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-black text-[9px] px-2 py-1 rounded shadow-md border border-white/10 tracking-wider flex items-center gap-0.5 animate-pulse">
              <FiPercent className="text-[8px]" /> {discountPercent}% OFF
            </div>
          )}

          <Link
            to={`/book/${book.id}`}
            className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/80 text-white/80 border border-white/10 opacity-0 backdrop-blur-md shadow-lg transition-all duration-300 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-white hover:text-black hover:scale-105"
          >
            <FiEye className="text-lg" />
          </Link>
        </div>

        <div className="mt-4 flex flex-col flex-grow px-1">
          <div className="flex items-center justify-between gap-1 min-h-[1.5rem]">
            {book.genre && <span className="text-[10px] font-bold tracking-widest uppercase text-[#daa4bc]/80 truncate">{book.genre}</span>}
            {displayBadge && (
              <span className="text-[9px] px-2 py-0.5 rounded bg-gradient-to-r from-[#e09e9f]/20 to-[#daa4bc]/10 text-[#e09e9f] border border-[#e09e9f]/20 font-extrabold tracking-wide uppercase whitespace-nowrap">
                {displayBadge}
              </span>
            )}
          </div>
          
          <h3 className="mt-1.5 font-bold text-base text-white/95 line-clamp-1 group-hover:text-[#e09e9f] transition-colors duration-300">{book.title}</h3>
          <p className="text-white/50 text-xs font-semibold truncate mt-0.5">By {book.author || "Unknown Author"}</p>
          
          <div className="flex items-center gap-1.5 mt-2 mb-3 text-[11px] text-white/40 font-mono">
            <FiHash className="text-[#daa4bc]/60 shrink-0" />
            <span className="truncate tracking-wide">{book.isbn && book.isbn !== "N/A" ? `ISBN: ${book.isbn}` : "ISBN: System-Linked"}</span>
          </div>
          
          <div className="mt-auto flex items-center justify-between bg-white/[0.02] border border-white/5 rounded-xl px-3 py-2">
            <span className="text-[10px] uppercase tracking-wider font-mono text-white/30">Exchange Rate</span>
            <div className="flex flex-col items-end">
              <div className="flex items-baseline gap-1">
                <span className="text-[10px] font-bold text-[#e09e9f]">LKR</span>
                <span className="text-lg font-black text-white tracking-tight">{Number(finalPrice).toLocaleString()}</span>
              </div>
              {hasDiscount && <span className="text-[10px] text-white/30 line-through font-medium -mt-0.5">Rs. {Number(book.price).toLocaleString()}</span>}
            </div>
          </div>
        </div>

        <div className="mt-4 px-1 pb-1">
          <button
            onClick={() => { addToCart({ ...book, finalPrice }); toast.success(`${book.title} added 🛒`); }}
            className="relative w-full overflow-hidden rounded-xl bg-white text-black py-3.5 text-sm font-bold transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] flex items-center justify-center gap-2 group-hover:bg-[#e09e9f]"
          >
            <FiShoppingCart className="text-base" /> Add to Cart
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#0e0811] text-white relative overflow-hidden pb-32">
      <div className="absolute w-[900px] h-[900px] bg-[#daa4bc]/10 blur-[160px] -top-90 -left-60 pointer-events-none rounded-full"></div>
      <div className="absolute w-[800px] h-[800px] bg-[#e09e9f]/8 blur-[140px] bottom-20 right-0 pointer-events-none rounded-full"></div>

      <div className="relative border-b border-white/[0.05] bg-[#130d17]/60 backdrop-blur-2xl overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-70"></div>
        <div className="w-full max-w-[1600px] mx-auto px-6 py-24 relative z-10 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#daa4bc]/30 bg-[#daa4bc]/5 text-[#daa4bc] text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
            <FiLayers className="text-xs text-[#e09e9f]" /> Core Digital Repository Index
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tighter leading-none max-w-5xl mb-6 uppercase">
            THE ARCHIVE <span className="block mt-2 bg-gradient-to-r from-[#daa4bc] via-[#e09e9f] to-[#ecd1dc] bg-clip-text text-transparent font-black drop-shadow-xl">COLLECTION</span>
          </h1>
          <p className="text-white/60 text-base sm:text-xl font-light max-w-3xl leading-relaxed tracking-wide px-4">
            Curated works filtered dynamically across custom system array tags.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-4xl mt-16 p-2 bg-white/[0.02] border border-white/5 rounded-3xl backdrop-blur-md">
            <div className="flex flex-col p-4 items-center rounded-2xl bg-white/[0.02]">
              <FiBookOpen className="text-[#daa4bc] text-lg mb-1" />
              <span className="text-2xl font-black tracking-tight">{books.length}</span>
              <span className="text-[10px] uppercase font-mono tracking-widest text-white/40 mt-0.5">Total Volumes</span>
            </div>
            <div className="flex flex-col p-4 items-center rounded-2xl bg-white/[0.02]">
              <FiSliders className="text-[#e09e9f] text-lg mb-1" />
              <span className="text-2xl font-black tracking-tight">{genres.length - 1}</span>
              <span className="text-[10px] uppercase font-mono tracking-widest text-white/40 mt-0.5">Active Genres</span>
            </div>
            <div className="flex flex-col p-4 items-center rounded-2xl bg-white/[0.02]">
              <FiActivity className="text-emerald-400 text-lg mb-1" />
              <span className="text-2xl font-black tracking-tight">Live</span>
              <span className="text-[10px] uppercase font-mono tracking-widest text-white/40 mt-0.5">Pipeline State</span>
            </div>
            <div className="flex flex-col p-4 items-center rounded-2xl bg-white/[0.02]">
              <FiGlobe className="text-blue-400 text-lg mb-1" />
              <span className="text-2xl font-black tracking-tight">LKR</span>
              <span className="text-[10px] uppercase font-mono tracking-widest text-white/40 mt-0.5">Region Grid</span>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full pl-0 pr-6 lg:pr-10 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-20">
        {/* SIDEBAR FILTER INTERFACE PANEL */}
        <div className="lg:col-span-3 xl:col-span-2.5 flex flex-col gap-6 bg-[#160f1a]/95 border-y border-r lg:border-l-0 border-white/10 p-6 rounded-r-2xl h-fit lg:sticky lg:top-6 backdrop-blur-3xl shadow-2xl">
          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold tracking-wider uppercase text-white/40 flex items-center gap-2">
              <FiSearch className="text-[#daa4bc]" /> Search Archive
            </span>
            <div className="flex items-center bg-white/[0.04] border border-white/5 rounded-xl px-3.5 py-2.5 focus-within:border-[#e09e9f]/50 transition-all duration-300">
              <input
                type="text"
                value={search}
                placeholder="Search Title, Author, ISBN..."
                className="bg-transparent flex-1 outline-none text-white placeholder-white/30 text-sm font-medium"
                onChange={(e) => handleSearchChange(e.target.value)}
              />
              {search && <FiX className="cursor-pointer text-white/40 hover:text-white" onClick={() => handleSearchChange("")} />}
            </div>
          </div>

          <hr className="border-white/5" />

          {/* SLIDER PRICE SELECTION ELEMENT */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold tracking-wider uppercase text-white/40 flex items-center gap-2">
              <FiDollarSign className="text-[#e09e9f]" /> Max Price Range
            </span>
            <div className="flex flex-col gap-2 bg-white/[0.01] rounded-xl border border-white/[0.02] p-3">
              <div className="flex justify-between items-baseline">
                <span className="text-[11px] font-mono text-white/30">0 LKR</span>
                <div className="text-right">
                  <span className="text-[#e09e9f] font-mono font-bold text-lg">{selectedPrice.toLocaleString()}</span>
                  <span className="text-[10px] font-mono text-white/40 ml-1">LKR</span>
                </div>
              </div>
              <input
                type="range"
                min="0"
                max={maxPriceLimit}
                step="50"
                value={selectedPrice}
                onChange={(e) => setSelectedPrice(Number(e.target.value))}
                className="w-full accent-[#e09e9f] bg-white/10 h-1.5 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          <hr className="border-white/5" />

          {/* TAG-BASED SYSTEM COLLECTIONS CHECKBOX LIST */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold tracking-wider uppercase text-white/40 flex items-center gap-2">
              <FiAward className="text-[#daa4bc]" /> Collections
            </span>
            <div className="flex flex-col gap-1.5 max-h-[200px] overflow-y-auto pr-1 custom-scrollbar">
              {curatedBadges.map((badge, i) => {
                const isSelected = selectedBadges.includes(badge);
                return (
                  <button
                    key={i}
                    onClick={() => handleBadgeToggle(badge)}
                    className="flex items-center text-left group w-full py-1.5 text-white/70 hover:text-white transition-colors duration-200"
                  >
                    <div className={`w-4 h-4 rounded border mr-3 flex items-center justify-center transition-all duration-300 shrink-0 ${
                      isSelected ? "bg-[#daa4bc] border-transparent shadow-[0_0_10px_rgba(218,164,188,0.3)]" : "border-white/20 bg-white/[0.02]"
                    }`}>
                      {isSelected && (
                        <svg className="w-2.5 h-2.5 text-black stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className={`text-sm tracking-wide ${isSelected ? "text-[#daa4bc] font-bold" : "font-medium"}`}>{badge}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-white/5" />

          {/* GENRE TOGGLES LIST */}
          <div className="flex flex-col gap-3">
            <span className="text-xs font-bold tracking-wider uppercase text-white/40 flex items-center gap-2">
              <FiSliders className="text-[#e09e9f]" /> Filter By Genre
            </span>
            <div className="flex flex-col gap-1.5 max-h-[220px] overflow-y-auto pr-1 custom-scrollbar">
              {genres.map((g, i) => {
                const isSelected = selectedGenres.includes(g);
                return (
                  <button
                    key={i}
                    onClick={() => handleGenreToggle(g)}
                    className="flex items-center text-left group w-full py-1.5 text-white/70 hover:text-white transition-colors duration-200"
                  >
                    <div className={`w-4 h-4 rounded border mr-3 flex items-center justify-center transition-all duration-300 shrink-0 ${
                      isSelected ? "bg-[#e09e9f] border-transparent shadow-[0_0_10px_rgba(224,158,159,0.3)]" : "border-white/20 bg-white/[0.02]"
                    }`}>
                      {isSelected && (
                        <svg className="w-2.5 h-2.5 text-black stroke-[3]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                    <span className={`text-sm tracking-wide ${isSelected ? "text-[#e09e9f] font-bold" : "font-medium"}`}>{g}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* CATALOG CONTENT RENDERING WORKSPACE */}
        <div className="lg:col-span-9 xl:col-span-9.5 pl-4 lg:pl-0">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8 p-4 bg-white/[0.02] border border-white/5 rounded-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-white/40 uppercase font-mono tracking-wider mr-2">Active Controls:</span>
              {search && <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/80">Query: "{search}" <FiX className="cursor-pointer" onClick={() => handleSearchChange("")} /></span>}
              {!selectedGenres.includes("All") && selectedGenres.map((g, i) => <span key={i} className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-[#e09e9f]/10 border border-[#e09e9f]/30 text-[#e09e9f]">{g} <FiX className="cursor-pointer" onClick={() => handleGenreToggle(g)} /></span>)}
              {!selectedBadges.includes("All Collections") && selectedBadges.map((b, i) => <span key={i} className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-[#daa4bc]/10 border border-[#daa4bc]/30 text-[#daa4bc]">{b} <FiX className="cursor-pointer" onClick={() => handleBadgeToggle(b)} /></span>)}
              {selectedPrice < maxPriceLimit && <span className="inline-flex items-center gap-1.5 text-xs px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400">Under {selectedPrice} LKR <FiX className="cursor-pointer" onClick={() => setSelectedPrice(maxPriceLimit)} /></span>}
              {search === "" && selectedGenres.includes("All") && selectedBadges.includes("All Collections") && selectedPrice === maxPriceLimit && <span className="inline-flex items-center gap-1.5 text-xs text-white/30 italic"><FiCheckCircle /> Displaying unfiltered catalog parameters</span>}
            </div>
            {(search || !selectedGenres.includes("All") || !selectedBadges.includes("All Collections") || selectedPrice < maxPriceLimit) && (
              <button onClick={clearFilters} className="text-xs font-bold text-[#e09e9f] hover:text-white underline tracking-wide">Clear All Constraints</button>
            )}
          </div>

          {filteredBooks.length === 0 ? (
            <div className="text-center py-24 bg-white/[0.01] border border-white/5 rounded-3xl max-w-xl mx-auto flex flex-col items-center justify-center">
              <div className="p-5 rounded-full bg-white/5 text-white/20 mb-4 text-4xl"><FiInbox /></div>
              <h3 className="text-xl font-bold mb-1">No Entries Found</h3>
              <p className="text-white/40 text-sm max-w-xs text-center">We couldn't track down any matching entries via your active collection or genre criteria matrix.</p>
              <button onClick={clearFilters} className="mt-6 px-4 py-2 bg-white/5 border border-white/10 text-white text-xs font-bold rounded-xl">Reset Grid Filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {filteredBooks.map((book) => <BookCard key={book.id} book={book} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Books;