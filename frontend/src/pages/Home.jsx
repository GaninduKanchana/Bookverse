import { useContext, useEffect, useState, useMemo } from "react";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";
import axios from "axios";
import { Link } from "react-router-dom";

import {
  FaStar,
  FaFire,
  FaRegClock,
  FaAward,
  FaChartLine,
  FaBook,
  FaHeart,
} from "react-icons/fa";

import {
  FiFeather,
  FiSearch,
  FiEye,
  FiShoppingCart,
  FiArrowRight,
  FiBookmark,
  FiTruck,      
  FiShield,      
  FiHeadphones,  
} from "react-icons/fi";

import { GiAncientColumns } from "react-icons/gi";
import { BiBookOpen } from "react-icons/bi"; 

import heroBg1 from "../assets/Carousel1.png";
import heroBg2 from "../assets/Carousel2.png";
import heroBg3 from "../assets/Carousel3.png";

const carouselImages = [heroBg1, heroBg2, heroBg3];

const checkVisibility = (book, flagColumn, tagValue) => {
  if (!book) return false;
  
  // Safe normalization evaluation to make sure strings vs integers don't trip flags up
  if (
    book[flagColumn] === 1 || 
    book[flagColumn] === true || 
    book[flagColumn] === "1" || 
    book[flagColumn] === "true"
  ) {
    return true;
  }

  if (flagColumn === "editors_pick") {
    if (book.editors_choice === 1 || book.editors_choice === true || book.editorsPick === 1 || book.editorsPick === true) {
      return true;
    }
  }
  if (flagColumn === "top_pick") {
    if (book.trending === 1 || book.trending === true || book.trending_now === 1 || book.trending_now === true) {
      return true;
    }
  }

  if (Array.isArray(book.tags)) {
    const cleanTargetTag = tagValue.toLowerCase().replace(/[-_ ]/g, "");
    return book.tags.some(t => {
      if (typeof t !== "string") return false;
      return t.toLowerCase().replace(/[-_ ]/g, "") === cleanTargetTag;
    });
  }

  return false;
};

function BookCard({ book, onAddToCart }) {
  const isNew = checkVisibility(book, "new_arrival", "new-arrival");
  const isHot = checkVisibility(book, "best_seller", "bestseller");

  // Forced absolute numerical conversion
  const originalPrice = Number(book.price || 0);
  const rawDiscount = Number(book.discount || 0);

  // Check if your discount column is used for percentage vs absolute lower price
  const isPercentage = rawDiscount > 0 && rawDiscount < 100;
  
  const finalPrice = isPercentage 
    ? originalPrice * (1 - rawDiscount / 100) 
    : (rawDiscount > 0 ? rawDiscount : originalPrice);

  // Explicit calculation to prove true discount existence
  const hasDiscount = rawDiscount > 0 && finalPrice < originalPrice;

  return (
    <div className="book-card-container group relative min-w-[210px] sm:min-w-[260px] max-w-[260px] bg-gradient-to-b from-white/[0.02] via-white/[0.01] to-transparent backdrop-blur-xl border border-white/5 rounded-3xl p-5 hover:-translate-y-2 transition-all duration-500 flex flex-col justify-between snap-start shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] hover:border-[#e09e9f]/30 hover:shadow-[#e09e9f]/5 overflow-hidden">
      
      <div className="absolute -inset-px bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl z-0" />

      <div className="relative z-10">
        <div className="relative bg-black/40 rounded-2xl p-3 overflow-hidden border border-white/5 shadow-inner flex items-center justify-center group-hover:bg-black/20 transition-colors duration-500 h-52 sm:h-64">
          
          <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-20">
            {hasDiscount && (
              <span className="bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider backdrop-blur-md animate-pulse">
                {isPercentage ? `${Math.round(rawDiscount)}% OFF` : 'SALE'}
              </span>
            )}
            {isHot && (
              <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider backdrop-blur-md">HOT</span>
            )}
            {isNew && (
              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider backdrop-blur-md">NEW</span>
            )}
          </div>

          <img
            src={book.image || "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500&q=80"}
            className="h-full w-full object-contain transform group-hover:scale-105 transition-transform duration-500 drop-shadow-[0_12px_24px_rgba(0,0,0,0.5)]"
            alt={book.title || "Book Cover"}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500&q=80";
            }}
          />
          
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-sm">
            <Link
              to={`/book/${book.id}`}
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white p-3 rounded-xl text-base transition-transform transform hover:scale-110 shadow-lg"
            >
              <FiEye />
            </Link>
          </div>
        </div>

        <span className="text-[10px] uppercase font-bold tracking-widest text-white/30 block mt-4 px-1">{book.genre || "LITERARY DIRECTORY"}</span>
        
        <h3 className="font-bold mt-1 text-base truncate text-white/90 group-hover:text-white transition-colors px-1">
          {book.title || "Untitled Document"}
        </h3>

        <div className="flex items-baseline flex-wrap gap-x-2 gap-y-0.5 mt-1 px-1">
          {hasDiscount ? (
            <>
              <span className="text-lg font-black bg-gradient-to-r from-[#e09e9f] to-[#daa4bc] bg-clip-text text-transparent">
                Rs. {finalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
              <span className="text-xs text-white/30 line-through font-medium">
                Rs. {originalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </>
          ) : (
            <span className="text-lg font-black bg-gradient-to-r from-[#e09e9f] to-[#daa4bc] bg-clip-text text-transparent">
              Rs. {originalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          )}
        </div>
      </div>

      <button
        onClick={(e) => onAddToCart(e, book)}
        className="relative z-10 w-full mt-5 bg-gradient-to-r from-[#daa4bc]/10 to-[#e09e9f]/10 group-hover:from-[#daa4bc] group-hover:to-[#e09e9f] text-[#e09e9f] group-hover:text-[#110b14] border border-[#e09e9f]/20 group-hover:border-transparent py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
      >
        <FiShoppingCart className="text-sm transition-transform group-hover:rotate-12" />
        Add To Cart
      </button>
    </div>
  );
}

function Section({ title, tagline, data, icon: Icon, themeAccent, onAddToCart }) {
  const cleanTitle = title.replace(/[⭐🔥🆕🏆📈📘❤️🔍]/g, "").trim();
  const accentColor = themeAccent || "#e09e9f";

  return (
    <section className="mb-24 relative">
      <div 
        className="absolute -top-20 left-10 w-[500px] h-[500px] rounded-full pointer-events-none opacity-[0.03] blur-[120px]"
        style={{ background: accentColor }}
      />

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 border-b border-white/5 pb-4 gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <div 
              className="p-2 rounded-xl border"
              style={{ backgroundColor: `${accentColor}08`, borderColor: `${accentColor}20` }}
            >
              <Icon className="text-xl" style={{ color: accentColor }} />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase">
              {cleanTitle}
            </h2>
          </div>
          <p className="text-xs text-white/40 font-medium tracking-wide pl-1">
            {tagline}
          </p>
        </div>

        <Link
          to="/books"
          className="group inline-flex items-center gap-2 px-5 py-2.5 bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 rounded-xl text-xs font-bold tracking-widest uppercase transition-all shadow-md text-white/70 hover:text-white"
        >
          Expand Node
          <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-300 text-sm" />
        </Link>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-6 -mx-4 px-4 lg:mx-0 lg:px-0 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/5 hover:scrollbar-thumb-white/10 snap-x">
        {data.length === 0 ? (
          <div className="w-full py-16 bg-white/[0.01] border border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center text-center">
            <FiBookmark className="text-3xl text-white/10 mb-2" />
            <p className="text-white/30 text-xs font-mono">NO_DATA_SHARDS_AVAILABLE_IN_THIS_INDEX</p>
          </div>
        ) : (
          data.map((book, i) => (
            <BookCard 
              key={book.id ? `book-${book.id}-${book.price}-${book.discount || 'nodisc'}` : `idx-${i}`} 
              book={book} 
              onAddToCart={onAddToCart}
            />
          ))
        )}
      </div>
    </section>
  );
}

function Home() {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const { addToCart } = useContext(CartContext);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % carouselImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/books?t=${Date.now()}`);
        
        const formattedBooks = res.data.map((book) => {
          let parsedTags = [];
          try {
            parsedTags = typeof book.tags === "string" ? JSON.parse(book.tags || "[]") : (book.tags || []);
          } catch (e) {
            console.error("Failed to parse tags for book:", book.id, e);
          }

          return {
            ...book,
            tags: parsedTags,
            price: Number(book.price || 0),
            discount: Number(book.discount || 0),
            featured: Number(book.featured || 0),
            best_seller: Number(book.best_seller || 0),
            new_arrival: Number(book.new_arrival || 0),
            popular: Number(book.popular || 0),
            top_pick: Number(book.top_pick || 0),
            editors_pick: Number(book.editors_pick || 0)
          };
        });

        console.log("SUCCESSFULLY READ ACTIVE INVENTORY BUFFER:", formattedBooks);
        setBooks(formattedBooks);
      } catch (err) {
        console.error("Error connecting to inventory node:", err);
      }
    };
    fetchBooks();
  }, []);

  const safeBooks = useMemo(() => books.filter((b) => b && (b.title || b.id)), [books]);

  // Global Master Search Filter applied across all safe inventory items
  const searchedResults = useMemo(() => {
    if (!search.trim()) return [];
    const query = search.toLowerCase();
    return safeBooks.filter((b) => {
      const titleMatch = b.title ? b.title.toLowerCase().includes(query) : false;
      const authorMatch = b.author ? b.author.toLowerCase().includes(query) : false;
      return titleMatch || authorMatch;
    });
  }, [safeBooks, search]);

  const categorizedClusters = useMemo(() => {
    return {
      featured: safeBooks.filter((b) => checkVisibility(b, "featured", "featured")),
      bestSellers: safeBooks.filter((b) => checkVisibility(b, "best_seller", "bestseller")),
      newArrivals: safeBooks.filter((b) => checkVisibility(b, "new_arrival", "new-arrival")),
      editorsPicks: safeBooks.filter((b) => checkVisibility(b, "editors_pick", "editorspick")),
      trendingNow: safeBooks.filter((b) => checkVisibility(b, "top_pick", "trendingnow")),
      classics: safeBooks.filter((b) => checkVisibility(b, "tags", "classic")), 
      popular: safeBooks.filter((b) => checkVisibility(b, "popular", "popular")),
    };
  }, [safeBooks]);

  const handleAddToCart = (e, book) => {
    const img = e.currentTarget.closest(".book-card-container")?.querySelector("img");
    const cartIcon = document.getElementById("cart-icon");

    if (!img || !cartIcon) {
      addToCart(book);
      toast.success(`${book.title || "Book"} added to cart 🛒`);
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
    clone.style.transition = "all 0.8s cubic-bezier(0.25, 1, 0.5, 1)";
    clone.style.borderRadius = "12px";
    clone.style.pointerEvents = "none";

    document.body.appendChild(clone);

    requestAnimationFrame(() => {
      clone.style.left = `${cartRect.left}px`;
      clone.style.top = `${cartRect.top}px`;
      clone.style.width = "30px";
      clone.style.height = "30px";
      clone.style.opacity = "0.3";
    });

    setTimeout(() => {
      clone.remove();
      addToCart(book);
      toast.success(`${book.title || "Book"} added to cart 🛒`);
    }, 800);
  };

  const isSearching = search.trim().length > 0;

  return (
    <div className="min-h-screen bg-[#110b14] text-white relative overflow-x-hidden font-sans antialiased">
      
      <div className="absolute w-[800px] h-[800px] bg-[#daa4bc]/5 blur-[150px] -top-80 -left-80 pointer-events-none rounded-full" />
      <div className="absolute w-[800px] h-[800px] bg-[#e09e9f]/3 blur-[150px] bottom-0 right-0 pointer-events-none rounded-full" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      {/* HERO SECTION CAROUSEL */}
      <div className="relative w-full h-[650px] md:h-[750px] lg:h-[850px] overflow-hidden border-b border-white/5">
        {carouselImages.map((img, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              idx === currentIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"
            } transition-transform duration-[2000ms]`}
            style={{
              backgroundImage: `url(${img})`,
              backgroundSize: "cover",
              backgroundPosition: "center center",
              backgroundRepeat: "no-repeat",
            }}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-t from-[#110b14] via-black/30 to-black/50 z-10" />

        <div className="absolute inset-0 z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="w-full sm:w-auto max-w-xl bg-black/30 backdrop-blur-xl rounded-[2.5rem] p-6 sm:p-10 border border-white/10 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.8)]">
            
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-6 shadow-inner">
              <span className="w-1.5 h-1.5 rounded-full bg-[#e09e9f] animate-pulse"></span>
              <span className="text-xs text-white/70 font-black uppercase tracking-widest flex items-center gap-1.5">
                <FiFeather className="text-[#e09e9f]" />
                BookVerse Engine v4.9
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black leading-[1.1] mb-4 tracking-tight text-white">
              Find Your Next
              <br />
              <span className="bg-gradient-to-r from-[#daa4bc] via-[#fefefe] to-[#e09e9f] bg-clip-text text-transparent">
                Great Read.
              </span>
            </h2>

            <p className="text-white/50 text-sm sm:text-base mb-8 max-w-md font-medium leading-relaxed">
              Synchronize instantly with thousands of deep narrative directories. Map new literary vectors and explore isolated genre shards seamlessly.
            </p>

            <form onSubmit={(e) => e.preventDefault()} className="flex items-center bg-black/50 border border-white/10 rounded-2xl pl-4 pr-2 py-2 w-full backdrop-blur-md focus-within:border-[#e09e9f]/50 focus-within:shadow-[0_0_24px_rgba(224,158,159,0.15)] transition-all duration-300 mb-6 shadow-2xl">
              <FiSearch className="text-white/30 mr-2 text-base shrink-0" />
              <input
                type="text"
                value={search}
                placeholder="Query system files (title, author)..."
                className="bg-transparent flex-1 outline-none text-white placeholder-white/20 text-xs sm:text-sm font-medium min-w-0"
                onChange={(e) => setSearch(e.target.value)}
              />
              {search && (
                <button 
                  type="button"
                  onClick={() => setSearch("")} 
                  className="text-xs text-white/40 hover:text-white mr-2 transition-colors font-bold uppercase tracking-wider"
                >
                  Clear
                </button>
              )}
            </form>

            <div className="flex flex-wrap gap-4 mb-8">
              <Link
                to="/books"
                className="bg-gradient-to-r from-[#daa4bc] to-[#e09e9f] px-6 py-3.5 rounded-xl font-black text-xs uppercase tracking-widest text-black hover:scale-105 transition-all duration-300 shadow-xl shadow-[#e09e9f]/10 flex items-center gap-2"
              >
                Explore Books
                <FiArrowRight />
              </Link>
              <Link
                to="/about"
                className="bg-white/5 border border-white/10 px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest hover:bg-white/10 backdrop-blur-md transition-colors duration-300"
              >
                Learn More
              </Link>
            </div>

            <div className="pt-6 border-t border-white/5 grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
              <div className="flex items-center gap-3 group/feat">
                <div className="p-2.5 rounded-xl bg-[#e09e9f]/5 border border-[#e09e9f]/10 text-[#e09e9f] group-hover/feat:bg-[#e09e9f]/10 group-hover/feat:text-[#daa4bc] transition-all duration-300">
                  <FiTruck className="text-base" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white/90 tracking-wide">Free Shipping</h4>
                  <p className="text-[11px] text-white/40 mt-0.5">on orders over Rs. 20,000</p>
                </div>
              </div>

              <div className="flex items-center gap-3 group/feat">
                <div className="p-2.5 rounded-xl bg-[#e09e9f]/5 border border-[#e09e9f]/10 text-[#e09e9f] group-hover/feat:bg-[#e09e9f]/10 group-hover/feat:text-[#daa4bc] transition-all duration-300">
                  <FiShield className="text-base" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white/90 tracking-wide">Secure Payment</h4>
                  <p className="text-[11px] text-white/40 mt-0.5">100% protected</p>
                </div>
              </div>

              <div className="flex items-center gap-3 group/feat">
                <div className="p-2.5 rounded-xl bg-[#e09e9f]/5 border border-[#e09e9f]/10 text-[#e09e9f] group-hover/feat:bg-[#e09e9f]/10 group-hover/feat:text-[#daa4bc] transition-all duration-300">
                  <FiHeadphones className="text-base" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white/90 tracking-wide">24/7 Support</h4>
                  <p className="text-[11px] text-white/40 mt-0.5">We're here to help</p>
                </div>
              </div>
            </div>

          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-35 flex gap-3">
          {carouselImages.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                idx === currentIndex ? "bg-[#e09e9f] w-8" : "bg-white/20 hover:bg-white/40 w-2"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mt-20">
        
        {/* INFOGRAPHIC CATEGORIES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          <div className="group/cat relative bg-gradient-to-br from-white/[0.03] to-transparent border border-white/5 hover:border-[#e09e9f]/20 rounded-2xl p-5 flex items-center gap-4 transition-all duration-300 hover:-translate-y-1 shadow-lg backdrop-blur-sm cursor-pointer">
            <div className="p-3.5 rounded-xl bg-[#e09e9f]/5 text-[#e09e9f] border border-[#e09e9f]/10 group-hover/cat:bg-[#e09e9f] group-hover/cat:text-[#110b14] transition-all duration-300 shadow-inner">
              <BiBookOpen className="text-xl sm:text-2xl" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-black text-white/90 group-hover/cat:text-[#e09e9f] transition-colors tracking-wide uppercase">Classic Literature</h3>
              <p className="text-[10px] sm:text-xs text-white/40 mt-0.5 font-medium leading-tight">Timeless tales that inspire generations</p>
            </div>
          </div>

          <div className="group/cat relative bg-gradient-to-br from-white/[0.03] to-transparent border border-white/5 hover:border-[#e09e9f]/20 rounded-2xl p-5 flex items-center gap-4 transition-all duration-300 hover:-translate-y-1 shadow-lg backdrop-blur-sm cursor-pointer">
            <div className="p-3.5 rounded-xl bg-[#e09e9f]/5 text-[#e09e9f] border border-[#e09e9f]/10 group-hover/cat:bg-[#e09e9f] group-hover/cat:text-[#110b14] transition-all duration-300 shadow-inner">
              <FiBookmark className="text-xl sm:text-2xl" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-black text-white/90 group-hover/cat:text-[#e09e9f] transition-colors tracking-wide uppercase">Rare & Collectible</h3>
              <p className="text-[10px] sm:text-xs text-white/40 mt-0.5 font-medium leading-tight">Unique finds for true book lovers</p>
            </div>
          </div>

          <div className="group/cat relative bg-gradient-to-br from-white/[0.03] to-transparent border border-white/5 hover:border-[#e09e9f]/20 rounded-2xl p-5 flex items-center gap-4 transition-all duration-300 hover:-translate-y-1 shadow-lg backdrop-blur-sm cursor-pointer">
            <div className="p-3.5 rounded-xl bg-[#e09e9f]/5 text-[#e09e9f] border border-[#e09e9f]/10 group-hover/cat:bg-[#e09e9f] group-hover/cat:text-[#110b14] transition-all duration-300 shadow-inner">
              <GiAncientColumns className="text-xl sm:text-2xl" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-black text-white/90 group-hover/cat:text-[#e09e9f] transition-colors tracking-wide uppercase">Ancient Wisdom</h3>
              <p className="text-[10px] sm:text-xs text-white/40 mt-0.5 font-medium leading-tight">Knowledge from across the ages</p>
            </div>
          </div>

          <div className="group/cat relative bg-gradient-to-br from-white/[0.03] to-transparent border border-white/5 hover:border-[#e09e9f]/20 rounded-2xl p-5 flex items-center gap-4 transition-all duration-300 hover:-translate-y-1 shadow-lg backdrop-blur-sm cursor-pointer">
            <div className="p-3.5 rounded-xl bg-[#e09e9f]/5 text-[#e09e9f] border border-[#e09e9f]/10 group-hover/cat:bg-[#e09e9f] group-hover/cat:text-[#110b14] transition-all duration-300 shadow-inner">
              <FaStar className="text-xl sm:text-2xl" />
            </div>
            <div>
              <h3 className="text-xs sm:text-sm font-black text-white/90 group-hover/cat:text-[#e09e9f] transition-colors tracking-wide uppercase">New Arrivals</h3>
              <p className="text-[10px] sm:text-xs text-white/40 mt-0.5 font-medium leading-tight">Fresh stories and new perspectives</p>
            </div>
          </div>
        </div>

        {/* CONDITIONALLY RENDERED INTERFACE LAYOUT CHANNELS */}
        {isSearching ? (
          <Section 
            title="🔍 Search Results" 
            tagline={`Found ${searchedResults.length} matching data index entries for "${search}"`}
            data={searchedResults} 
            icon={FiSearch} 
            themeAccent="#daa4bc"
            onAddToCart={handleAddToCart}
          />
        ) : (
          <>
            <Section 
              title="⭐ Featured Books" 
              tagline="High-priority literary nodes configured for ultimate architectural distinction with limited promotional rates."
              data={categorizedClusters.featured} 
              icon={FaStar} 
              themeAccent="#dba4bc"
              onAddToCart={handleAddToCart}
            />
            
            <Section 
              title="🔥 Best Sellers" 
              tagline="High-velocity data shards experiencing heavy consumer request loads and flash pricing cuts."
              data={categorizedClusters.bestSellers} 
              icon={FaFire} 
              themeAccent="#e09e9f"
              onAddToCart={handleAddToCart}
            />

            <Section 
              title="🏆 Editor's Pick" 
              tagline="Hand-curated, top-tier selections recommended by our chief literary directors."
              data={categorizedClusters.editorsPicks} 
              icon={FaAward} 
              themeAccent="#f59e0b"
              onAddToCart={handleAddToCart}
            />

            <Section 
              title="📈 Trending Now" 
              tagline="Fastest-growing titles across community channels this week."
              data={categorizedClusters.trendingNow} 
              icon={FaChartLine} 
              themeAccent="#ec4899"
              onAddToCart={handleAddToCart}
            />

            <Section 
              title="🆕 New Arrivals" 
              tagline="Freshly compiled index payloads integrated directly into our global marketplace warehouse."
              data={categorizedClusters.newArrivals} 
              icon={FaRegClock} 
              themeAccent="#34d399"
              onAddToCart={handleAddToCart}
            />

            <Section 
              title="📘 Classics" 
              tagline="Timeless masterpieces that shaped the foundations of literature."
              data={categorizedClusters.classics} 
              icon={FaBook} 
              themeAccent="#6366f1"
              onAddToCart={handleAddToCart}
            />

            <Section 
              title="❤️ Popular" 
              tagline="All-time user favorites with consistently high rating profiles."
              data={categorizedClusters.popular} 
              icon={FaHeart} 
              themeAccent="#a855f7"
              onAddToCart={handleAddToCart}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default Home;