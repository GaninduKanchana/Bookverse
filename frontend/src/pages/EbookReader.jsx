import { useParams, Link } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { ebooks } from "../data/ebooks";
import {
  FiArrowLeft,
  FiBookOpen,
  FiCompass,
  FiMaximize2,
  FiMinimize2,
  FiType,
  FiHash,
  FiAlertCircle,
  FiFileText,
  FiBookmark,
  FiClock,
  FiPlay,
  FiPause,
  FiLayers,
  FiActivity,
  FiList,
  FiTrash2,
  FiChevronDown
} from "react-icons/fi";

function EbookReader() {
  const { id } = useParams();
  const book = ebooks.find((b) => b.id === Number(id));
  const scrollContainerRef = useRef(null);

  // Core Reading Layout States
  const [fontSize, setFontSize] = useState("md"); 
  const [fontFamily, setFontFamily] = useState("serif"); // serif, sans, mono
  const [lineHeight, setLineHeight] = useState("relaxed"); // snug, relaxed, loose
  const [pageWidth, setPageWidth] = useState("optimal"); // optimal (max-w-2xl), wide (max-w-4xl)
  const [readerTheme, setReaderTheme] = useState("dark"); // dark, sepia, light
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // Real-time Reading Metrics States
  const [readingProgress, setReadingProgress] = useState(0);
  const [sessionMinutes, setSessionMinutes] = useState(0);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [wordsCount, setWordsCount] = useState(0);
  const [minutesRemaining, setMinutesRemaining] = useState(0);

  // Interactive Tools States
  const [bookmarks, setBookmarks] = useState([]);
  const [isAutoscrolling, setIsAutoscrolling] = useState(false);
  const [autoscrollSpeed, setAutoscrollSpeed] = useState(30); // Lower is faster execution interval
  const [activeTab, setActiveTab] = useState("info"); // info, chapters, bookmarks

  // Calculate Reading Statistics on Load
  useEffect(() => {
    if (book?.content) {
      const words = book.content.trim().split(/\s+/).length;
      setWordsCount(words);
      // Average human reads around 200 words per minute
      const totalMinutes = Math.ceil(words / 200);
      setMinutesRemaining(totalMinutes);
    }
  }, [book]);

  // Live Session Timer Thread
  useEffect(() => {
    const interval = setInterval(() => {
      setSessionSeconds((prev) => {
        if (prev === 59) {
          setSessionMinutes((m) => m + 1);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Smart Autoscroll Runtime Engine
  useEffect(() => {
    let scrollInterval = null;
    if (isAutoscrolling && scrollContainerRef.current) {
      scrollInterval = setInterval(() => {
        const el = scrollContainerRef.current;
        el.scrollTop += 1;
        // Turn off automatically if user hits the bottom threshold
        if (el.scrollTop + el.clientHeight >= el.scrollHeight - 2) {
          setIsAutoscrolling(false);
        }
      }, autoscrollSpeed);
    }
    return () => clearInterval(scrollInterval);
  }, [isAutoscrolling, autoscrollSpeed]);

  // Track Progress Metric Positions
  const handleScrollTracker = (e) => {
    const element = e.target;
    const totalHeight = element.scrollHeight - element.clientHeight;
    if (totalHeight > 0) {
      const currentProgress = (element.scrollTop / totalHeight) * 100;
      setReadingProgress(Math.min(currentProgress, 100));
      
      // Dynamically adjust minutes remaining based on current reading distance
      const totalMinutes = Math.ceil(wordsCount / 200);
      const remaining = Math.ceil(totalMinutes * (1 - currentProgress / 100));
      setMinutesRemaining(Math.max(0, remaining));
    }
  };

  // Add Dynamic Bookmark Marker
  const handleAddBookmark = () => {
    const newBookmark = {
      id: Date.now(),
      progress: Math.round(readingProgress),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      scrollPosition: scrollContainerRef.current ? scrollContainerRef.current.scrollTop : 0
    };
    setBookmarks(([newBookmark, ...bookmarks]));
  };

  // Jump to specific bookmark location
  const handleJumpToBookmark = (scrollPos) => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: scrollPos, behavior: "smooth" });
    }
  };

  // Delete individual bookmark
  const handleDeleteBookmark = (e, bookmarkId) => {
    e.stopPropagation();
    setBookmarks(bookmarks.filter(b => b.id !== bookmarkId));
  };

  // Simulated Chapter Jump Matrix
  const handleJumpToChapter = (percent) => {
    if (scrollContainerRef.current) {
      const el = scrollContainerRef.current;
      const targetScroll = (el.scrollHeight - el.clientHeight) * (percent / 100);
      el.scrollTo({ top: targetScroll, behavior: "smooth" });
    }
  };

  if (!book) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#0e0811] text-[#e8e8e8] px-8">
        <div className="w-20 h-20 rounded-xl bg-red-950/20 border border-red-900/30 flex items-center justify-center text-red-400 text-3xl mb-6">
          <FiAlertCircle />
        </div>
        <p className="text-lg font-mono uppercase tracking-widest text-red-400 font-bold">
          Target Book Array Missing From Registry
        </p>
        <Link to="/ebooks" className="mt-8 text-sm uppercase font-bold tracking-widest border border-white/10 bg-white/[0.02] px-8 py-4 rounded-xl text-[#dba5be] hover:border-[#dba5be]/30 transition-all">
          Re-route to Index
        </Link>
      </div>
    );
  }

  // CORE THEME MATRIX CONFIGURATIONS
  const themes = {
    dark: {
      bg: "bg-[#0e0811]",
      canvas: "bg-[#0b060d]",
      text: "text-[#e8e8e8]/90",
      accentText: "text-[#e19e9e]",
      sidebar: "bg-[#120a17]/40",
      border: "border-white/[0.04]",
      toolbar: "from-transparent to-white/[0.01]",
      metaBg: "bg-white/[0.01]",
      pill: "bg-[#e19e9e]/10 border-[#e19e9e]/20 text-[#e19e9e]"
    },
    sepia: {
      bg: "bg-[#f5efe6]",
      canvas: "bg-[#fcf8f2]",
      text: "text-[#433422]",
      accentText: "text-[#8c6239]",
      sidebar: "bg-[#ede4d3]",
      border: "border-[#decfa6]/40",
      toolbar: "from-transparent to-[#433422]/[0.02]",
      metaBg: "bg-[#433422]/[0.02]",
      pill: "bg-[#8c6239]/10 border-[#8c6239]/20 text-[#8c6239]"
    },
    light: {
      bg: "bg-[#f8f9fa]",
      canvas: "bg-white",
      text: "text-[#1a1a1a]",
      accentText: "text-[#c27a75]",
      sidebar: "bg-[#f1f3f5]",
      border: "border-black/[0.05]",
      toolbar: "from-transparent to-black/[0.01]",
      metaBg: "bg-black/[0.02]",
      pill: "bg-black/5 border-black/10 text-black/80"
    }
  };

  const textScales = {
    base: "text-base sm:text-lg",
    md: "text-lg sm:text-xl md:text-2xl",
    lg: "text-xl sm:text-2xl md:text-3xl"
  };

  const fontFamilies = {
    serif: "font-serif tracking-normal",
    sans: "font-sans tracking-wide antialiased",
    mono: "font-mono tracking-tight text-sm"
  };

  const lineHeights = {
    snug: "leading-relaxed",
    relaxed: "leading-loose",
    loose: "leading-[2.4]"
  };

  const currentTheme = themes[readerTheme];

  return (
    <div className={`h-screen ${currentTheme.bg} ${currentTheme.text} flex flex-col overflow-hidden font-sans select-none antialiased transition-colors duration-500`}>
      
      {/* GLOBAL TOP RUNTIME READING PROGRESS TIMELINE */}
      <div className="h-[4px] w-full bg-black/10 relative z-50 shrink-0">
        <div 
          className="h-[4px] bg-gradient-to-r from-[#dba5be] via-[#e19e9e] to-[#e8e8e8] shadow-[0_0_12px_rgba(225,158,158,0.6)] transition-all duration-150 ease-out"
          style={{ width: `${readingProgress}%` }}
        ></div>
      </div>

      {/* WORKSPACE MAIN CONTAINER */}
      <div className="flex flex-1 h-full overflow-hidden relative">

        {/* METADATA DASHBOARD & COMPASS CONTROL SHELF (Left Sidebar) */}
        <div className={`hidden lg:flex flex-col w-[380px] ${currentTheme.sidebar} border-r ${currentTheme.border} p-6 justify-between shrink-0 relative transition-all duration-500 z-10 ${
          isFullscreen ? "-ml-[380px] opacity-0 pointer-events-none" : "ml-0 opacity-100"
        }`}>
          
          <div className="space-y-6 relative z-10 flex flex-col h-full overflow-hidden">
            {/* Top Return Escape Button */}
            <div className="flex items-center justify-between shrink-0">
              <Link to="/ebooks" className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest bg-black/5 hover:bg-black/10 border ${currentTheme.border} px-4 py-2.5 rounded-xl transition-all`}>
                <FiArrowLeft className="text-sm" /> Exit Library
              </Link>
              <button 
                onClick={handleAddBookmark}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase bg-[#e19e9e]/10 text-[#e19e9e] border border-[#e19e9e]/20 px-3 py-2 rounded-xl hover:bg-[#e19e9e]/20 transition-all"
              >
                <FiBookmark /> Add Bookmark
              </button>
            </div>

            {/* Book Spine Core Cover Identification Block */}
            <div className="pt-2 shrink-0">
              <span className={`inline-flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded font-bold ${currentTheme.pill}`}>
                <FiHash /> RE-ID-{String(book.id).padStart(4, '0')}
              </span>
              <h1 className="text-xl font-black uppercase tracking-tight leading-snug mt-2 line-clamp-2">
                {book.title}
              </h1>
              <p className="text-xs font-medium opacity-60 mt-1">By <span className={`${currentTheme.accentText} font-bold`}>{book.author}</span></p>
            </div>

            {/* STRUCTURAL NAVIGATION TABS CONTROL BAR */}
            <div className="flex border-b border-black/10 text-xs font-mono shrink-0">
              {["info", "chapters", "bookmarks"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-2 uppercase font-bold tracking-wider border-b-2 transition-all ${
                    activeTab === tab ? "border-[#e19e9e] text-current" : "border-transparent opacity-40 hover:opacity-100"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* DYNAMIC SUBTAB WORKSPACE PANEL VIEWPORTS */}
            <div className="flex-1 overflow-y-auto pr-1 space-y-4">
              
              {/* TAB 1: LIVE BOOK STATS & ANALYTICS VIEWPORT */}
              {activeTab === "info" && (
                <div className="space-y-4 animate-fadeIn">
                  <div className={`border ${currentTheme.border} rounded-xl ${currentTheme.metaBg} p-4 space-y-3.5 text-xs font-mono`}>
                    <div className="flex justify-between items-center">
                      <span className="flex items-center gap-2 opacity-50"><FiCompass /> Catalog Genre</span>
                      <span className="font-bold uppercase tracking-wide text-[11px]">{book.category}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="flex items-center gap-2 opacity-50"><FiFileText /> Matrix Count</span>
                      <span className="font-bold">{wordsCount.toLocaleString()} words</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="flex items-center gap-2 opacity-50"><FiClock /> Time Remaining</span>
                      <span className="font-bold text-[#e19e9e]">{minutesRemaining} min left</span>
                    </div>
                  </div>

                  {/* Gamified Reading Session Active Tracking Box */}
                  <div className={`border ${currentTheme.border} rounded-xl bg-gradient-to-br from-black/5 to-transparent p-4 font-mono`}>
                    <p className="text-[10px] uppercase font-bold tracking-widest opacity-40 flex items-center gap-1.5">
                      <FiActivity className="text-emerald-500 animate-pulse" /> Active Session Timer
                    </p>
                    <p className="text-2xl font-black text-current mt-1.5">
                      {String(sessionMinutes).padStart(2, '0')}:{String(sessionSeconds).padStart(2, '0')}
                    </p>
                    <p className="text-[10px] opacity-50 mt-1">Keep reading to maintain your processing velocity index.</p>
                  </div>
                </div>
              )}

              {/* TAB 2: CHAPTER MANUSCRIPT JUMP NAVIGATOR */}
              {activeTab === "chapters" && (
                <div className="space-y-1.5 animate-fadeIn font-mono text-xs">
                  {[
                    { title: "Chapter I: The Initiation Gate", startPercent: 0 },
                    { title: "Chapter II: Structural Formations", startPercent: 25 },
                    { title: "Chapter III: Core Data Horizons", startPercent: 50 },
                    { title: "Chapter IV: Advanced Architectural Vectors", startPercent: 75 }
                  ].map((ch, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleJumpToChapter(ch.startPercent)}
                      className={`w-full text-left p-3 rounded-lg border ${currentTheme.border} bg-black/5 hover:bg-black/10 transition-all flex items-center justify-between group`}
                    >
                      <span className="truncate group-hover:text-[#e19e9e] transition-colors"><FiList className="inline mr-2 opacity-60" />{ch.title}</span>
                      <span className="opacity-40 text-[10px]">{ch.startPercent}%</span>
                    </button>
                  ))}
                </div>
              )}

              {/* TAB 3: USER LOCAL SAVED BOOKMARKS CLOUD */}
              {activeTab === "bookmarks" && (
                <div className="space-y-2 animate-fadeIn font-mono text-xs">
                  {bookmarks.length === 0 ? (
                    <div className="text-center py-8 opacity-40 italic border border-dashed border-black/10 rounded-xl">
                      No milestones pinned in this sequence yet.
                    </div>
                  ) : (
                    bookmarks.map((b) => (
                      <div
                        key={b.id}
                        onClick={() => handleJumpToBookmark(b.scrollPosition)}
                        className={`p-3 rounded-xl border ${currentTheme.border} bg-black/5 hover:bg-black/10 transition-all flex items-center justify-between cursor-pointer group`}
                      >
                        <div className="space-y-0.5">
                          <p className="font-bold text-current">Milestone Node Mark</p>
                          <p className="text-[10px] opacity-50">Location Tracker: {b.progress}% · {b.timestamp}</p>
                        </div>
                        <button 
                          onClick={(e) => handleDeleteBookmark(e, b.id)}
                          className="p-2 text-red-400 opacity-0 group-hover:opacity-100 hover:bg-red-500/10 rounded-lg transition-all"
                        >
                          <FiTrash2 />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}

            </div>
          </div>

          {/* Infrastructure Footer Stamp */}
          <div className="text-[10px] font-mono opacity-40 tracking-widest uppercase border-t border-black/5 pt-4 flex items-center gap-2 font-bold shrink-0">
            <FiBookOpen className="text-sm" /> Digital Engine Pipeline v4.9
          </div>
        </div>

        {/* PRIMARY EDITORIAL TYPOGRAPHY VIEWPORT CANVAS */}
        <div className={`flex-1 flex flex-col h-full ${currentTheme.canvas} relative transition-colors duration-500`}>
          
          {/* Mobile UI Interactive Navigation Top Strip */}
          <div className={`lg:hidden w-full px-6 py-4 border-b ${currentTheme.border} ${currentTheme.sidebar} backdrop-blur-xl flex justify-between items-center z-20`}>
            <Link to="/ebooks" className="opacity-70 hover:opacity-100 text-xl"><FiArrowLeft /></Link>
            <div className="max-w-[160px] sm:max-w-md text-center">
              <h2 className="text-sm font-bold uppercase tracking-tight truncate">{book.title}</h2>
              <p className="text-[10px] font-mono opacity-50 truncate">{book.author}</p>
            </div>
            <button 
              onClick={handleAddBookmark} 
              className="text-xs font-mono font-bold border border-black/10 bg-black/5 px-2 py-1 rounded text-[#e19e9e]"
            >
              + Pin
            </button>
          </div>

          {/* DYNAMIC VIEWPORT OPTIONS DECK & PRESET MANAGEMENT BAR */}
          <div className={`w-full h-16 border-b ${currentTheme.border} bg-gradient-to-r ${currentTheme.toolbar} px-4 sm:px-6 flex items-center justify-between z-20 shrink-0 select-none`}>
            
            {/* LEFT ACTIONS ROW: FONTS, FAMILY, LEADING SPACING CONFIGS */}
            <div className="flex items-center gap-4 sm:gap-6 overflow-x-auto no-scrollbar py-2">
              
              {/* Parameter Controller Button Set 1: Size Matrix */}
              <div className="flex items-center gap-1 shrink-0">
                <span className="opacity-40 text-xs font-bold mr-1 hidden sm:inline"><FiType /></span>
                {["base", "md", "lg"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setFontSize(size)}
                    className={`w-8 h-8 rounded-lg text-xs font-mono transition-all flex items-center justify-center border ${
                      fontSize === size 
                        ? "bg-[#e19e9e] text-black border-[#e19e9e] font-bold shadow-sm" 
                        : "bg-black/5 text-current border-transparent hover:bg-black/10"
                    }`}
                  >
                    {size === "base" ? "A" : size === "md" ? "A+" : "A++"}
                  </button>
                ))}
              </div>

              {/* Parameter Controller Button Set 2: Typography Face Engine */}
              <div className="flex items-center gap-1 border-l pl-4 sm:pl-6 border-black/10 shrink-0">
                {["serif", "sans", "mono"].map((family) => (
                  <button
                    key={family}
                    onClick={() => setFontFamily(family)}
                    className={`px-2.5 h-8 rounded-lg text-xs font-mono capitalize transition-all border ${
                      fontFamily === family 
                        ? "bg-[#e19e9e] text-black border-[#e19e9e] font-bold shadow-sm" 
                        : "bg-black/5 text-current border-transparent hover:bg-black/10"
                    }`}
                  >
                    {family}
                  </button>
                ))}
              </div>

              {/* Parameter Controller Button Set 3: Line Spacing Matrices */}
              <div className="hidden md:flex items-center gap-1 border-l pl-6 border-black/10 shrink-0">
                {["snug", "relaxed", "loose"].map((lh) => (
                  <button
                    key={lh}
                    onClick={() => setLineHeight(lh)}
                    className={`px-2.5 h-8 rounded-lg text-xs font-mono capitalize transition-all ${
                      lineHeight === lh ? "bg-black/10 font-bold" : "opacity-50 hover:opacity-100"
                    }`}
                  >
                    {lh === "snug" ? "Compact" : lh === "relaxed" ? "Standard" : "Spacious"}
                  </button>
                ))}
              </div>

              {/* Page Framing Bounds Width Toggles */}
              <div className="hidden xl:flex items-center gap-1 border-l pl-6 border-black/10 shrink-0">
                <button 
                  onClick={() => setPageWidth(pageWidth === "optimal" ? "wide" : "optimal")}
                  className="px-2.5 h-8 rounded-lg text-xs font-mono bg-black/5 hover:bg-black/10"
                >
                  Layout Width: <span className="font-bold text-[#e19e9e] capitalize">{pageWidth}</span>
                </button>
              </div>
            </div>

            {/* RIGHT ACTIONS ROW: AUTOMATED SCROLL & OPTICAL DISPLAY MODULES */}
            <div className="flex items-center gap-3 sm:gap-4 shrink-0 pl-2">
              
              {/* Hands-Free Auto Scroll Machine */}
              <div className="flex items-center gap-1 bg-black/5 rounded-xl p-0.5">
                <button
                  onClick={() => setIsAutoscrolling(!isAutoscrolling)}
                  className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs transition-all ${
                    isAutoscrolling ? "bg-emerald-500 text-white shadow-sm" : "opacity-60 hover:opacity-100"
                  }`}
                  title={isAutoscrolling ? "Pause Autoscroll Engine" : "Activate Autoscroll Engine"}
                >
                  {isAutoscrolling ? <FiPause /> : <FiPlay />}
                </button>
                {isAutoscrolling && (
                  <button
                    onClick={() => setAutoscrollSpeed(prev => Math.max(10, prev - 10))}
                    className="text-[9px] font-mono px-1.5 opacity-60 hover:opacity-100 font-bold"
                    title="Increase Speed Rate"
                  >
                    Spd+
                  </button>
                )}
              </div>

              {/* Ambient Display Theme Grid */}
              <div className="flex items-center gap-1 bg-black/5 p-1 rounded-xl">
                <button onClick={() => setReaderTheme("dark")} className={`w-6 h-6 rounded-md bg-[#0e0811] border ${readerTheme === "dark" ? "border-[#e19e9e]" : "border-transparent"}`} />
                <button onClick={() => setReaderTheme("sepia")} className={`w-6 h-6 rounded-md bg-[#f5efe6] border ${readerTheme === "sepia" ? "border-[#8c6239]" : "border-transparent"}`} />
                <button onClick={() => setReaderTheme("light")} className={`w-6 h-6 rounded-md bg-white border ${readerTheme === "light" ? "border-black" : "border-transparent"}`} />
              </div>

              {/* Viewport Boundary Scaling Trigger */}
              <button
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="hidden lg:inline-flex items-center justify-center w-8 h-8 rounded-xl border border-transparent bg-black/5 hover:bg-black/10 transition-all text-xs"
                title={isFullscreen ? "Minimize Console Layout" : "Immersive Viewing Canvas Mode"}
              >
                {isFullscreen ? <FiMinimize2 /> : <FiMaximize2 />}
              </button>
            </div>
          </div>

          {/* FLUID MANUSCRIPT READING LAYOUT ENGINE CANVAS */}
          <div 
            ref={scrollContainerRef}
            onScroll={handleScrollTracker}
            className="flex-1 overflow-y-auto px-6 py-10 md:px-16 md:py-16 lg:px-24 overflow-x-hidden selection:bg-[#e19e9e]/40 scroll-smooth"
          >
            {/* Custom structural boundary constraint mapper */}
            <div className={`mx-auto relative transition-all duration-300 ${
              pageWidth === "optimal" ? "max-w-2xl" : "max-w-4xl"
            }`}>
              
              {/* Document Entry Flow Header */}
              <div className={`mb-10 pb-6 border-b ${currentTheme.border} space-y-3`}>
                <div className="inline-block px-2 py-0.5 bg-black/5 rounded font-mono text-[9px] font-bold uppercase tracking-wider opacity-60">
                  Secured Literary Asset Sequence
                </div>
                <h3 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight uppercase leading-none">
                  {book.title}
                </h3>
                <div className="flex justify-between items-center text-xs opacity-50 font-serif italic pt-1">
                  <span>Authorized Reader Presentation Copy</span>
                  <span className="font-mono text-[10px] not-italic">Est: ~{Math.ceil(wordsCount / 200)} mins read</span>
                </div>
              </div>

              {/* CORE RENDERING ENGINE: DYNAMIC FONTS, WIDTHS, SCALES, AND LINE HEIGHTS MAPS */}
              <div className={`${textScales[fontSize]} ${fontFamilies[fontFamily]} ${lineHeights[lineHeight]} text-justify whitespace-pre-line opacity-95 transition-all duration-200`}>
                {book.content}
              </div>

              {/* End of Stream Track Signifier */}
              <div className={`mt-24 pt-8 border-t ${currentTheme.border} text-center flex flex-col items-center gap-3`}>
                <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#dba5be] to-[#e19e9e]"></div>
                <p className="text-[10px] font-mono tracking-widest opacity-30 uppercase font-black">
                  Manuscript Section Complete · End of Flow
                </p>
              </div>

            </div>
          </div>

          {/* BOTTOM GRADIENT BLEND VIGNETTE OVERLAY */}
          <div className={`absolute bottom-0 left-0 w-full h-14 bg-gradient-to-t via-transparent pointer-events-none z-10 ${
            readerTheme === "dark" ? "from-[#0b060d]" : readerTheme === "sepia" ? "from-[#fcf8f2]" : "from-white"
          }`}></div>

        </div>

      </div>
    </div>
  );
}

export default EbookReader;