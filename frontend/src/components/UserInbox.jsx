import React, { useState, useEffect } from "react";
import { 
  FiMail, FiCalendar, FiClock, FiInbox, 
  FiAlertOctagon, FiActivity, FiMessageSquare, 
  FiCheckCircle, FiCpu, FiCornerDownRight, FiCornerDownLeft
} from "react-icons/fi";

const UserInbox = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUserMessages = async () => {
      const savedUserStr = localStorage.getItem("user");
      let token = null;

      if (savedUserStr) {
        try {
          const parsedUser = JSON.parse(savedUserStr);
          token = parsedUser.token;
        } catch (jsonErr) {
          console.error("Error parsing user object from localStorage:", jsonErr);
        }
      }

      if (!token) {
        token = localStorage.getItem("token");
      }

      if (!token) {
        setError("You must be logged in to access your secure support communications network.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch("http://localhost:5000/api/user/messages", {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        });

        if (!response.ok) {
          throw new Error(`Server connection faulted. Status: ${response.status}. Manifest unretrievable.`);
        }

        const data = await response.json();
        setMessages(data);
      } catch (err) {
        console.error("Inbox fetch error:", err);
        setError(err.message || "An unexpected error disrupted the communication link.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserMessages();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#09050d] text-[#e3dfeb] flex flex-col items-center justify-center gap-4 font-sans antialiased">
        <div className="w-12 h-12 border-4 border-[#e09e9f]/20 border-t-[#e09e9f] rounded-full animate-spin"></div>
        <div className="text-center font-mono text-xs tracking-wider text-white/40 animate-pulse">
          TUNING SECURE SUPPORT STREAM PIPELINE...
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
          <h3 className="text-sm font-bold tracking-wider uppercase text-white mb-2">Access Unauthorized</h3>
          <div className="bg-black/50 border border-white/[0.05] px-4 py-3 rounded-xl font-mono text-[11px] text-red-400 break-all">
            {error}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09050d] text-[#e3dfeb] font-sans antialiased relative overflow-hidden pb-24">
      {/* Ambient Cyber-Purple Design Glow Meshes matching AdminMessages */}
      <div className="absolute w-[800px] h-[800px] bg-[#daa4bc]/5 blur-[160px] -top-96 -right-40 pointer-events-none rounded-full"></div>
      <div className="absolute w-[600px] h-[600px] bg-[#e09e9f]/5 blur-[140px] bottom-20 -left-60 pointer-events-none rounded-full"></div>

      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 relative z-10 space-y-8">
        
        {/* REFINED SYSTEM MONITOR HEADER */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 bg-[#110b16]/70 border border-white/[0.04] backdrop-blur-2xl rounded-2xl shadow-2xl">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border border-[#e09e9f]/30 bg-[#e09e9f]/5 text-[#e09e9f] text-[11px] font-mono tracking-wider uppercase mb-2">
              <FiCpu className="text-xs" /> Secure Terminal Link
            </div>
            <h1 className="text-2xl font-black uppercase tracking-tight text-white">
              BOOKVERSE <span className="bg-gradient-to-r from-[#daa4bc] to-[#e09e9f] bg-clip-text text-transparent">SUPPORT INBOX</span>
            </h1>
          </div>

          <div className="bg-black/40 px-4 py-2.5 rounded-xl border border-white/[0.05] font-mono text-right hidden sm:block">
            <span className="block text-[9px] text-white/40 uppercase tracking-wider">Active Inquiries</span>
            <span className="text-md font-bold text-white font-mono">{messages.length} Registered</span>
          </div>
        </div>

        {/* SYSTEM SUMMARY METRIC ROW */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#110b16]/40 border border-white/[0.03] rounded-xl p-5 flex items-center justify-between hover:border-[#daa4bc]/10 transition-all duration-300">
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-wider text-white/40 mb-1">Resolved Matrix</span>
              <span className="text-sm font-bold text-emerald-400 font-mono block">
                {messages.filter(m => m.status === 'replied').length} Transmissions Checked
              </span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/[0.05]">
              <FiCheckCircle className="text-emerald-400 text-sm" />
            </div>
          </div>

          <div className="bg-[#110b16]/40 border border-white/[0.03] rounded-xl p-5 flex items-center justify-between hover:border-[#daa4bc]/10 transition-all duration-300">
            <div>
              <span className="block text-[10px] font-mono uppercase tracking-wider text-white/40 mb-1">Channel Health</span>
              <span className="text-sm font-bold text-[#e09e9f] font-mono block">Operational Sync</span>
            </div>
            <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center border border-white/[0.05]">
              <FiActivity className="text-[#e09e9f] text-sm animate-pulse" />
            </div>
          </div>
        </div>

        {/* DETAILED MONITOR LOGS STREAM CONTAINER */}
        <div className="bg-[#110b16]/40 border border-white/[0.04] rounded-xl p-6 shadow-md backdrop-blur-xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-white/[0.04]">
            <span className="text-xs uppercase font-mono tracking-wider text-[#e09e9f] flex items-center gap-1.5">
              <FiInbox className="text-sm" /> Communications Manifest
            </span>
            <span className="font-mono text-[9px] bg-white/5 px-2 py-0.5 rounded text-white/30">
              SECURE_LINK // USER_VIEW
            </span>
          </div>

          {/* MESSAGING LOGS DISPATCH LOOP */}
          {messages.length === 0 ? (
            <div className="text-center py-16 border border-dashed border-white/[0.05] rounded-xl text-white/30 text-xs font-mono flex flex-col items-center justify-center gap-2 bg-black/20 max-w-xl mx-auto">
              <FiInbox className="text-[#e09e9f] text-3xl mb-1 opacity-50" />
              <span className="font-bold text-white uppercase tracking-wider text-[11px]">No Support Pipelines Found</span>
              <span className="text-white/40 max-w-xs leading-relaxed px-6 text-center text-[11px]">
                You haven't dispatched any contact requests or technical support tickets to our database yet.
              </span>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((msg) => {
                const isReplied = msg.status === "replied";
                return (
                  <div 
                    key={msg.id} 
                    className={`bg-black/30 border rounded-xl p-5 md:p-6 space-y-4 transition-all duration-300 shadow-lg relative ${
                      isReplied ? "border-white/[0.04] hover:border-[#daa4bc]/20" : "border-[#e09e9f]/20 bg-[#110b16]/60"
                    }`}
                  >
                    {/* Header Meta Elements */}
                    <div className="flex items-center justify-between border-b border-white/[0.03] pb-3">
                      <div className="flex items-center gap-3 font-mono text-[10px] text-white/40">
                        <span className="inline-flex items-center gap-1"><FiCalendar /> {new Date(msg.created_at).toLocaleDateString()}</span>
                        <span className="text-white/10">|</span>
                        <span className="inline-flex items-center gap-1"><FiClock /> {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>

                      <span 
                        className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${
                          isReplied 
                            ? "bg-emerald-500/5 border-emerald-500/20 text-emerald-400" 
                            : "bg-amber-500/5 border-amber-500/20 text-amber-400 animate-pulse"
                        }`}
                      >
                        {msg.status}
                      </span>
                    </div>

                    {/* Outgoing Message block */}
                    <div className="space-y-2">
                      <span className="text-[10px] uppercase font-mono tracking-wider text-white/40 flex items-center gap-1.5">
                        <FiCornerDownLeft className="text-xs text-[#daa4bc]" /> Your Dispatched Inquiry
                      </span>
                      <p className="bg-black/40 text-white/80 text-xs leading-relaxed font-sans p-4 rounded-xl border border-white/[0.04] whitespace-pre-wrap select-text selection:bg-[#daa4bc]/20">
                        {msg.message}
                      </p>
                    </div>

                    {/* Admin Incoming Reply Block */}
                    {msg.reply ? (
                      <div className="space-y-2 pt-1">
                        <span className="text-[10px] uppercase font-mono tracking-wider text-emerald-400 flex items-center gap-1.5">
                          <FiMessageSquare className="text-xs" /> Response From BookVerse Admin
                        </span>
                        <div className="bg-[#15101a]/90 text-white/90 text-xs leading-relaxed font-sans p-4 rounded-xl border border-emerald-500/10 relative shadow-inner">
                          <FiCornerDownRight className="absolute left-4 top-4 text-emerald-500/30 text-base hidden sm:block" />
                          <p className="sm:pl-6 whitespace-pre-wrap select-text selection:bg-emerald-500/20">
                            {msg.reply}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-black/40 rounded-xl p-3 border border-dashed border-white/[0.03] text-center">
                        <p className="text-[11px] font-mono text-white/30 italic">
                          📡 Connection established. System administrators are evaluating your inquiry data node...
                        </p>
                      </div>
                    )}

                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default UserInbox;