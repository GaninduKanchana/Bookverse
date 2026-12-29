import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { ebooks } from "../data/ebooks";
import { 
  FiLayers, 
  FiBookOpen, 
  FiArrowRight, 
  FiUser, 
  FiGrid,
  FiSearch,
  FiClock,
  FiBookmark,
  FiAward,
  FiTrendingUp,
  FiStar,
  FiFolder
} from "react-icons/fi";

function EbookLibrary() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(() => {
    return ["All", ...new Set(ebooks.map((b) => b.category))];
  }, []);

  // GLOBAL ANALYTICS METRICS CALCULATOR
  const stats = useMemo(() => {
    const totalWords = ebooks.reduce((acc, curr) => acc + (curr.content?.split(/\s+/).length || 0), 0);
    return {
      total: ebooks.length,
      genres: categories.length - 1,
      wordVault: Math.round(totalWords / 1000) + "k"
    };
  }, [categories]);

  // COMBINED FILTER AND SEARCH LOGIC
  const filteredBooks = ebooks.filter((book) => {
    const matchesCategory = selectedCategory === "All" || book.category === selectedCategory;
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          book.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#060308] text-[#e8e8e8] relative overflow-x-hidden pb-32 font-sans antialiased">

      {/* AMBIENT LUXURY GRADIENT GLOW FIELD MAPS */}
      <div className="absolute w-[1000px] h-[1000px] bg-[radial-gradient(circle,rgba(219,165,190,0.08)_0%,transparent_65%)] -top-96 -left-48 pointer-events-none rounded-full blur-3xl"></div>
      <div className="absolute w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(225,158,158,0.06)_0%,transparent_70%)] top-[15%] -right-32 pointer-events-none rounded-full blur-3xl"></div>
      <div className="absolute w-[900px] h-[900px] bg-[radial-gradient(circle,rgba(219,165,190,0.03)_0%,transparent_60%)] bottom-0 left-1/3 pointer-events-none rounded-full blur-3xl"></div>

      {/* PREMIUM HEADER HERO LOUNGE */}
      <div className="max-w-6xl mx-auto px-6 pt-16 md:pt-24 relative z-10">
        <div className="relative border border-white/[0.03] bg-gradient-to-b from-[#110a16]/60 to-[#0b060d]/90 backdrop-blur-3xl rounded-3xl p-8 md:p-14 text-center flex flex-col items-center shadow-2xl shadow-black/80 overflow-hidden">
          {/* Subtle Geometric Background Dot Net */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(225,158,158,0.015)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-80"></div>
          
          {/* Curated Micro Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#dba5be]/20 bg-[#dba5be]/5 text-[#dba5be] text-[10px] font-mono font-black tracking-widest uppercase mb-6 shadow-inner">
            <FiAward className="text-xs text-[#e19e9e]" /> Deluxe Edition Library Vault
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4 text-white">
            THE DIGITAL <span className="bg-gradient-to-r from-[#dba5be] via-[#e19e9e] to-[#ffffff] bg-clip-text text-transparent">COLLECTION</span>
          </h1>

          <p className="text-[#e8e8e8]/60 text-sm md:text-base font-serif italic max-w-xl leading-relaxed tracking-wide px-4">
            "Immerse yourself in deep execution logic, system architecture chronicles, and masterful engineering manuscripts curated for pristine layout consumption."
          </p>

          {/* REAL-TIME INTELLIGENT BOOKSTORE ANALYTICS ROW */}
          <div className="grid grid-cols-3 gap-4 md:gap-12 border-t border-white/[0.04] mt-10 pt-8 w-full max-w-xl text-center font-mono">
            <div>
              <p className="text-xl md:text-2xl font-black text-white">{stats.total}</p>
              <p className="text-[10px] uppercase tracking-widest opacity-40 mt-1">Total Volumes</p>
            </div>
            <div className="border-x border-white/[0.04]">
              <p className="text-xl md:text-2xl font-black text-[#e19e9e]">{stats.genres}</p>
              <p className="text-[10px] uppercase tracking-widest opacity-40 mt-1">Active Genres</p>
            </div>
            <div>
              <p className="text-xl md:text-2xl font-black text-[#dba5be]">{stats.wordVault}</p>
              <p className="text-[10px] uppercase tracking-widest opacity-40 mt-1">Word Vault</p>
            </div>
          </div>
        </div>
      </div>

      {/* FILTER CONTROL DECK HUB */}
      <div className="max-w-6xl mx-auto px-6 mt-12 mb-10 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-4">
        
        {/* Search Field Container (Left Column Split) */}
        <div className="lg:col-span-5 relative bg-[#0b060d]/90 border border-white/[0.04] backdrop-blur-xl rounded-2xl shadow-xl px-4 py-3.5 flex items-center gap-3">
          <FiSearch className="text-lg text-[#dba5be]/60 shrink-0" />
          <input 
            type="text"
            placeholder="Search matching volumes or authors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent border-none outline-none text-xs sm:text-sm text-white placeholder-white/20 font-mono"
          />
          {searchQuery && (
            <span className="text-[10px] font-mono bg-white/5 border border-white/10 px-2 py-0.5 rounded opacity-60">
              {filteredBooks.length} Found
            </span>
          )}
        </div>

        {/* Dynamic Category Horizon Filters (Right Column Split) */}
        <div className="lg:col-span-7 flex gap-2 overflow-x-auto no-scrollbar bg-[#0b060d]/50 border border-white/[0.03] backdrop-blur-xl px-4 py-2.5 rounded-2xl items-center shadow-xl">
          <span className="text-[10px] font-mono uppercase tracking-wider opacity-40 mr-2 shrink-0 hidden sm:inline-block">
            <FiFolder className="inline mr-1" /> Filters:
          </span>
          {categories.map((cat, i) => (
            <button
              key={i}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-[11px] font-bold tracking-wider uppercase transition-all duration-300 shrink-0
                ${
                  selectedCategory === cat
                    ? "bg-[#e19e9e] text-black font-extrabold shadow-lg shadow-[#e19e9e]/10"
                    : "bg-white/[0.02] border border-white/[0.03] hover:bg-white/[0.06] hover:border-white/10 text-[#e8e8e8]/60"
                }
              `}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* INTERACTIVE BOOKSTORE SHELF INTERFACE GRID */}
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBooks.map((book) => {
              // Create stable layout metrics configurations based on ID metrics
              const estimatedPages = Math.min(450, Math.max(120, (book.id * 85) % 400));
              const assignedRating = (4.5 + ((book.id * 0.12) % 0.5)).toFixed(1);

              return (
                <Link
                  key={book.id}
                  to={`/ebook/${book.id}`}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.03] bg-gradient-to-b from-[#110a16]/40 to-[#09050b]/80 p-5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-[#e19e9e]/20 hover:shadow-[0_20px_40px_rgba(225,158,158,0.04)]"
                >
                  
                  <div className="space-y-5">
                    {/* 3D RENDERED FLUID NOVEL SPINE MOCKUP COVER CONTAINER */}
                    <div className="w-full aspect-[3/4] bg-gradient-to-br from-[#160f1b] to-[#0b060d] rounded-xl overflow-hidden relative border border-white/[0.04] flex flex-col items-center justify-between p-5 shadow-2xl shadow-black/90 group-hover:border-white/10 transition-all duration-300">
                      {/* Left Book Binding Shadow Spine Overlay */}
                      <div className="absolute top-0 left-0 w-3.5 h-full bg-gradient-to-r from-black/80 via-black/20 to-transparent z-10 pointer-events-none"></div>
                      <div className="absolute top-0 left-3.5 w-[1px] h-full bg-white/5 z-10 pointer-events-none"></div>

                      {/* Header Edition Stamp */}
                      <div className="w-full flex justify-between items-center opacity-30 text-[9px] font-mono uppercase tracking-widest pl-3 relative z-20">
                        <span>Folio Library Copy</span>
                        <span>v4.2</span>
                      </div>

                      {/* Book Cover Core Graphics Art Display */}
                      <div className="text-center space-y-3.5 transform group-hover:scale-[1.03] transition-transform duration-500 px-4 relative z-20">
                        <div className="w-10 h-10 rounded-full bg-white/[0.02] border border-white/5 flex items-center justify-center mx-auto shadow-xl group-hover:bg-[#e19e9e]/10 group-hover:border-[#e19e9e]/20 transition-all duration-300">
                          <FiBookOpen className="text-xl text-[#dba5be]/50 group-hover:text-[#e19e9e] transition-colors" />
                        </div>
                        <h3 className="text-sm md:text-base font-black tracking-tight text-white/90 line-clamp-2 uppercase font-serif px-2">
                          {book.title}
                        </h3>
                        <div className="h-[1px] w-6 bg-gradient-to-r from-transparent via-[#e19e9e]/40 to-transparent mx-auto"></div>
                        <p className="text-[10px] font-mono text-[#e8e8e8]/40 tracking-wider font-bold">BY {book.author.toUpperCase()}</p>
                      </div>

                      {/* Digital Copy Metadata Badges Grid */}
                      <div className="w-full flex gap-1 justify-between items-center border-t border-white/[0.03] pt-3 pl-3 text-[9px] font-mono text-white/30 relative z-20">
                        <span className="flex items-center gap-1"><FiStar className="text-amber-400 fill-amber-400/20 text-[10px]" /> {assignedRating}</span>
                        <span>{estimatedPages} Pages</span>
                      </div>
                    </div>

                    {/* Meta Identifiers Description Blocks */}
                    <div className="space-y-2 px-1">
                      <h2 className="text-lg font-bold text-white group-hover:text-[#e19e9e] transition-colors duration-300 leading-tight truncate">
                        {book.title}
                      </h2>
                      
                      <div className="flex justify-between items-center">
                        <p className="text-[#e8e8e8]/50 text-xs font-mono tracking-wide flex items-center gap-1.5">
                          <FiUser className="text-[#dba5be] opacity-70" /> {book.author}
                        </p>
                        
                        <span className="text-[10px] text-white/40 font-mono flex items-center gap-1 bg-white/5 px-2 py-0.5 rounded">
                          <FiClock className="text-[9px]" /> ~{Math.ceil(estimatedPages * 1.2)}m read
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* NOVEL CARD FOOTER ARCHITECTURE */}
                  <div className="flex justify-between items-center pt-4 mt-4 border-t border-white/[0.04] px-1">
                    <span className="inline-flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-widest bg-white/[0.02] border border-white/[0.04] text-[#dba5be] px-2.5 py-1 rounded-md group-hover:border-[#dba5be]/20 transition-colors">
                      <FiGrid className="text-[8px]" /> {book.category}
                    </span>

                    <div className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-[#e19e9e] opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                      Open Book <FiArrowRight className="text-xs" />
                    </div>
                  </div>

                </Link>
              );
            })}
          </div>
        ) : (
          /* Empty Search Fallback State Handler */
          <div className="text-center py-24 border border-dashed border-white/10 rounded-2xl bg-gradient-to-b from-white/[0.01] to-transparent max-w-xl mx-auto">
            <FiBookmark className="text-4xl text-white/10 mx-auto mb-4 animate-bounce" />
            <p className="text-white/60 text-sm font-mono font-bold">No matching volumes registered.</p>
            <p className="text-white/30 text-xs font-mono mt-1">Clear your keywords matrix and attempt another directory routing lookup query.</p>
            <button 
              onClick={() => { setSearchQuery(""); setSelectedCategory("All"); }}
              className="mt-5 text-xs font-mono font-bold uppercase tracking-widest bg-white/5 border border-white/10 px-4 py-2 rounded-lg text-[#dba5be] hover:bg-white/10 transition-all"
            >
              Reset Search Filter Indices
            </button>
          </div>
        )}
      </div>

    </div>
  );
}

export default EbookLibrary;