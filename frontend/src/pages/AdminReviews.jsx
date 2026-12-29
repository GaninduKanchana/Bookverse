import { useState, useEffect } from "react";
import { 
  FiShield, 
  FiBookOpen, 
  FiCheckCircle, 
  FiTrash2, 
  FiCpu, 
  FiPieChart, 
  FiMessageSquare,
  FiRefreshCw,
  FiLayers,
  FiGlobe
} from "react-icons/fi";

function AdminReviews() {
  const [currentFeedbacks, setCurrentFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTargetBook, setSelectedTargetBook] = useState("All");

  const API_HOST = "http://localhost:5000";

  const getAuthToken = () => {
    return localStorage.getItem("token") || 
           localStorage.getItem("jwt") || 
           sessionStorage.getItem("token");
  };

  const fetchReviewsFromTable = async () => {
    setLoading(true);
    try {
      const token = getAuthToken();
      const res = await fetch(`${API_HOST}/api/admin/reviews`, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });
      
      const data = await res.json();
      const reviewsArray = Array.isArray(data) ? data : [];
      setCurrentFeedbacks(reviewsArray);
    } catch (err) {
      console.error("Critical matrix link failure during administrative fetch:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviewsFromTable();
  }, []);

  // Updated to pass explicit status flags ("approved" or "posted") to the database table
  const updateReviewStatusInTable = async (id, targetStatus) => {
    try {
      const token = getAuthToken();
      const response = await fetch(`${API_HOST}/api/admin/reviews/${id}/status`, {
        method: "PUT",
        headers: { 
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ status: targetStatus }),
      });

      if (response.ok) {
        setCurrentFeedbacks((prev) =>
          prev.map((fb) => (fb.id === id || fb._id === id ? { ...fb, status: targetStatus } : fb))
        );
      } else {
        alert(`Server rejected row modification to: ${targetStatus}`);
      }
    } catch (err) {
      console.error("Failed executing row mutation pipeline:", err);
    }
  };

  const deleteReviewPermanently = async (id) => {
    if (!window.confirm("CRITICAL WARNING: Purge this record out permanently?")) {
      return;
    }

    try {
      const token = getAuthToken();
      const response = await fetch(`${API_HOST}/api/admin/reviews/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      if (response.ok) {
        setCurrentFeedbacks((prev) => prev.filter((fb) => fb.id !== id && fb._id !== id));
      } else {
        alert("Server rejected transactional delete query directive.");
      }
    } catch (err) {
      console.error("Pipeline failure executing hard delete operation:", err);
    }
  };

  const uniqueBooksList = [
    ...new Set(currentFeedbacks.map((fb) => fb.book_name || fb.book || fb.bookName).filter(Boolean)),
  ];

  const activeBookReviews = currentFeedbacks.filter((fb) => {
    if (selectedTargetBook === "All") return true;
    return (fb.book_name || fb.book || fb.bookName) === selectedTargetBook;
  });

  const totalLogs = activeBookReviews.length;
  const pendingLogs = activeBookReviews.filter((f) => f.status === "pending" || !f.status).length;
  const approvedLogs = activeBookReviews.filter((f) => f.status === "approved").length;
  const postedLogs = activeBookReviews.filter((f) => f.status === "posted").length;

  return (
    <div className="min-h-screen bg-[#060309] text-[#e8e8e8] relative overflow-hidden px-8 py-16 font-sans antialiased pt-28">
      
      {/* 🌌 BACKGROUND RADIALS */}
      <div className="absolute w-[1000px] h-[1000px] bg-[radial-gradient(circle,rgba(219,165,190,0.05)_0%,transparent_75%)] -top-96 -left-48 pointer-events-none rounded-full blur-3xl z-0"></div>
      <div className="absolute w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(225,158,158,0.04)_0%,transparent_70%)] bottom-0 right-0 pointer-events-none rounded-full blur-3xl z-0"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* CONSOLE CONTROL HEADER BLOCK */}
        <div className="border-b border-white/5 pb-6 mb-12 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#dba5be]/30 bg-[#dba5be]/5 text-[#dba5be] text-xs font-mono uppercase tracking-widest mb-3">
              <FiShield /> SECURE INTERCEPT CONSOLE
            </div>
            <h1 className="text-3xl font-black uppercase tracking-tight text-white">
              Target Node Moderation
            </h1>
          </div>
          
          <div className="flex items-center gap-4">
            <button
              onClick={fetchReviewsFromTable}
              className="p-2 px-4 rounded-xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] text-white/70 hover:text-white transition-all text-xs font-mono uppercase tracking-wider flex items-center gap-2"
            >
              <FiRefreshCw className={loading ? "animate-spin" : ""} /> Resync Table
            </button>
          </div>
        </div>

        {/* INTERFACE CONFIGURATION GRID */}
        {loading ? (
          <div className="p-20 text-center font-mono text-xs tracking-widest text-white/30 animate-pulse">
            INTERROGATING BACKEND DATABASE TABLE NODES...
          </div>
        ) : (
          <div className="grid md:grid-cols-12 gap-8 items-start">
            
            {/* LEFT SIDEBAR FILTERS */}
            <div className="md:col-span-4 space-y-6">
              <div className="bg-gradient-to-b from-white/[0.03] to-white/[0.01] border border-white/[0.05] p-6 rounded-2xl shadow-xl">
                <h2 className="text-sm font-mono font-bold text-[#dba5be] uppercase tracking-wider mb-4 flex items-center gap-2">
                  <FiBookOpen /> Repository Indices
                </h2>
                
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedTargetBook("All")}
                    className={`w-full text-left p-3.5 rounded-xl border font-bold text-xs transition-all flex justify-between items-center tracking-wider uppercase ${
                      selectedTargetBook === "All"
                        ? "bg-gradient-to-r from-[#dba5be]/20 to-[#e19e9e]/10 border-[#e19e9e] text-white"
                        : "bg-transparent border-white/5 text-white/40 hover:text-white hover:border-white/10"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <FiLayers className="text-[#e19e9e]" /> All Clusters (Global View)
                    </span>
                    <span className="font-mono bg-white/10 text-white px-2 py-0.5 rounded text-[10px]">
                      {currentFeedbacks.length}
                    </span>
                  </button>

                  <div className="h-[1px] bg-white/5 my-2"></div>

                  {uniqueBooksList.length === 0 ? (
                    <p className="text-xs text-white/30 font-mono uppercase p-4 text-center border border-dashed border-white/5 rounded-xl">
                      No book clusters populated.
                    </p>
                  ) : (
                    uniqueBooksList.map((bookTitle, index) => {
                      const isSelected = selectedTargetBook === bookTitle;
                      const bookPendingCount = currentFeedbacks.filter(
                        (f) => (f.book_name || f.book || f.bookName) === bookTitle && (f.status === "pending" || !f.status)
                      ).length;

                      return (
                        <button
                          key={index}
                          onClick={() => setSelectedTargetBook(bookTitle)}
                          className={`w-full text-left p-3.5 rounded-xl border font-medium text-sm transition-all flex justify-between items-center group relative overflow-hidden ${
                            isSelected
                              ? "bg-gradient-to-r from-[#dba5be]/20 to-[#e19e9e]/10 border-[#e19e9e] text-white"
                              : "bg-transparent border-white/5 text-white/50 hover:text-white hover:border-white/10"
                          }`}
                        >
                          <span className="truncate pr-2 uppercase tracking-tight text-xs">
                            {bookTitle}
                          </span>
                          
                          {bookPendingCount > 0 && (
                            <span className="shrink-0 font-mono text-[9px] font-black bg-yellow-500 text-black px-1.5 py-0.5 rounded-md animate-pulse">
                              {bookPendingCount} NEW
                            </span>
                          )}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              {/* SEGMENT METRICS CARD */}
              <div className="bg-white/[0.01] border border-white/[0.03] p-6 rounded-2xl font-mono text-xs text-white/40 space-y-3">
                <h3 className="text-[10px] font-bold text-white/60 flex items-center gap-1.5 uppercase tracking-widest mb-1">
                  <FiPieChart /> Stream Summary
                </h3>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>TOTAL MATRIX LOGS:</span>
                  <span className="text-white font-bold">{totalLogs}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>PENDING CLEARANCE:</span>
                  <span className="text-yellow-400 font-bold">{pendingLogs}</span>
                </div>
                <div className="flex justify-between border-b border-white/5 pb-2">
                  <span>APPROVED RECORDS:</span>
                  <span className="text-blue-400 font-bold">{approvedLogs}</span>
                </div>
                <div className="flex justify-between">
                  <span>LIVE ON WEBSITE:</span>
                  <span className="text-green-400 font-bold">{postedLogs}</span>
                </div>
              </div>
            </div>

            {/* RIGHT REVIEWS CONTAINER */}
            <div className="md:col-span-8 space-y-6">
              
              <div className="flex items-center gap-3">
                <FiCpu className="text-[#e19e9e] text-xl" />
                <h2 className="text-xl font-black text-white uppercase tracking-tight truncate max-w-full">
                  Stream: {selectedTargetBook === "All" ? "Global Repository Feed" : selectedTargetBook}
                </h2>
              </div>

              {activeBookReviews.length === 0 ? (
                <div className="bg-white/[0.01] border border-white/[0.03] p-16 rounded-3xl text-center text-white/30">
                  <p className="font-mono text-xs uppercase tracking-widest">No active system logs found inside this scope.</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[680px] overflow-y-auto pr-2 scrollbar-thin">
                  {activeBookReviews.map((fb) => {
                    const id = fb.id || fb._id;
                    const operatorName = fb.user_name || fb.name || fb.userName || "Anonymous";
                    const logComment = fb.comment || fb.message || "";
                    const targetBook = fb.book_name || fb.book || fb.bookName || "Generic Cluster";

                    return (
                      <div
                        key={id}
                        className={`p-6 rounded-2xl border transition-all flex flex-col gap-4 ${
                          fb.status === "posted"
                            ? "bg-green-500/[0.02] border-green-500/20"
                            : fb.status === "approved"
                            ? "bg-blue-500/[0.02] border-blue-500/20"
                            : "bg-yellow-500/[0.02] border-yellow-500/20 shadow-md shadow-yellow-500/5"
                        }`}
                      >
                        {/* Header Grid Info */}
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-3">
                          <div className="flex flex-wrap items-center gap-2 text-[9px] font-mono font-bold tracking-widest uppercase">
                            {selectedTargetBook === "All" && (
                              <span className="px-2 py-0.5 rounded border border-white/10 bg-white/5 text-white/60">
                                CLUSTER: {targetBook}
                              </span>
                            )}
                            
                            {fb.status === "posted" ? (
                              <span className="px-2 py-0.5 rounded border border-green-500/20 bg-green-500/10 text-green-400">
                                Status: Posted Live
                              </span>
                            ) : fb.status === "approved" ? (
                              <span className="px-2 py-0.5 rounded border border-blue-500/20 bg-blue-500/10 text-blue-400">
                                Status: Approved
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded border border-yellow-500/20 bg-yellow-500/10 text-yellow-400 animate-pulse">
                                Status: Pending Clearance
                              </span>
                            )}
                          </div>
                          
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono text-white/40">Operator: <span className="text-[#dba5be] font-bold">{operatorName}</span></span>
                            <span className="text-xs font-mono text-[#e19e9e]">{"★".repeat(fb.rating || 5)}</span>
                          </div>
                        </div>

                        {/* Text and Actions Layout */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                          <p className="text-sm font-light text-white/70 leading-relaxed text-justify whitespace-pre-line flex-1 select-text">
                            "{logComment}"
                          </p>

                          {/* Action Buttons Frame */}
                          <div className="flex items-center gap-2 tracking-wide shrink-0 self-end sm:self-center bg-black/40 p-1.5 border border-white/5 rounded-xl">
                            
                            {/* Option 1: Authorize (Approve locally) */}
                            {(fb.status === "pending" || !fb.status) && (
                              <button
                                onClick={() => updateReviewStatusInTable(id, "approved")}
                                className="px-3 py-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/30 text-blue-400 text-[10px] font-mono uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                              >
                                <FiCheckCircle /> Approve
                              </button>
                            )}
                            
                            {/* Option 2: Post to public website */}
                            {fb.status !== "posted" && (
                              <button
                                onClick={() => updateReviewStatusInTable(id, "posted")}
                                className="px-3 py-1.5 rounded-lg bg-green-500/10 hover:bg-green-500/20 border border-green-500/30 text-green-400 text-[10px] font-mono uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                                title="Publish this entry to the public user view layout"
                              >
                                <FiGlobe /> Post to Live
                              </button>
                            )}
                            
                            <button
                              onClick={() => deleteReviewPermanently(id)}
                              className="px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 text-red-400 text-[10px] font-mono uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                            >
                              <FiTrash2 /> Delete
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
        )}

      </div>
    </div>
  );
}

export default AdminReviews;