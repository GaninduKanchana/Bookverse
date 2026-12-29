import { useState, useEffect } from "react";
import { 
  FiMail, FiUser, FiCalendar, FiTrash2, 
  FiInbox, FiFileText, FiAlertOctagon, 
  FiActivity, FiGlobe, FiClock, FiCornerUpLeft, FiSend, FiX
} from "react-icons/fi";

function AdminMessages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Track which message ID is currently opening its reply interface workspace
  const [activeReplyId, setActiveReplyId] = useState(null);
  const [replyText, setReplyText] = useState("");

  const getAuthToken = () => {
    const rawToken = localStorage.getItem("token");
    if (!rawToken) return "";
    if (rawToken.startsWith("ey")) return rawToken;
    try { return JSON.parse(rawToken); } catch (e) { return rawToken; }
  };

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/contact-messages", {
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${getAuthToken()}`
          }
        });

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(errData.message || `Server responded with status ${response.status}`);
        }

        const data = await response.json();
        setMessages(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Drop this communication record permanently from MySQL storage?")) return;

    try {
      const response = await fetch(`http://localhost:5000/api/contact-messages/${id}`, {
        method: "DELETE",
        headers: {
          "Authorization": `Bearer ${getAuthToken()}`
        }
      });

      if (response.ok) {
        setMessages(messages.filter((msg) => msg.id !== id));
        if (activeReplyId === id) cancelReplyWorkspace();
      } else {
        const errData = await response.json().catch(() => ({}));
        alert(errData.message || "Failed to complete deletion mutation request.");
      }
    } catch (err) {
      console.error("Error deleting message:", err);
    }
  };

  // Sends the reply payload background request directly to your express backend API
  const handleSendReply = async (e, msgObject) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    try {
      // FIX: Corrected route path to hit the verified endpoint layout configuration
      const response = await fetch(`http://localhost:5000/api/contact/reply/${msgObject.id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${getAuthToken()}`
        },
        body: JSON.stringify({
          replyMessage: replyText.trim() // Backend checks explicitly for "replyMessage"
        })
      });

      if (response.ok) {
        alert(`Reply pipeline executed successfully. Message dispatched to ${msgObject.email}`);
        cancelReplyWorkspace();
      } else {
        const errData = await response.json().catch(() => ({}));
        alert(errData.message || "Failed to dispatch email broadcast via server.");
      }
    } catch (err) {
      console.error("Network broadcast failure:", err);
      alert("Operational error link failed. Check your backend console logs.");
    }
  };

  const openReplyWorkspace = (id) => {
    setActiveReplyId(id);
    setReplyText("");
  };

  const cancelReplyWorkspace = () => {
    setActiveReplyId(null);
    setReplyText("");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#09050d] text-[#e3dfeb] flex flex-col items-center justify-center gap-4 font-sans antialiased">
        <div className="w-12 h-12 border-4 border-[#e09e9f]/20 border-t-[#e09e9f] rounded-full animate-spin"></div>
        <div className="text-center font-mono text-xs tracking-wider text-white/40 animate-pulse">
          SYNCHRONIZING INBOUND_COMMUNICATIONS MATRIX LOGS...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#09050d] text-[#e3dfeb] flex items-center justify-center p-6 font-sans antialiased">
        <div className="bg-[#110b16]/70 border border-red-500/20 p-8 rounded-2xl text-center max-w-md shadow-2xl backdrop-blur-2xl">
          <div className="w-14 h-14 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/20">
            <FiAlertOctagon className="text-3xl text-red-400" />
          </div>
          <h3 className="text-sm font-bold tracking-wider uppercase text-white mb-2">Inbound Channel Disconnect</h3>
          <p className="text-xs text-white/50 mb-4 font-mono">The core platform gateway rejected or failed to parse the data streaming context.</p>
          <div className="bg-black/50 border border-white/[0.05] px-4 py-3 rounded-xl font-mono text-[11px] text-red-400 break-all">
            {error}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09050d] text-[#e3dfeb] font-sans antialiased relative overflow-hidden pb-24">
      {/* Ambient Cyber-Purple Design Glow Meshes */}
      <div className="absolute w-[800px] h-[800px] bg-[#daa4bc]/5 blur-[160px] -top-96 -right-40 pointer-events-none rounded-full"></div>
      <div className="absolute w-[600px] h-[600px] bg-[#e09e9f]/5 blur-[140px] bottom-20 -left-60 pointer-events-none rounded-full"></div>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 relative z-10 space-y-8">
        
        {/* TOP MONITOR HEADER */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-6 bg-[#110b16]/70 border border-white/[0.04] backdrop-blur-2xl rounded-2xl shadow-2xl">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border border-[#e09e9f]/30 bg-[#e09e9f]/5 text-[#e09e9f] text-[11px] font-mono tracking-wider uppercase mb-2">
              <FiActivity className="animate-pulse text-xs" /> Communications Core Node Up
            </div>
            <h1 className="text-2xl font-black uppercase tracking-tight text-white">
              BOOKVERSE <span className="bg-gradient-to-r from-[#daa4bc] to-[#e09e9f] bg-clip-text text-transparent">INBOX MANAGEMENT</span>
            </h1>
          </div>

          <div className="flex gap-3 bg-black/40 px-5 py-3 rounded-xl border border-white/[0.05] self-stretch md:self-center justify-between md:justify-end items-center font-mono">
            <div className="text-left md:text-right">
              <span className="block text-[10px] text-white/40 uppercase tracking-wider">Registry Entries</span>
              <span className="text-xl font-black text-white">{messages.length} Active Records</span>
            </div>
          </div>
        </div>

        {/* METRIC INFRASTRUCTURE COMPONENT */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#110b16]/40 border border-white/[0.03] rounded-xl p-5 flex items-center justify-between">
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-wider text-white/40 mb-1">Data Registry Table</span>
              <span className="text-sm font-bold text-[#daa4bc] font-mono">contact_messages</span>
            </div>
            <FiMail className="text-white/20 text-lg" />
          </div>
          <div className="bg-[#110b16]/40 border border-white/[0.03] rounded-xl p-5 flex items-center justify-between">
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-wider text-white/40 mb-1">System Status</span>
              <span className="text-sm font-bold text-emerald-400 font-mono">Live Stream Mode</span>
            </div>
            <FiActivity className="text-emerald-500/30 text-lg animate-pulse" />
          </div>
          <div className="bg-[#110b16]/40 border border-white/[0.03] rounded-xl p-5 flex items-center justify-between">
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-wider text-white/40 mb-1">Pipeline Scope</span>
              <span className="text-sm font-bold text-[#e09e9f] font-mono">Full Manifest Cluster</span>
            </div>
            <FiGlobe className="text-white/20 text-lg" />
          </div>
        </div>

        {/* MESSAGING LOGS DASHBOARD CONDITIONALS */}
        {messages.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-white/[0.05] rounded-2xl text-white/30 text-xs font-mono flex flex-col items-center justify-center gap-2 max-w-xl mx-auto bg-[#110b16]/20 backdrop-blur-xl shadow-xl">
            <FiInbox className="text-[#e09e9f] text-2xl mb-1 opacity-60" />
            <span className="font-bold text-white uppercase tracking-wider text-[11px]">System Data Logs Clear</span>
            <span className="text-white/40 max-w-xs leading-relaxed px-4">No payload transmission payloads or feedback queries are registered in your database instances.</span>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            {messages.map((msg) => {
              const isReplyingThis = activeReplyId === msg.id;

              return (
                <div 
                  key={msg.id} 
                  className={`bg-[#110b16]/40 border rounded-xl p-5 flex flex-col justify-between transition-all duration-300 shadow-md group relative ${
                    isReplyingThis ? "border-[#e09e9f]/40 bg-[#110b16]/80 ring-1 ring-[#e09e9f]/10" : "border-white/[0.04] hover:bg-[#110b16]/70 hover:border-[#daa4bc]/20"
                  }`}
                >
                  {/* ID Tag Accent Anchor */}
                  <span className="absolute top-3 right-3 font-mono text-[9px] bg-white/5 px-2 py-0.5 rounded text-white/30">
                    MSG-{msg.id}
                  </span>

                  <div className="space-y-4">
                    {/* Meta Information Matrix Row */}
                    <div className="flex flex-wrap items-center gap-2 pr-14">
                      <div className="inline-flex items-center gap-1.5 bg-white/5 px-2.5 py-1 rounded-lg border border-white/[0.04]">
                        <FiUser className="text-[#e09e9f] text-[11px]" />
                        <span className="text-xs font-bold text-white">{msg.name}</span>
                      </div>
                      <div className="inline-flex items-center gap-1.5 bg-black/40 px-2.5 py-1 rounded-lg border border-white/[0.04]">
                        <FiMail className="text-white/40 text-[11px]" />
                        <span className="text-xs font-mono text-[#daa4bc] selection:bg-[#daa4bc]/30">{msg.email}</span>
                      </div>
                    </div>

                    {/* Body Text Box Segment Container */}
                    <div className="flex gap-3 items-start bg-black/30 p-4 rounded-xl border border-white/[0.04] shadow-inner min-h-[90px]">
                      <FiFileText className="text-white/20 text-xs mt-0.5 flex-shrink-0" />
                      <p className="text-white/80 text-xs leading-relaxed font-sans whitespace-pre-wrap selection:bg-[#e09e9f]/30">
                        {msg.message}
                      </p>
                    </div>

                    {/* DYNAMIC REPLY ACTION WORKSPACE */}
                    {isReplyingThis && (
                      <form onSubmit={(e) => handleSendReply(e, msg)} className="space-y-3 pt-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase font-mono tracking-wider text-[#e09e9f] flex items-center gap-1.5">
                            <FiCornerUpLeft /> Outbound Channel Broadcast
                          </span>
                          <button type="button" onClick={cancelReplyWorkspace} className="text-white/30 hover:text-white p-1">
                            <FiX className="text-xs" />
                          </button>
                        </div>
                        <div className="relative">
                          <textarea
                            required
                            rows="4"
                            value={replyText}
                            onChange={(e) => setReplyText(e.target.value)}
                            placeholder={`Formulate dynamic reply matrix node for ${msg.name}...`}
                            className="w-full bg-black/60 border border-[#e09e9f]/20 rounded-xl p-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#e09e9f]/60 resize-none font-sans leading-relaxed"
                          />
                        </div>
                        <div className="flex justify-end">
                          <button type="submit" className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#daa4bc] to-[#e09e9f] text-black font-black rounded-lg hover:opacity-95 transition-opacity text-[11px] uppercase tracking-wider shadow-md">
                            <FiSend /> Send Payload Reply
                          </button>
                        </div>
                      </form>
                    )}
                  </div>

                  {/* Bottom Interactive Dashboard Panel Row */}
                  {!isReplyingThis && (
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/[0.04]">
                      <div className="flex items-center gap-3 font-mono text-[10px] text-white/40">
                        <span className="inline-flex items-center gap-1"><FiCalendar /> {new Date(msg.created_at).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                        <span className="text-white/10">|</span>
                        <span className="inline-flex items-center gap-1"><FiClock /> {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button 
                          onClick={() => openReplyWorkspace(msg.id)} 
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/5 border border-white/10 text-white/70 hover:text-white hover:border-[#daa4bc]/40 text-[10px] font-mono transition-all"
                        >
                          <FiCornerUpLeft className="text-[9px]" /> Reply
                        </button>
                        <button 
                          onClick={() => handleDelete(msg.id)}
                          title="Purge row entry permanently from MySQL storage tables"
                          className="p-1.5 rounded bg-rose-500/5 border border-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white transition-all shadow-md"
                        >
                          <FiTrash2 className="text-xs" />
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminMessages;