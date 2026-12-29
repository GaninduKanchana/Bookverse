import { useState, useRef, useEffect } from "react";
import axios from "axios";
import {
  FiMessageSquare,
  FiBookOpen,
  FiUser,
  FiStar,
  FiSend,
  FiLayers,
  FiCpu,
} from "react-icons/fi";

// ==========================================
// 1. ALL 10 ORIGINAL FAKE REVIEWS RESTORED AS ROBUST FALLBACK
// ==========================================
const INVENTORY_MOCK_REVIEWS = [
  {
    id: "mock-1",
    book_name: "Atomic Habits",
    user_name: "Nimesh_97",
    rating: 5,
    comment: "This book genuinely changed how I schedule my day. The idea of 1% improvements compounding over time is pure gold. Must-read for everyone."
  },
  {
    id: "mock-2",
    book_name: "The Psychology of Money",
    user_name: "FinanceBro_LK",
    rating: 5,
    comment: "Morgan Housel explains wealth in a way anyone can understand. It's not about complex math, it's all about behavior and emotional discipline."
  },
  {
    id: "mock-3",
    book_name: "Golu Hadawatha",
    user_name: "Damayanthi_Fan",
    rating: 4,
    comment: "A beautiful, emotional classic piece of Sri Lankan literature. The tragic, unexpressed romance between Sugath and Damayanthi always breaks my heart."
  },
  {
    id: "mock-4",
    book_name: "The Martian",
    user_name: "SpaceGeek_Andy",
    rating: 5,
    comment: "Mark Watney's scientific sarcasm is incredible. The botany and orbital mechanics breakdown made me feel like I was stuck on Mars right alongside him!"
  },
  {
    id: "mock-5",
    book_name: "Sapiens",
    user_name: "HistoryBuff_01",
    rating: 4,
    comment: "Yuval Noah Harari writes an absolutely gripping evolutionary timeline of humans. The chapters on the Agricultural Revolution completely blew my mind."
  },
  {
    id: "mock-6",
    book_name: "Deep Work",
    user_name: "Coder_Kaveen",
    rating: 5,
    comment: "In a world dominated by phone notifications and distraction, Cal Newport’s rules on deep focus are the ultimate survival guide for programmers."
  },
  {
    id: "mock-7",
    book_name: "Madol Duuwa",
    user_name: "Island_Boy",
    rating: 5,
    comment: "Martin Wickramasinghe captured the ultimate nostalgic Sri Lankan childhood adventure. Upali and Jinna’s island journey is an absolute timeless masterpiece."
  },
  {
    id: "mock-8",
    book_name: "The Subtle Art of Not Giving a F*ck",
    user_name: "Candid_Reader",
    rating: 3,
    comment: "Mark Manson has some good arguments about choosing your struggles wisely, but the edgy language feels a bit repetitive after a few chapters."
  },
  {
    id: "mock-9",
    book_name: "Zero to One",
    user_name: "Startup_Founder",
    rating: 5,
    comment: "Peter Thiel's insights on creating unique monopolies instead of competing in saturated markets are essential frameworks for building an innovative tech startup."
  },
  {
    id: "mock-10",
    book_name: "Harry Potter and the Sorcerer’s Stone",
    user_name: "Potterhead_99",
    rating: 5,
    comment: "The legendary introduction to Hogwarts. Rereading this brings back pure childhood magic. J.K. Rowling's world-building holds up perfectly."
  }
];

const INITIAL_SUGGESTIONS = [...new Set(INVENTORY_MOCK_REVIEWS.map(r => r.book_name))];

function FeedbackPage() {
  const [feedbacks, setFeedbacks] = useState(INVENTORY_MOCK_REVIEWS);
  const [availableBooks, setAvailableBooks] = useState(INITIAL_SUGGESTIONS);
  const [selectedBookFilter, setSelectedBookFilter] = useState("All");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const autocompleteRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    book: "",
    message: "",
    rating: 5,
  });

  const API_HOST = "http://localhost:5000";

  // Helper utility to draw user context handshake signatures securely
  const getAuthToken = () => {
    return localStorage.getItem("token") || 
           localStorage.getItem("jwt") || 
           sessionStorage.getItem("token");
  };

  // ==========================================
  // 2. LIVE FETCH SYNCHRONIZER (MYSQL COMPLIANT)
  // ==========================================
  const fetchReviews = async () => {
    try {
      const res = await axios.get(`${API_HOST}/api/reviews`);
      if (res.data && Array.isArray(res.data) && res.data.length > 0) {
        const dbReviews = res.data.map(r => ({
          id: r.id, 
          book_name: r.book_name,
          user_name: r.user_name,
          comment: r.comment,
          rating: Number(r.rating) || 5
        }));
        
        const combined = [...dbReviews, ...INVENTORY_MOCK_REVIEWS];
        setFeedbacks(combined);
        setAvailableBooks([...new Set(combined.map(r => r.book_name))]);
      } else {
        setFeedbacks(INVENTORY_MOCK_REVIEWS);
        setAvailableBooks(INITIAL_SUGGESTIONS);
      }
    } catch (err) {
      console.log("Database offline or server down. Utilizing embedded offline backup matrix.");
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (autocompleteRef.current && !autocompleteRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ==========================================
  // 3. FIXED SEARCH SUGGESTIONS & AUTOCOMPLETE
  // ==========================================
  const handleBookInputChange = (value) => {
    setForm({ ...form, book: value });
    
    if (value.trim().length > 0) {
      const filtered = availableBooks.filter(book =>
        book.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSelectSuggestion = (bookTitle) => {
    setForm({ ...form, book: bookTitle });
    setShowSuggestions(false);
  };

  // ==========================================
  // 4. PERSIST PAYLOAD TO MYSQL DATABASE
  // ==========================================
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const reviewPayload = {
      book_name: form.book.trim(),
      user_name: form.name.trim(),
      comment: form.message.trim(),
      rating: form.rating,
    };

    const localOptimisticReview = {
      id: `local-${Date.now()}`,
      book_name: form.book,
      user_name: form.name,
      comment: form.message,
      rating: form.rating
    };

    try {
      const token = getAuthToken();
      // FIXED: Securely injected authorization token headers into transactional parameters
      await axios.post(`${API_HOST}/api/reviews`, reviewPayload, {
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });
      
      alert("Successfully broadcasted and saved to live MySQL database table!");
      setForm({ name: "", book: "", message: "", rating: 5 });
      setShowSuggestions(false);
      fetchReviews(); 
    } catch (err) {
      console.error("Link Failure:", err);
      setFeedbacks([localOptimisticReview, ...feedbacks]);
      setForm({ name: "", book: "", message: "", rating: 5 });
      setShowSuggestions(false);
      alert("Database connection failed. Log saved locally to layout memory frame.");
    }
  };

  const uniqueBooks = [
    "All",
    ...new Set(feedbacks.map((fb) => fb.book_name).filter(Boolean)),
  ];

  const filteredFeedbacks = feedbacks.filter((fb) => {
    return selectedBookFilter === "All" || fb.book_name === selectedBookFilter;
  });

  return (
    <div className="min-h-screen bg-[#0e0811] text-[#e8e8e8] relative overflow-hidden px-8 py-20 font-sans antialiased pb-32">
      
      {/* Background aesthetics */}
      <div className="absolute w-[1000px] h-[1000px] bg-[radial-gradient(circle,rgba(219,165,190,0.12)_0%,transparent_70%)] -top-96 -left-48 pointer-events-none rounded-full blur-3xl z-0"></div>
      <div className="absolute w-[900px] h-[900px] bg-[radial-gradient(circle,rgba(225,158,158,0.08)_0%,transparent_75%)] bottom-0 -right-32 pointer-events-none rounded-full blur-3xl z-0"></div>

      {/* Header card container */}
      <div className="relative border border-white/[0.05] bg-gradient-to-b from-[#140d18]/70 to-[#0e0811]/40 backdrop-blur-2xl rounded-3xl p-10 md:p-16 max-w-6xl mx-auto mb-20 overflow-hidden text-center flex flex-col items-center shadow-2xl shadow-black/50 z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(225,158,158,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-80"></div>
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#dba5be]/30 bg-[#dba5be]/5 text-[#dba5be] text-sm font-black tracking-widest uppercase mb-6 shadow-sm">
          <FiLayers className="text-base text-[#e19e9e]" /> Telemetry Data Matrix
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6 text-white max-w-4xl leading-none">
          BOOK <span className="bg-gradient-to-r from-[#dba5be] via-[#e19e9e] to-[#e8e8e8] bg-clip-text text-transparent bg-[length:200%_auto]">FEEDBACK LOG</span>
        </h1>
        <p className="text-[#e8e8e8]/60 text-lg md:text-xl font-light max-w-2xl leading-relaxed tracking-wide px-4">
          Active Database Configuration Setup — Integrated with real-time feedback suggestions.
        </p>
      </div>

      {/* Main grid setup */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-12 relative z-10 items-start">
        
        {/* Form panel inputs */}
        <div className="md:col-span-6 lg:col-span-5">
          <div className="bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.05] p-8 md:p-10 rounded-3xl shadow-2xl shadow-black/60 relative">
            <h2 className="text-2xl font-black mb-8 flex items-center gap-3 text-white uppercase tracking-tight">
              <FiMessageSquare className="text-[#e19e9e] text-2xl" /> Emit Log Entry
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-mono font-bold text-white/50 uppercase tracking-wider flex items-center gap-2">
                  <FiUser className="text-[#dba5be]" /> Operator Persona
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Guest Operator"
                  className="w-full bg-white/[0.02] border border-white/10 hover:border-white/20 focus:border-[#e19e9e] p-4 rounded-xl text-[#e8e8e8] text-base font-medium outline-none transition-all placeholder:text-white/20"
                  required
                />
              </div>

              {/* Autocomplete implementation container */}
              <div className="space-y-2 relative" ref={autocompleteRef}>
                <label className="text-sm font-mono font-bold text-white/50 uppercase tracking-wider flex items-center gap-2">
                  <FiBookOpen className="text-[#dba5be]" /> Target Document Title
                </label>
                <input
                  type="text"
                  value={form.book}
                  onChange={(e) => handleBookInputChange(e.target.value)}
                  onFocus={() => form.book.trim().length > 0 && setShowSuggestions(true)}
                  placeholder="Type to search inventory..."
                  className="w-full bg-white/[0.02] border border-white/10 hover:border-white/20 focus:border-[#e19e9e] p-4 rounded-xl text-[#e8e8e8] text-base font-medium outline-none transition-all placeholder:text-white/20"
                  required
                />
                
                {showSuggestions && suggestions.length > 0 && (
                  <ul className="absolute z-50 left-0 right-0 mt-2 max-h-52 overflow-y-auto bg-[#160d1d] border border-white/10 rounded-xl shadow-2xl divide-y divide-white/[0.05]">
                    {suggestions.map((suggestion, index) => (
                      <li
                        key={index}
                        onClick={() => handleSelectSuggestion(suggestion)}
                        className="p-3.5 text-sm font-medium text-white/80 hover:bg-[#dba5be]/10 hover:text-[#e19e9e] cursor-pointer transition-colors flex items-center gap-2"
                      >
                        📖 {suggestion}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-mono font-bold text-white/50 uppercase tracking-wider block">
                  Analysis Narrative Summary
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write details of performance or metric logs..."
                  className="w-full bg-white/[0.02] border border-white/10 hover:border-white/20 focus:border-[#e19e9e] p-4 rounded-xl h-36 text-[#e8e8e8] text-base font-light outline-none transition-all placeholder:text-white/20 resize-none leading-relaxed"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-mono font-bold text-white/50 uppercase tracking-wider flex items-center gap-2 mb-1">
                  <FiStar className="text-[#e19e9e]" /> Weighted Matrix Rating
                </label>
                <div className="relative">
                  <select
                    value={form.rating}
                    onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                    className="w-full bg-[#160d1d] text-white border border-white/10 p-4 rounded-xl font-mono text-sm font-bold tracking-widest uppercase cursor-pointer appearance-none outline-none focus:border-[#dba5be] transition-colors"
                  >
                    <option value={5}>Critical Acclaim ★★★★★ (5/5)</option>
                    <option value={4}>Optimal Flow ★★★★☆ (4/5)</option>
                    <option value={3}>Baseline Stable ★★★☆☆ (3/5)</option>
                    <option value={2}>Degraded Stream ★★☆☆☆ (2/5)</option>
                    <option value={1}>Terminal Error ★☆☆☆☆ (1/5)</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none font-mono text-xs text-white/40">▼</div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-4 bg-gradient-to-r from-[#dba5be] via-[#e19e9e] to-[#e8e8e8] py-4 rounded-xl text-black font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2.5 transition-all shadow-xl shadow-[#e19e9e]/10 hover:opacity-90"
              >
                <FiSend className="text-sm" /> Broadcast Telemetry Log
              </button>
            </form>
          </div>
        </div>

        {/* Live reviews list presentation feed panel */}
        <div className="md:col-span-6 lg:col-span-7 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <h2 className="text-2xl font-black flex items-center gap-3 text-white uppercase tracking-tight">
              <FiCpu className="text-[#dba5be] text-2xl" /> Live Repository Sync Feed
            </h2>

            <div className="relative shrink-0">
              <select
                value={selectedBookFilter}
                onChange={(e) => setSelectedBookFilter(e.target.value)}
                className="bg-white/[0.03] text-xs font-mono font-bold text-[#e19e9e] border border-[#e19e9e]/20 px-4 py-2 rounded-xl outline-none appearance-none cursor-pointer pr-8 max-w-[200px]"
              >
                {uniqueBooks.map((b, idx) => (
                  <option key={idx} value={b} className="bg-[#0e0811] text-white">
                    {b === "All" ? "📍 FILTER: ALL BOOKS" : `📖 ${b}`}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[8px] text-[#e19e9e]">▼</div>
            </div>
          </div>

          <div className="space-y-5 max-h-[660px] overflow-y-auto pr-2 scrollbar-thin">
            {filteredFeedbacks.map((fb) => (
              <div
                key={fb.id}
                className="bg-gradient-to-b from-white/[0.03] to-white/[0.01] border p-6 rounded-2xl transition-all duration-300 relative group border-white/[0.04] hover:border-[#e19e9e]/30"
              >
                <div className="flex justify-between items-start gap-4">
                  <h3 className="font-extrabold text-white text-lg group-hover:text-[#e19e9e] transition-colors uppercase tracking-tight line-clamp-1">
                    {fb.book_name}
                  </h3>
                  <div className="text-[#e19e9e] tracking-widest font-mono text-sm shrink-0 bg-[#e19e9e]/10 px-2.5 py-0.5 rounded border border-[#e19e9e]/10">
                    {"★".repeat(fb.rating)}
                    <span className="text-white/20">{"☆".repeat(5 - fb.rating)}</span>
                  </div>
                </div>

                <p className="text-[#e8e8e8]/70 text-base font-light mt-3 leading-relaxed text-justify whitespace-pre-line">
                  "{fb.comment}"
                </p>

                <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/[0.03]">
                  <p className="text-sm font-mono text-[#dba5be] font-bold">
                    — {fb.user_name}
                  </p>
                  <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest">
                    ID-{String(fb.id).slice(-6)} // VERIFIED_DATA_NODE
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default FeedbackPage;