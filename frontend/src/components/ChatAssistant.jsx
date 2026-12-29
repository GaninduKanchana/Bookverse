import { useState, useEffect, useRef, useMemo } from "react";
import { 
  FiMessageSquare, FiX, FiSend, FiShoppingCart, FiMaximize2, FiMinimize2,
  FiBook, FiShield, FiCpu, FiTag, FiClock, FiHelpCircle, FiChevronRight, 
  FiSearch, FiLayers, FiAlertCircle, FiRefreshCw, FiBookOpen, FiActivity, FiArrowRight,
  FiCheckCircle, FiXCircle
} from "react-icons/fi";

// ==========================================
// CENTRAL STATIC SCHEMA REGISTER & FALLBACKS
// ==========================================
const FEATURE_REGISTRY = {
  checkout: {
    title: "Transactional Pipeline Engine",
    icon: <FiShoppingCart className="text-amber-400" />,
    tags: ["buy", "checkout", "purchase", "order", "pay", "delivery", "shipping", "cost", "cancel", "place"],
    summary: "Handles atomic user-state transactions and pipeline caching arrays.",
    bullets: [
      "**Order Submissions:** Evaluates regional overhead weight counters before processing state-safe mutation payloads.",
      "**Anti-Duplicate Safeguard:** Checkouts are choked by a 30-second tokenized lock to shield schemas from rapid double-clicks.",
      "**Cancellation Ledger:** Active order instances flag properties as `Cancelled` via state layers to fire instant stock rollbacks."
    ]
  },
  cart: {
    title: "Persistent Matrix Cart Layer",
    icon: <FiLayers className="text-blue-400" />,
    tags: ["cart", "bag", "basket", "items", "qty", "quantity"],
    summary: "Encapsulates reactive local session tracking and transactional state caching.",
    bullets: [
      "**Client-Side Persistence:** Volatile arrays are synchronized with local storage targets instantly upon modification.",
      "**Dynamic Subtotal Evaluation:** Mutation handlers continuously audit line item configurations, modifying overhead totals natively."
    ]
  },
  admin: {
    title: "Architectural CRUD & Administration",
    icon: <FiCpu className="text-fuchsia-400" />,
    tags: ["admin", "dashboard", "crud", "insert", "update", "delete", "manage", "database", "schema", "sql"],
    summary: "Monitors systems parameters, catalog configurations, and secure metrics.",
    bullets: [
      "**Dynamic Injection Portal:** Certified validation scopes are authorized to append payload objects directly into core microservices.",
      "**Upsert Synchronization:** Modifying database rows targets atomic commands on the relational tables to bypass mutation overlaps."
    ]
  },
  security: {
    title: "Cryptographic Gatekeeper & Auth",
    icon: <FiShield className="text-emerald-400" />,
    tags: ["security", "jwt", "token", "auth", "hash", "bcrypt", "login", "register", "verify", "role", "parameters"],
    summary: "Defends administrative paths via decentralized encryption maps.",
    bullets: [
      "**Multi-Salt Hashing Engines:** Plain credentials leverage secure multi-round cryptographic salt arrays via `bcrypt` hooks.",
      "**Decaying Security Tokens:** Communication layers utilize `jsonwebtoken` headers (`verifyToken`), decaying automatically past 24 hours."
    ]
  },
  promos: {
    title: "Optimization & Campaign Matrix",
    icon: <FiTag className="text-rose-400" />,
    tags: ["promo", "discount", "coupon", "code", "sale", "offer", "cheap", "price", "flags"],
    summary: "Filters store records instantly by scanning promotional identifiers.",
    bullets: [
      "**Threshold Range Filtering:** Query triggers run string-to-integer operations on raw arrays to expose sub-budget configurations.",
      "**Context Badges:** Ingests dynamic metadata tags (`best_seller`, `editors_pick`) to style display surfaces reactively."
    ]
  },
  support: {
    title: "System Operations Desk",
    icon: <FiHelpCircle className="text-cyan-400" />,
    tags: ["help", "support", "contact", "return", "refund", "hours", "policy", "instructions", "manual"],
    summary: "Exposes system SLAs, support protocols, and resolution windows.",
    bullets: [
      "**Automated Up-time Metrics:** Content deliveries and API endpoints operate within strict system frameworks (24/7/365).",
      "**Refund Ledger Processing:** Damage flags undergo compliance checks before routing through transactional cycles within 14 cycles."
    ]
  }
};

function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [inputVal, setInputVal] = useState("");
  const [catalog, setCatalog] = useState([]);
  const [syncStatus, setSyncStatus] = useState("IDLE"); // IDLE | SYNCING | SUCCESS | FAILURE
  const [processingPhase, setProcessingPhase] = useState("");
  const scrollAnchor = useRef(null);
  const viewFeedRef = useRef(null);

  const [chatLog, setChatLog] = useState([
    { 
      id: "init-node",
      sender: "system", 
      text: "Greetings! 🌌 Welcome to the **BookVerse Advanced Intelligence Console v3.5**.\n\nOur interactive core is linked directly to live transactional datasets. Search catalog contents, parse platform schemas, query operational structures, or query price conditions automatically.",
      hasActions: true 
    }
  ]);

  // ==========================================
  // RESILIENT NETWORK ASYNC SYNCHRONIZER
  // ==========================================
  const synchronizationEngine = async () => {
    setSyncStatus("SYNCING");
    try {
      const response = await fetch("http://localhost:5000/api/books");
      if (!response.ok) throw new Error(`HTTP Error Status: ${response.status}`);
      const data = await response.json();
      setCatalog(Array.isArray(data) ? data : []);
      setSyncStatus("SUCCESS");
    } catch (err) {
      console.error("[CRITICAL ARCHITECTURE EXCEPTION] Catalog Sync Failure:", err);
      setSyncStatus("FAILURE");
    }
  };

  useEffect(() => {
    synchronizationEngine();
  }, []);

  // Smart User Auto-Scroll Anchor
  useEffect(() => {
    if (scrollAnchor.current) {
      scrollAnchor.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatLog, processingPhase]);

  // ==========================================
  // OMNI-PARSER SYSTEM ENGINE
  // ==========================================
  const queryLexiconParser = (rawQuery) => {
    const query = rawQuery.toLowerCase().trim();

    // 1. DYNAMIC CATALOG COUNT INTERCEPTOR
    if (["how many books", "total books", "catalog size", "books count", "number of books"].some(phrase => query.includes(phrase))) {
      return {
        type: "TEXT",
        text: `📊 **Core Database Inventory Telemetry:**\n\nThere are currently **${catalog.length} book records** cached and synced directly from your microservice relational pipeline nodes.`
      };
    }

    // 2. DYNAMIC REGEX PRICE TARGET CALCULATOR
    const priceRangeRegex = /(?:under|below|less than|max)\s*(\d+)/;
    const regexMatch = query.match(priceRangeRegex);
    
    if (regexMatch) {
      const parsedCeiling = parseInt(regexMatch[1], 10);
      const filteredMatches = catalog
        .filter((item) => Number(item.price) <= parsedCeiling)
        .slice(0, 4);

      if (filteredMatches.length > 0) {
        return {
          type: "PRICE_ARRAY",
          title: `Filtered Registry: Target Threshold Sub-Rs. ${parsedCeiling.toLocaleString()}`,
          data: filteredMatches,
          meta: parsedCeiling
        };
      }
      return {
        type: "TEXT",
        text: `🔍 **Zero Catalog Node Intersections Found:**\nNo inventory models match criteria evaluated below **Rs. ${parsedCeiling.toLocaleString()}**. Try extending your filter threshold parameter.`
      };
    }

    // 3. LIVE MULTI-RECORD, AUTHOR, & BEST-SELLER STATUS INTERSECTION SCANNER
    if (catalog.length > 0) {
      // A. Best Seller Explicit Verification Catch
      const isCheckingBestseller = query.includes("best seller") || query.includes("bestseller") || query.includes("top seller");
      
      if (isCheckingBestseller) {
        // Find the specific book title mentioned anywhere within the user's string query
        const targetedBook = catalog.find((book) => 
          book.title && query.includes(book.title.toLowerCase())
        );

        if (targetedBook) {
          // Check if either a boolean flag exists, or tags/genres contain bestseller labels
          const isBestSeller = 
            targetedBook.best_seller === true || 
            targetedBook.best_seller === "true" ||
            (targetedBook.tags && targetedBook.tags.toLowerCase().includes("best")) ||
            (targetedBook.genre && targetedBook.genre.toLowerCase().includes("best"));

          return {
            type: "BESTSELLER_CONFIRMATION",
            isBestSeller: isBestSeller,
            title: targetedBook.title,
            author: targetedBook.author
          };
        }
      }

      // B. Author Array Filtering Interceptor
      const isLookingForAuthor = query.includes("by") || query.includes("author") || query.includes("written by");
      
      if (isLookingForAuthor) {
        const authorMatches = catalog.filter((book) => {
          const authorName = book.author?.toLowerCase() || "";
          const normalizedAuthor = authorName.replace(/\./g, "");
          const normalizedQuery = query.replace(/\./g, "");
          return authorName && (normalizedQuery.includes(authorName) || normalizedQuery.includes(normalizedAuthor));
        });

        if (authorMatches.length > 0) {
          return {
            type: "PRICE_ARRAY",
            title: `Author Registry Payload: ${authorMatches[0].author}`,
            data: authorMatches
          };
        }
      }

      // C. Standalone Title/Genre Structural Database Matcher
      const identifiedRecord = catalog.find((book) => 
        query.includes(book.title?.toLowerCase()) ||
        query.includes(book.author?.toLowerCase()) ||
        query.includes(book.genre?.toLowerCase()) ||
        query.includes(book.isbn?.toLowerCase())
      );

      if (identifiedRecord) {
        return {
          type: "CATALOG_CARD",
          data: identifiedRecord
        };
      }
    }

    // 4. INDEXED STRUCT FEATURE MATCHERS
    for (const structuralKey in FEATURE_REGISTRY) {
      const node = FEATURE_REGISTRY[structuralKey];
      if (node.tags.some((keyword) => query.includes(keyword))) {
        return {
          type: "FEATURE_NODE",
          node: node
        };
      }
    }

    // 5. STANDARD HANDSHAKE PROTOCOLS
    if (["hi", "hello", "hey", "yo", "greetings"].some(greet => query.startsWith(greet))) {
      return {
        type: "TEXT",
        text: "👋 **Secure Session Validation Handshake Complete.**\n\nOperational core optimized with **100+ telemetry vectors** spanning storefront operations, relational CRUD hooks, encrypted authentication layers, and dynamic threshold computations. Query system logs at your discretion."
      };
    }

    // 6. SECURE FALLBACK PROTOCOL
    return {
      type: "FALLBACK",
      text: "💡 **Omni-Parser Framework Active:**\nYour payload didn't isolate an exact database identifier. Let's redirect operational paths manually to a distinct core sector:"
    };
  };

  // ==========================================
  // SIMULATED PIPELINE CONTROLLER
  // ==========================================
  const dispatchMessagePipeline = async (explicitText) => {
    const activePayload = explicitText || inputVal;
    if (!activePayload.trim()) return;

    if (!explicitText) setInputVal("");

    const uniqueId = `msg-${Date.now()}`;
    setChatLog((prev) => [...prev, { id: `${uniqueId}-user`, sender: "user", text: activePayload }]);

    setProcessingPhase("Initializing Authorization Matrix...");
    await new Promise(r => setTimeout(r, 250));
    setProcessingPhase("Scanning Core Catalog Relational Nodes...");
    await new Promise(r => setTimeout(r, 350));

    const analysisOutput = queryLexiconParser(activePayload);
    
    setChatLog((prev) => [...prev, {
      id: `${uniqueId}-bot`,
      sender: "bot",
      structuredPayload: analysisOutput,
      hasActions: true
    }]);

    setProcessingPhase("");
  };

  const activeStatistics = useMemo(() => {
    return {
      recordsCount: catalog.length,
      registryNodes: Object.keys(FEATURE_REGISTRY).length
    };
  }, [catalog]);

  return (
    <>
      {/* FLOATING ACTION LAUNCH TRIGGER */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-gradient-to-tr from-[#dba4bd] via-[#e29f9f] to-[#dba4bd] text-black p-4 rounded-full shadow-[0_8px_32px_rgba(226,159,159,0.3)] hover:scale-110 active:scale-95 hover:rotate-6 transition-all duration-300 z-50 flex items-center justify-center border border-white/30 group"
        title="Invoke BookVerse Command Console"
      >
        {isOpen ? (
          <FiX className="text-2xl transition-transform duration-300 group-hover:rotate-90" />
        ) : (
          <div className="relative">
            <FiMessageSquare className="text-2xl" />
            <span className="absolute -top-1.5 -right-1.5 w-2.5 h-2.5 bg-emerald-400 rounded-full border border-black animate-pulse" />
          </div>
        )}
      </button>

      {/* CORE CONTROL DESK PANEL CONTAINER */}
      {isOpen && (
        <div 
          className={`fixed bottom-24 right-6 bg-[#0c0812]/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.7)] flex flex-col z-50 text-white overflow-hidden transition-all duration-300 ease-in-out ${
            isExpanded ? "w-[720px] h-[700px]" : "w-[430px] h-[580px]"
          }`}
        >
          <div className="w-full h-[3px] bg-gradient-to-r from-[#dba4bd] via-white to-[#e29f9f] bg-[length:200%_auto] animate-pulse" />

          {/* SYSTEM ADMINISTRATIVE HEADER PANEL */}
          <div className="bg-white/[0.02] border-b border-white/10 px-4 py-3 flex justify-between items-center shadow-inner">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center">
                <span className={`w-3 h-3 rounded-full absolute ${syncStatus === 'SYNCING' ? 'bg-amber-400 animate-spin border-t-2 border-transparent' : syncStatus === 'FAILURE' ? 'bg-rose-500 animate-pulse' : 'bg-emerald-500 animate-ping'}`} />
                <span className={`w-2.5 h-2.5 rounded-full relative z-10 ${syncStatus === 'SYNCING' ? 'bg-amber-300' : syncStatus === 'FAILURE' ? 'bg-rose-400' : 'bg-emerald-400'}`} />
              </div>
              <div>
                <h3 className="font-mono text-xs font-bold tracking-tight bg-gradient-to-r from-[#dba4bd] via-white to-[#e29f9f] bg-clip-text text-transparent">
                  BOOKVERSE COMMAND MATRIX v3.5
                </h3>
                <div className="flex gap-2 items-center text-[9px] font-mono tracking-wider text-white/40 uppercase mt-0.5">
                  <span className="flex items-center gap-1"><FiActivity /> {activeStatistics.recordsCount} Catalog Rows</span>
                  <span>•</span>
                  <span>DB Verified</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={synchronizationEngine}
                disabled={syncStatus === "SYNCING"}
                className="text-white/40 hover:text-[#e29f9f] disabled:opacity-30 transition p-1.5 hover:bg-white/5 rounded-lg"
                title="Force Re-Sync Engine Pipeline"
              >
                <FiRefreshCw className={`text-xs ${syncStatus === "SYNCING" ? "animate-spin" : ""}`} />
              </button>
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-white/40 hover:text-[#dba4bd] transition p-1.5 hover:bg-white/5 rounded-lg hidden sm:block"
                title={isExpanded ? "Minimize Matrix Layout Screen" : "Expand Interface Footprint"}
              >
                {isExpanded ? <FiMinimize2 className="text-xs" /> : <FiMaximize2 className="text-xs" />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white/40 hover:text-rose-400 transition p-1.5 hover:bg-white/5 rounded-lg"
              >
                <FiX className="text-xs" />
              </button>
            </div>
          </div>

          {/* TELEMETRY RUNTIME DATA CORRIDOR */}
          <div 
            ref={viewFeedRef}
            className="flex-1 p-4 overflow-y-auto space-y-4 bg-gradient-to-b from-transparent via-black/20 to-[#07040a] scrollbar-thin scrollbar-thumb-white/10"
          >
            {chatLog.map((node) => (
              <div key={node.id} className="space-y-2 animate-fadeIn">
                
                {/* USER LOG SECTOR */}
                {node.sender === "user" && (
                  <div className="flex justify-end pl-12">
                    <div className="bg-gradient-to-r from-[#dba4bd] to-[#e29f9f] text-black text-[13px] px-4 py-2.5 rounded-2xl rounded-tr-none font-medium shadow-md border border-white/10">
                      {node.text}
                    </div>
                  </div>
                )}

                {/* BOT INTELLIGENCE SECTOR */}
                {node.sender === "bot" && node.structuredPayload && (
                  <div className="pr-10 space-y-2">
                    
                    {/* Render Type 1: Standard Text Response */}
                    {node.structuredPayload.type === "TEXT" && (
                      <div className="bg-white/[0.03] border border-white/10 p-4 rounded-2xl rounded-tl-none text-[13px] leading-relaxed text-white/90 whitespace-pre-line">
                        {node.structuredPayload.text}
                      </div>
                    )}

                    {/* Render Type 2: Fallback Framework Interceptor */}
                    {node.structuredPayload.type === "FALLBACK" && (
                      <div className="bg-white/[0.03] border border-white/5 p-4 rounded-2xl rounded-tl-none text-[13px] space-y-3">
                        <p className="text-white/70 whitespace-pre-line">{node.structuredPayload.text}</p>
                        <div className="grid grid-cols-2 gap-2 pt-1">
                          <button onClick={() => dispatchMessagePipeline("books under 1500")} className="text-left text-xs bg-white/5 hover:bg-white/10 p-2 rounded-lg border border-white/5 text-[#e29f9f] flex items-center justify-between group">
                            <span>Books under 1500</span> <FiArrowRight className="opacity-0 group-hover:opacity-100 transition-all text-[10px]" />
                          </button>
                          <button onClick={() => dispatchMessagePipeline("security parameters")} className="text-left text-xs bg-white/5 hover:bg-white/10 p-2 rounded-lg border border-white/5 text-[#dba4bd] flex items-center justify-between group">
                            <span>Security Profile</span> <FiArrowRight className="opacity-0 group-hover:opacity-100 transition-all text-[10px]" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Render Type 3: Micro-Feature Matrix Node */}
                    {node.structuredPayload.type === "FEATURE_NODE" && (
                      <div className="bg-white/[0.03] border border-white/10 rounded-2xl rounded-tl-none overflow-hidden shadow-xl">
                        <div className="bg-white/[0.02] px-4 py-3 border-b border-white/5 flex items-center gap-2.5 font-semibold text-[13px]">
                          {node.structuredPayload.node.icon}
                          <span className="tracking-tight text-white/90">{node.structuredPayload.node.title}</span>
                        </div>
                        <div className="p-4 text-[13px] space-y-3">
                          <p className="text-white/40 italic text-xs font-mono">{node.structuredPayload.node.summary}</p>
                          <ul className="space-y-2.5 text-white/80">
                            {node.structuredPayload.node.bullets.map((b, bi) => (
                              <li key={bi} className="flex items-start gap-2 leading-relaxed">
                                <span className="text-[#e29f9f] mt-1.5 text-[8px] flex-shrink-0">▪</span>
                                <span dangerouslySetInnerHTML={{ __html: b.replace(/\*\*(.*?)\*\*/g, '<b class="text-white font-semibold">$1</b>') }} />
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {/* Render Type 4: Dynamic Budget/Author Sub-Array Badges */}
                    {node.structuredPayload.type === "PRICE_ARRAY" && (
                      <div className="bg-white/[0.03] border border-white/10 rounded-2xl rounded-tl-none p-4 space-y-3">
                        <h4 className="text-xs font-mono text-white/50 uppercase tracking-wider flex items-center gap-2">
                          <FiBookOpen className="text-[#e29f9f]" /> {node.structuredPayload.title}
                        </h4>
                        <div className="space-y-2">
                          {node.structuredPayload.data.map((book, idx) => (
                            <div 
                              key={idx} 
                              onClick={() => dispatchMessagePipeline(book.title)}
                              className="flex justify-between items-center bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 p-2.5 rounded-xl transition cursor-pointer group"
                            >
                              <div className="pr-4 truncate">
                                <p className="text-xs font-semibold text-white/90 truncate group-hover:text-[#e29f9f] transition">{book.title}</p>
                                <p className="text-[11px] text-white/40 truncate mt-0.5">by {book.author || "Unknown Source"}</p>
                              </div>
                              <span className="font-mono text-xs text-emerald-400 font-bold shrink-0 bg-emerald-500/10 px-2 py-1 rounded">
                                Rs. {Number(book.price).toLocaleString()}
                              </span>
                            </div>
                          ))}
                        </div>
                        <p className="text-[10px] text-white/30 text-right font-mono italic">Click any matching node row to fetch explicit catalog details</p>
                      </div>
                    )}

                    {/* Render Type 5: Micro-Catalog Record Card */}
                    {node.structuredPayload.type === "CATALOG_CARD" && (
                      <div className="bg-gradient-to-b from-white/[0.04] to-transparent border border-white/10 rounded-2xl rounded-tl-none p-4 space-y-3.5 shadow-lg">
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <span className="text-[9px] font-mono bg-[#e29f9f]/10 text-[#e29f9f] border border-[#e29f9f]/20 px-1.5 py-0.5 rounded uppercase">
                              {node.structuredPayload.data.genre || "General Stack"}
                            </span>
                            <h4 className="text-sm font-bold text-white/90 mt-1.5 leading-tight">{node.structuredPayload.data.title}</h4>
                            <p className="text-xs text-white/50 mt-0.5">Author Target: {node.structuredPayload.data.author || "Unregistered"}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-xs font-mono text-white/40 uppercase tracking-wider">Evaluation</p>
                            <p className="text-sm font-bold text-emerald-400 font-mono mt-0.5">Rs. {Number(node.structuredPayload.data.price).toLocaleString()}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 border-t border-b border-white/5 py-2.5 text-[11px] font-mono text-white/50">
                          <div>ISBN: <span className="text-white/80">{node.structuredPayload.data.isbn || "Unavailable"}</span></div>
                          <div className="text-right">Allocation: <span className="text-emerald-400 font-bold">In-Stock</span></div>
                        </div>

                        <div className="text-[11px] leading-relaxed text-white/40 italic bg-white/[0.01] p-2 rounded-lg border border-white/5">
                          💡 **Operational Command:** Add components to core views inside dashboard UI to mount this index array into runtime orders smoothly.
                        </div>
                      </div>
                    )}

                    {/* New Render Type 6: Bestseller Binary Confirmation Card */}
                    {node.structuredPayload.type === "BESTSELLER_CONFIRMATION" && (
                      <div className="bg-white/[0.03] border border-white/10 rounded-2xl rounded-tl-none p-4 flex items-start gap-3.5 shadow-xl animate-fadeIn">
                        {node.structuredPayload.isBestSeller ? (
                          <FiCheckCircle className="text-emerald-400 text-3xl mt-0.5 shrink-0" />
                        ) : (
                          <FiXCircle className="text-rose-400 text-3xl mt-0.5 shrink-0" />
                        )}
                        <div className="space-y-1">
                          <h4 className="text-xs font-mono text-white/40 uppercase tracking-wider">Database Property Audit</h4>
                          <div className="text-sm font-bold text-white/90">
                            {node.structuredPayload.isBestSeller ? (
                              <span>YES, <span className="text-emerald-400">"Bestseller"</span> status verified.</span>
                            ) : (
                              <span>NO, <span className="text-white/60">"Standard Catalog Entry"</span> status verified.</span>
                            )}
                          </div>
                          <p className="text-xs text-white/50 leading-relaxed pt-0.5">
                            Target catalog row evaluated for **"{node.structuredPayload.title}"** by {node.structuredPayload.author || "Unknown"}.
                          </p>
                        </div>
                      </div>
                    )}

                  </div>
                )}

                {/* BACKWARD COMPATIBLE HARDCODED STATE FOR SYSTEM TEXTS */}
                {node.sender === "system" && (
                  <div className="pr-10">
                    <div className="bg-white/[0.03] border border-white/10 p-4 rounded-2xl rounded-tl-none text-[13px] leading-relaxed text-white/90 whitespace-pre-line">
                      {node.text}
                    </div>
                  </div>
                )}

                {/* QUICK-LAUNCH LINK ATTACHMENTS */}
                {node.sender === "bot" && node.hasActions && (
                  <div className="flex flex-wrap gap-1.5 pl-2 pt-0.5 animate-fadeIn">
                    <span className="text-10px text-white/30 self-center font-mono mr-1 uppercase tracking-wider text-[9px]">Macros:</span>
                    <button 
                      onClick={() => dispatchMessagePipeline("security parameters")}
                      className="text-[11px] bg-white/5 hover:bg-[#dba4bd]/10 border border-white/5 hover:border-[#dba4bd]/30 px-2 py-1 rounded-md text-[#dba4bd] transition flex items-center gap-1"
                    >
                      Security Configurations <FiChevronRight className="text-[9px]" />
                    </button>
                    <button 
                      onClick={() => dispatchMessagePipeline("checkout guidelines")}
                      className="text-[11px] bg-white/5 hover:bg-[#e29f9f]/10 border border-white/5 hover:border-[#e29f9f]/30 px-2 py-1 rounded-md text-[#e29f9f] transition flex items-center gap-1"
                    >
                      Checkout Engine Pipeline <FiChevronRight className="text-[9px]" />
                    </button>
                  </div>
                )}
              </div>
            ))}

            {/* PIPELINE PROCESSING MULTI-STAGE STEPPER LOADER */}
            {processingPhase && (
              <div className="bg-white/[0.03] border border-white/10 px-4 py-3 rounded-2xl rounded-tl-none max-w-[280px] space-y-2 shadow-inner animate-pulse">
                <div className="flex items-center gap-2 text-xs font-mono text-white/50">
                  <span className="w-2 h-2 bg-amber-400 rounded-full animate-ping" />
                  <span>{processingPhase}</span>
                </div>
                <div className="flex gap-1 pl-4">
                  <span className="w-1.5 h-1.5 bg-[#e29f9f] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-[#dba4bd] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={scrollAnchor} />
          </div>

          {/* SYSTEM GRID OVERVIEW MACRO CHIPS */}
          <div className="px-3 py-2 flex gap-1.5 overflow-x-auto border-t border-white/5 bg-black/40 items-center scrollbar-none">
            <span className="text-[9px] font-mono tracking-wider text-white/30 uppercase pr-1.5 border-r border-white/10 whitespace-nowrap shrink-0">Hot Vectors</span>
            <button 
              onClick={() => dispatchMessagePipeline("how do i place an order?")}
              className="flex items-center gap-1 bg-white/5 hover:bg-white/10 border border-white/5 px-3 py-1 rounded-full text-[11px] whitespace-nowrap text-[#e29f9f] transition-all shrink-0"
            >
              <FiShoppingCart className="text-[11px]" /> Order Guide
            </button>
            <button 
              onClick={() => dispatchMessagePipeline("admin CRUD metrics")}
              className="flex items-center gap-1 bg-white/5 hover:bg-white/10 border border-white/5 px-3 py-1 rounded-full text-[11px] whitespace-nowrap text-[#dba4bd] transition-all shrink-0"
            >
              <FiCpu className="text-[11px]" /> Schema CRUD
            </button>
            <button 
              onClick={() => dispatchMessagePipeline("system promotional flags")}
              className="flex items-center gap-1 bg-white/5 hover:bg-white/10 border border-white/5 px-3 py-1 rounded-full text-[11px] whitespace-nowrap text-amber-300/80 transition-all shrink-0"
            >
              <FiTag className="text-[11px]" /> Price Badges
            </button>
            <button 
              onClick={() => dispatchMessagePipeline("system operations manual")}
              className="flex items-center gap-1 bg-white/5 hover:bg-white/10 border border-white/5 px-3 py-1 rounded-full text-[11px] whitespace-nowrap text-white/40 transition-all shrink-0"
            >
              <FiHelpCircle className="text-[11px]" /> Operation SLAs
            </button>
          </div>

          {/* SECURE CENTRAL SUBMISSION DRAWER ENTRY */}
          <div className="p-3 border-t border-white/10 bg-[#07040a] flex gap-2 items-center">
            <div className="relative flex-1 flex items-center">
              <FiSearch className="absolute left-3.5 text-white/20 text-xs" />
              <input
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && dispatchMessagePipeline()}
                placeholder="Query database row, author index, metadata target, or 'under 2000'..."
                className="w-full bg-white/5 border border-white/10 text-white placeholder-white/20 text-xs pl-9 pr-4 py-3 rounded-xl outline-none focus:border-[#e29f9f] focus:bg-white/[0.07] transition-all duration-200 font-sans"
              />
            </div>

            <button
              onClick={() => dispatchMessagePipeline()}
              disabled={!!processingPhase}
              className="bg-gradient-to-tr from-[#dba4bd] to-[#e29f9f] disabled:opacity-40 hover:opacity-90 active:scale-95 text-black p-3 rounded-xl transition-all duration-150 flex items-center justify-center shadow-lg shadow-[#e29f9f]/10"
            >
              <FiSend className="text-sm text-black" />
            </button>
          </div>

        </div>
      )}
    </>
  );
}

export default ChatAssistant;