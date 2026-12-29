import { useState, useEffect } from "react";
import axios from "axios";
import { 
  FiPlus, FiEdit2, FiTrash2, FiSave, FiX, FiLayers, 
  FiHash, FiSearch, FiDollarSign, FiTrendingUp, FiActivity,
  FiFileText, FiFeather, FiCheckSquare, FiSquare, 
  FiAward, FiCheckCircle, FiAlertTriangle, FiGlobe, FiStar, FiZap,
  FiPercent, FiMenu
} from "react-icons/fi";

const AVAILABLE_GENRES = [
  "Self Help", "Finance", "Productivity", "Lifestyle", "Fiction", 
  "History", "Business", "Startup", "Motivation", "Biography", 
  "Fantasy", "Sci-Fi", "Romance", "Children", "Sinhala Literature", "Drama"
];

const normalizeToken = (text) => {
  if (!text || typeof text !== "string") return "";
  return text.toLowerCase().replace(/[\s\-_']/g, "").replace(/s$/, "");
};

function Admin() {
  const [books, setBooks] = useState([]);
  const [filteredBooks, setFilteredBooks] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentBookId, setCurrentBookId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategoryFilter, setActiveCategoryFilter] = useState("All");
  const [metrics, setMetrics] = useState({ totalCount: 0, totalValue: 0, avgPrice: 0, uniqueGenres: 0 });

  const [formData, setFormData] = useState({
    title: "",
    author: "",
    genre: "Self Help", 
    price: "",
    discount: "0", 
    image: "",
    isbn: "",
    tags: "",
    description: "",
    status: "Pending"
  });

  const calculateMetrics = (dataset) => {
    const count = dataset.length;
    const value = dataset.reduce((acc, curr) => {
      const price = Number(curr.price) || 0;
      const disc = Number(curr.discount) || 0;
      const finalPrice = price - (price * (disc / 100));
      return acc + finalPrice;
    }, 0);
    const avg = count > 0 ? Math.round(value / count) : 0;
    const genres = [...new Set(dataset.map(b => b.genre).filter(Boolean))].length;
    setMetrics({ totalCount: count, totalValue: value, avgPrice: avg, uniqueGenres: genres });
  };

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/books");
      if (res.data && Array.isArray(res.data)) {
        setBooks(res.data);
        calculateMetrics(res.data);
        localStorage.setItem("books", JSON.stringify(res.data));
      } else {
        setBooks([]);
        calculateMetrics([]);
      }
    } catch (err) {
      console.error("Database layer isolated. Falling back on cache stream:", err);
      const localBackup = JSON.parse(localStorage.getItem("books")) || [];
      setBooks(localBackup);
      calculateMetrics(localBackup);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  useEffect(() => {
    let output = books;
    if (searchTerm.trim() !== "") {
      const query = searchTerm.toLowerCase();
      output = output.filter(b => 
        b.title?.toLowerCase().includes(query) ||
        b.author?.toLowerCase().includes(query) ||
        b.isbn?.toLowerCase().includes(query) ||
        String(b.id).includes(query)
      );
    }
    if (activeCategoryFilter !== "All") {
      output = output.filter(b => b.genre === activeCategoryFilter);
    }
    setFilteredBooks(output);
  }, [searchTerm, books, activeCategoryFilter]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name === "discount") {
      const numVal = Number(value);
      if (numVal < 0 || numVal > 100) return;
    }
    
    setFormData({ ...formData, [name]: value });
  };

  const togglePromoTag = (tagSlug) => {
    const currentTags = formData.tags
      ? formData.tags.split(",").map(t => t.trim()).filter(Boolean)
      : [];

    const targetIndex = currentTags.findIndex(t => normalizeToken(t) === normalizeToken(tagSlug));
    
    if (targetIndex > -1) {
      currentTags.splice(targetIndex, 1);
    } else {
      currentTags.push(tagSlug);
    }

    setFormData(prev => ({
      ...prev,
      tags: currentTags.join(", ")
    }));
  };

  const isTagChecked = (tagSlug) => {
    if (!formData.tags) return false;
    return formData.tags.split(",").map(t => normalizeToken(t)).includes(normalizeToken(tagSlug));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title || !formData.price) {
      alert("Error: Core title and price parameters are missing.");
      return;
    }

    const processedTags = formData.tags 
      ? formData.tags.split(",").map(tag => tag.trim()).filter(Boolean)
      : [];

    const payload = {
      title: formData.title,
      author: formData.author,
      genre: formData.genre,
      price: Number(formData.price),
      discount: Number(formData.discount) || 0, 
      image: formData.image,
      isbn: formData.isbn,
      tags: JSON.stringify(processedTags),
      description: formData.description,
      status: formData.status
    };

    try {
      if (isEditing) {
        await axios.put(`http://localhost:5000/api/books/${currentBookId}`, payload);
        alert("Database ledger record updated successfully.");
      } else {
        await axios.post("http://localhost:5000/api/books", payload);
        alert("New asset row appended to database registry.");
      }
      localStorage.removeItem("books");
      await fetchBooks(); 
      resetForm();
    } catch (err) {
      console.error("Write execution abort failure:", err);
      alert("Operational system sync write error. Check console logs.");
    }
  };

  const updateBookStatus = async (book, newStatus) => {
    let processedTags = [];
    if (book.tags) {
      try {
        processedTags = typeof book.tags === "string" ? JSON.parse(book.tags) : book.tags;
        if (!Array.isArray(processedTags)) processedTags = [processedTags];
      } catch (e) {
        processedTags = String(book.tags).split(",").map(t => t.trim()).filter(Boolean);
      }
    }

    const payload = {
      title: book.title,
      author: book.author,
      genre: book.genre,
      price: Number(book.price),
      discount: Number(book.discount) || 0,
      image: book.image,
      isbn: book.isbn,
      tags: JSON.stringify(processedTags),
      description: book.description,
      status: newStatus
    };

    try {
      await axios.put(`http://localhost:5000/api/books/${book.id}`, payload);
      localStorage.removeItem("books");
      await fetchBooks();
      alert(`System delivery status updated to: ${newStatus}`);
    } catch (err) {
      console.error("Status update execution exception:", err);
      alert("Fulfillment pipeline modification rejected by server engine.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Drop this asset record permanently from MySQL records?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/books/${id}`);
      localStorage.removeItem("books");
      await fetchBooks();
      alert("Entry successfully dropped from storage tables.");
    } catch (err) {
      console.error("Purge exception:", err);
      alert("Delete transaction rejected by database engine.");
    }
  };

  const handleEditClick = (book) => {
    setIsEditing(true);
    setCurrentBookId(Number(book.id));

    let formattedTags = "";
    if (book.tags) {
      try {
        const parsed = typeof book.tags === "string" ? JSON.parse(book.tags) : book.tags;
        formattedTags = Array.isArray(parsed) ? parsed.join(", ") : "";
      } catch (e) {
        formattedTags = String(book.tags);
      }
    }

    setFormData({
      title: book.title || "",
      author: book.author || "",
      genre: book.genre || "Self Help",
      price: book.price || "",
      discount: book.discount !== undefined && book.discount !== null ? String(book.discount) : "0", 
      image: book.image || "",
      isbn: book.isbn || "",
      tags: formattedTags,
      description: book.description || "",
      status: book.status || "Pending"
    });
  };

  const resetForm = () => {
    setIsEditing(false);
    setCurrentBookId(null);
    setFormData({ 
      title: "", 
      author: "", 
      genre: "Self Help", 
      price: "", 
      discount: "0", 
      image: "", 
      isbn: "", 
      tags: "",
      description: "",
      status: "Pending"
    });
  };

  const dynamicGenreTabs = ["All", ...new Set(books.map(b => b.genre).filter(Boolean))];

  const getFinalPrice = (price, discount) => {
    const base = Number(price) || 0;
    const rate = Number(discount) || 0;
    return base - (base * (rate / 100));
  };

  return (
    <div className="min-h-screen bg-[#09050d] text-[#e3dfeb] font-sans antialiased relative overflow-hidden pb-24">
      <div className="absolute w-[800px] h-[800px] bg-[#daa4bc]/5 blur-[160px] -top-96 -right-40 pointer-events-none rounded-full"></div>
      <div className="absolute w-[600px] h-[600px] bg-[#e09e9f]/5 blur-[140px] bottom-20 -left-60 pointer-events-none rounded-full"></div>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 relative z-10 space-y-8">
        
        {/* TOP DASHBOARD METRIC MONITOR HEADER */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 bg-[#110b16]/70 border border-white/[0.04] backdrop-blur-2xl rounded-2xl shadow-2xl">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border border-[#e09e9f]/30 bg-[#e09e9f]/5 text-[#e09e9f] text-[11px] font-mono tracking-wider uppercase mb-2">
              <FiActivity className="animate-pulse text-xs" /> Tag Mapping Core Pipeline Up
            </div>
            <h1 className="text-2xl font-black uppercase tracking-tight text-white">
              BOOKVERSE <span className="bg-gradient-to-r from-[#daa4bc] to-[#e09e9f] bg-clip-text text-transparent">MASTER PANEL</span>
            </h1>
          </div>

          <div className="relative w-full md:w-80">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-sm" />
            <input 
              type="text" 
              placeholder="Filter storage matrix arrays..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-black/50 border border-white/[0.08] rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#e09e9f]/50 placeholder-white/20 transition-all font-mono"
            />
          </div>
        </div>

        {/* STATS INFRASTRUCTURE BAR */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#110b16]/40 border border-white/[0.03] rounded-xl p-5">
            <span className="block text-[10px] font-mono uppercase tracking-wider text-white/40 mb-1">Catalog Entries</span>
            <span className="text-2xl font-black text-white font-mono">{metrics.totalCount}</span>
          </div>
          <div className="bg-[#110b16]/40 border border-white/[0.03] rounded-xl p-5">
            <span className="block text-[10px] font-mono uppercase tracking-wider text-white/40 mb-1">Net Value (After Disc)</span>
            <span className="text-2xl font-black text-[#e09e9f] font-mono">{metrics.totalValue.toLocaleString()} LKR</span>
          </div>
          <div className="bg-[#110b16]/40 border border-white/[0.03] rounded-xl p-5">
            <span className="block text-[10px] font-mono uppercase tracking-wider text-white/40 mb-1">Mean Inventory Price</span>
            <span className="text-2xl font-black text-[#daa4bc] font-mono">{metrics.avgPrice.toLocaleString()} LKR</span>
          </div>
          <div className="bg-[#110b16]/40 border border-white/[0.03] rounded-xl p-5">
            <span className="block text-[10px] font-mono uppercase tracking-wider text-white/40 mb-1">Genre Clusters</span>
            <span className="text-2xl font-black text-white font-mono">{metrics.uniqueGenres}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* CONTROL SCHEDULER MATRIX FORM PANEL */}
          <div className="bg-[#110b16]/60 border border-white/[0.04] p-5 rounded-2xl backdrop-blur-2xl lg:col-span-5 shadow-xl space-y-5">
            <div className="flex items-center justify-between pb-2 border-b border-white/[0.05]">
              <h2 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-2">
                {isEditing ? <FiEdit2 className="text-[#daa4bc]" /> : <FiPlus className="text-[#e09e9f]" />}
                {isEditing ? "Modify Storage Node Schema" : "Allocate New Entry Record"}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] uppercase font-mono tracking-wider text-white/40 mb-1">Book Title *</label>
                <div className="relative">
                  <FiFileText className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/20 text-xs" />
                  <input type="text" name="title" value={formData.title} onChange={handleChange} required className="w-full bg-black/40 border border-white/[0.08] rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-[#e09e9f]/50" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-mono tracking-wider text-white/40 mb-1">Author Name</label>
                <div className="relative">
                  <FiFeather className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/20 text-xs" />
                  <input type="text" name="author" value={formData.author} onChange={handleChange} className="w-full bg-black/40 border border-white/[0.08] rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-[#e09e9f]/50" />
                </div>
              </div>

              {/* SPLIT: PRICE & DISCOUNT MATRIX */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-wider text-white/40 mb-1">Base Price (LKR) *</label>
                  <div className="relative">
                    <FiDollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/20 text-xs" />
                    <input type="number" name="price" value={formData.price} onChange={handleChange} required className="w-full bg-black/40 border border-white/[0.08] rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-[#e09e9f]/50" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-wider text-white/40 mb-1">Discount Rate (%)</label>
                  <div className="relative">
                    <FiPercent className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/20 text-xs" />
                    <input type="number" name="discount" min="0" max="100" value={formData.discount} onChange={handleChange} className="w-full bg-black/40 border border-white/[0.08] rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-[#e09e9f]/50" placeholder="0" />
                  </div>
                </div>
              </div>

              {/* Dynamic inline validation feedback layer */}
              {Number(formData.discount) > 0 && formData.price && (
                <div className="p-2.5 bg-emerald-500/5 border border-emerald-500/10 rounded-xl text-[10px] font-mono text-emerald-400 flex justify-between items-center">
                  <span>Calculated Promotional Valuation:</span>
                  <span className="font-bold">{getFinalPrice(formData.price, formData.discount).toLocaleString()} LKR</span>
                </div>
              )}

              {/* DYNAMIC GENRE SELECTION SECTOR */}
              <div>
                <label className="block text-[10px] uppercase font-mono tracking-wider text-white/40 mb-2">Primary Genre Classification Category</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 p-3 bg-black/30 rounded-xl border border-white/[0.04] max-h-[140px] overflow-y-auto custom-scrollbar">
                  {AVAILABLE_GENRES.map((g) => (
                    <label key={g} className="flex items-center gap-2 cursor-pointer group text-xs text-white/60 hover:text-white transition-colors py-0.5">
                      <input 
                        type="radio" 
                        name="genre" 
                        value={g} 
                        checked={formData.genre === g} 
                        onChange={handleChange}
                        className="accent-[#e09e9f] scale-90"
                      />
                      <span className="font-mono text-[10px] sm:text-[11px] truncate">{g}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* BADGES SECTION */}
              <div>
                <label className="block text-[10px] uppercase font-mono tracking-wider text-white/40 mb-2">Promotional Visibility Collections</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: "featured", label: "Featured Showcase" },
                    { id: "bestseller", label: "Best Seller Flag" },
                    { id: "popular", label: "Popular Demand" },
                    { id: "newarrival", label: "New Arrival Track" },
                    { id: "classic", label: "Classic Matrix" },
                    { id: "editorspick", label: "Editor's Choice" },
                    { id: "trendingnow", label: "Trending Now Mode" }
                  ].map((flag) => {
                    const isChecked = isTagChecked(flag.id);
                    return (
                      <div 
                        key={flag.id}
                        onClick={() => togglePromoTag(flag.id)}
                        className={`flex items-center justify-between p-2.5 rounded-xl border cursor-pointer select-none transition-all ${
                          isChecked
                            ? "bg-[#e09e9f]/10 border-[#e09e9f]/30 text-[#e09e9f]" 
                            : "bg-black/20 border-white/[0.05] text-white/40 hover:border-white/10"
                        }`}
                      >
                        <span className="text-[11px] font-mono tracking-tight">{flag.label}</span>
                        {isChecked ? <FiCheckSquare className="text-sm" /> : <FiSquare className="text-sm" />}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-wider text-white/40 mb-1">ISBN Serial Code</label>
                  <input type="text" name="isbn" value={formData.isbn} onChange={handleChange} className="w-full bg-black/40 border border-white/[0.08] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#e09e9f]/50" />
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-wider text-white/40 mb-1">Custom Raw Tags (Comma Separated)</label>
                  <input type="text" name="tags" value={formData.tags} onChange={handleChange} className="w-full bg-black/40 border border-white/[0.08] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#e09e9f]/50" placeholder="classic, retro, bestseller" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] uppercase font-mono tracking-wider text-white/40 mb-1">Cover Image CDN URL Link</label>
                  <input type="url" name="image" value={formData.image} onChange={handleChange} className="w-full bg-black/40 border border-white/[0.08] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#e09e9f]/50" />
                </div>
                <div>
                  {/* RENAMED TO 'UPDATE STATE' & ENSURED 'DELIVERED' IS AVAILABLE */}
                  <label className="block text-[10px] uppercase font-mono tracking-wider text-white/40 mb-1">Update State</label>
                  <select 
                    name="status" 
                    value={formData.status} 
                    onChange={handleChange} 
                    className="w-full bg-black/40 border border-white/[0.08] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#e09e9f]/50 font-mono"
                  >
                    <option value="Pending" className="bg-[#110b16]">Pending</option>
                    <option value="Delivered" className="bg-[#110b16]">Delivered</option>
                  </select>
                </div>
              </div>

              {/* BOOK DESCRIPTION FIELD */}
              <div>
                <label className="block text-[10px] uppercase font-mono tracking-wider text-white/40 mb-1">Book System Summary / Description</label>
                <div className="relative">
                  <FiMenu className="absolute left-3.5 top-3 text-white/20 text-xs" />
                  <textarea 
                    name="description" 
                    rows="3" 
                    value={formData.description} 
                    onChange={handleChange} 
                    placeholder="Provide a back-cover synopsis..." 
                    className="w-full bg-black/40 border border-white/[0.08] rounded-xl pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-[#e09e9f]/50 custom-scrollbar resize-none font-sans"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button type="submit" className="flex-grow flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-[#daa4bc] to-[#e09e9f] text-black font-black rounded-xl hover:opacity-95 transition-opacity text-xs uppercase tracking-wider shadow-lg">
                  <FiSave className="text-sm" /> {isEditing ? "Apply Schema Override" : "Execute Write Request"}
                </button>
                {isEditing && (
                  <button type="button" onClick={resetForm} className="px-4 py-3 bg-white/5 border border-white/10 text-white rounded-xl flex items-center justify-center">
                    <FiX />
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* SYSTEM DATA CATALOG MONITOR */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
              {dynamicGenreTabs.map((genreTab) => (
                <button
                  key={genreTab}
                  onClick={() => setActiveCategoryFilter(genreTab)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-mono transition-all border whitespace-nowrap ${
                    activeCategoryFilter === genreTab 
                      ? "bg-[#e09e9f]/10 border-[#e09e9f]/50 text-[#e09e9f] font-bold"
                      : "bg-[#110b16]/30 border-white/[0.04] text-white/40 hover:text-white"
                  }`}
                >
                  {genreTab === "All" ? <span className="flex items-center gap-1"><FiGlobe /> FULL MANIFEST</span> : `${genreTab.toUpperCase()} CLUSTER`}
                </button>
              ))}
            </div>

            {filteredBooks.length === 0 ? (
              <div className="text-center py-24 border border-dashed border-white/[0.05] rounded-2xl text-white/30 text-xs font-mono flex flex-col items-center justify-center gap-2">
                <FiAlertTriangle className="text-amber-400 text-lg" />
                <span>No active storage matrices found for the specified target parameters.</span>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredBooks.map((book) => {
                  let rawTagsArray = [];
                  try {
                    rawTagsArray = typeof book.tags === "string" ? JSON.parse(book.tags || "[]") : book.tags || [];
                  } catch(e) {
                    rawTagsArray = [];
                  }
                  
                  const cleanTags = Array.isArray(rawTagsArray) ? rawTagsArray.map(t => normalizeToken(t)) : [];

                  const isFeatured = cleanTags.includes("featured");
                  const isBestSeller = cleanTags.includes("bestseller");
                  const isPopular = cleanTags.includes("popular");
                  const isNewArrival = cleanTags.includes("newarrival");
                  const isClassic = cleanTags.includes("classic");
                  const isEditorsPick = cleanTags.includes("editorspick");
                  const isTrending = cleanTags.includes("trendingnow");

                  const basePrice = Number(book.price) || 0;
                  const discountPercent = Number(book.discount) || 0;
                  const currentFinalPrice = getFinalPrice(basePrice, discountPercent);

                  return (
                    <div key={book.id} className="bg-[#110b16]/40 border border-white/[0.04] rounded-xl p-4 flex flex-col justify-between hover:bg-[#110b16]/70 hover:border-[#daa4bc]/20 transition-all shadow-md group relative">
                      
                      <span className="absolute top-3 right-3 font-mono text-[9px] bg-white/5 px-2 py-0.5 rounded text-white/30">
                        ID-{book.id}
                      </span>

                      <div className="flex gap-3 items-start">
                        <div className="w-14 h-20 bg-black/60 rounded-lg overflow-hidden border border-white/5 flex-shrink-0 relative shadow-inner">
                          <img src={book.image || "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80&w=100"} alt="" className="w-full h-full object-cover" />
                        </div>

                        <div className="min-w-0 flex-grow space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="single-block text-[9px] font-mono uppercase bg-white/5 px-1.5 py-0.5 rounded text-[#e09e9f]">
                              {book.genre || "General"}
                            </span>
                            {book.status === "Delivered" ? (
                              <span className="text-[9px] font-mono font-bold bg-emerald-500/20 border border-emerald-500/40 px-1.5 py-0.5 rounded text-emerald-400 uppercase tracking-wider flex items-center gap-0.5">
                                <FiCheckCircle className="text-[10px]" /> Delivered
                              </span>
                            ) : (
                              <span className="text-[9px] font-mono font-bold bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded text-amber-400 uppercase tracking-wider">
                                {book.status || "Pending"}
                              </span>
                            )}
                            {discountPercent > 0 && (
                              <span className="text-[9px] font-mono font-bold bg-emerald-500/10 border border-emerald-500/20 px-1 py-0.5 rounded text-emerald-400">
                                -{discountPercent}%
                              </span>
                            )}
                          </div>
                          <h3 className="font-bold text-sm tracking-tight text-white truncate pr-10 group-hover:text-[#e09e9f] transition-colors">
                            {book.title}
                          </h3>
                          <p className="text-xs text-white/50 truncate font-medium">{book.author || "Unknown"}</p>
                          <div className="text-[9px] text-white/30 font-mono"><FiHash className="inline" /> ISBN: {book.isbn || "N/A"}</div>
                        </div>
                      </div>

                      <div className="mt-3 p-2 bg-black/20 rounded-lg border border-white/[0.02]">
                        <p className="text-[11px] text-white/40 line-clamp-2 leading-relaxed">
                          {book.description || "System log warning: Missing dataset description narrative."}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1 mt-3">
                        {isFeatured && <span className="inline-flex items-center gap-1 text-[8px] tracking-wide uppercase font-mono px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400"><FiAward className="text-[9px]" /> Featured</span>}
                        {isBestSeller && <span className="inline-flex items-center gap-1 text-[8px] tracking-wide uppercase font-mono px-1.5 py-0.5 rounded bg-rose-500/10 border border-rose-500/20 text-rose-400"><FiStar className="text-[9px]" /> Best Seller</span>}
                        {isPopular && <span className="inline-flex items-center gap-1 text-[8px] tracking-wide uppercase font-mono px-1.5 py-0.5 rounded bg-purple-500/10 border border-purple-500/20 text-purple-400"><FiTrendingUp className="text-[9px]" /> Popular</span>}
                        {isNewArrival && <span className="inline-flex items-center gap-1 text-[8px] tracking-wide uppercase font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"><FiZap className="text-[9px]" /> New</span>}
                        {isClassic && <span className="inline-flex items-center gap-1 text-[8px] tracking-wide uppercase font-mono px-1.5 py-0.5 rounded bg-sky-500/10 border border-sky-500/20 text-sky-400"><FiCheckCircle className="text-[9px]" /> Classic</span>}
                        {isEditorsPick && <span className="inline-flex items-center gap-1 text-[8px] tracking-wide uppercase font-mono px-1.5 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-400"><FiLayers className="text-[9px]" /> Editor's Choice</span>}
                        {isTrending && <span className="inline-flex items-center gap-1 text-[8px] tracking-wide uppercase font-mono px-1.5 py-0.5 rounded bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-400"><FiActivity className="text-[9px]" /> Trending Now</span>}
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-2.5 border-t border-white/[0.04]">
                        <div className="font-mono">
                          {discountPercent > 0 ? (
                            <div className="flex flex-col">
                              <span className="text-[10px] line-through text-white/30 decoration-rose-500/50">
                                {basePrice.toLocaleString()} LKR
                              </span>
                              <span className="text-xs font-black text-emerald-400">
                                {currentFinalPrice.toLocaleString()} <span className="text-[9px] font-normal">LKR</span>
                              </span>
                            </div>
                          ) : (
                            <span className="text-xs font-black text-[#daa4bc]">
                              {basePrice.toLocaleString()} <span className="text-[9px] font-normal text-white/40">LKR</span>
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-1.5">
                          {book.status !== "Delivered" && (
                            <button 
                              onClick={() => updateBookStatus(book, "Delivered")} 
                              className="inline-flex items-center gap-1 px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-black text-[10px] font-mono transition-all"
                            >
                              Mark Delivered
                            </button>
                          )}
                          <button onClick={() => handleEditClick(book)} className="inline-flex items-center gap-1 px-2 py-1 rounded bg-white/5 border border-white/10 text-white/70 hover:text-white text-[10px] font-mono">
                            Modify
                          </button>
                          <button onClick={() => handleDelete(book.id)} className="p-1.5 rounded bg-rose-500/5 border border-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white transition-all">
                            <FiTrash2 className="text-xs" />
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
      </div>
    </div>
  );
}

export default Admin;