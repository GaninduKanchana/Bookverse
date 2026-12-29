import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  FiHelpCircle, 
  FiMessageSquare, 
  FiBookOpen, 
  FiArrowLeft, 
  FiSearch, 
  FiChevronDown, 
  FiChevronUp,
  FiPackage,
  FiCreditCard,
  FiShield,
  FiClock,
  FiTerminal,
  FiCpu,
  FiActivity,
  FiRadio
} from "react-icons/fi";

// Structured Knowledge Base Data
const FAQ_DATA = [
  {
    id: "faq-1",
    category: "orders",
    question: "How do I modify or cancel an active order?",
    answer: "Orders can be intercepted and cancelled directly from your account dashboard during the early verification phases. Once an assignment status switches to 'Packed' or 'Handed to Carrier', the pipeline locks securely to protect physical delivery vectors.",
    icon: FiPackage
  },
  {
    id: "faq-2",
    category: "orders",
    question: "Where do I track my delivery routes?",
    answer: "Navigate to your order history cards and click the 'Track Order' node. This syncs a live stream from our delivery database showing the step-by-step courier transit checkpoints, estimated completion times, and carrier IDs.",
    icon: FiClock
  },
  {
    id: "faq-3",
    category: "library",
    question: "How do I download ebooks for offline reading configurations?",
    answer: "Access your digital assets through the Ebook Library panel. Click on any unlocked asset tile and select 'Sync to Terminal Layout'. This caches the entire content file directly into your local database node for uninterrupted offline access.",
    icon: FiBookOpen
  },
  {
    id: "faq-4",
    category: "billing",
    question: "Why is my payment simulation terminal returning an error?",
    answer: "Our sandbox checkout environment strictly requires test vectors configured to standard testing values. Ensure you are using mock token strings, haven't exceeded simulated card balance parameters, and that your client authorization token remains unexpired.",
    icon: FiCreditCard
  },
  {
    id: "faq-5",
    category: "security",
    question: "How do I reset my cryptographic access keys?",
    answer: "If you have been locked out of your profile loop, trigger an authentication verification query at the Login portal. An encryption key token link will be instantly dispatched to your registered email registry matrix.",
    icon: FiShield
  },
  {
    id: "faq-6",
    category: "library",
    question: "What ebook file formats are compatible with the BookVerse terminal?",
    answer: "Our application engine natively interprets and formats EPUB, PDF, and high-density JSON book matrices. The integrated screen-reader component automatically recalibrates font scaling and dark-mode stylesheets for all available variations.",
    icon: FiTerminal
  }
];

function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [expandedFaq, setExpandedFaq] = useState(null);

  const toggleFaq = (id) => {
    setExpandedFaq(expandedFaq === id ? null : id);
  };

  const filteredFaqs = FAQ_DATA.filter((faq) => {
    const matchesSearch = 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#0e0811] text-[#e8e8e8] relative overflow-hidden px-4 md:px-8 py-20 font-sans antialiased pb-32">
      
      {/* ─── VISUAL BACKGROUND ASSETS ─── */}
      {/* Absolute Cyber Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none z-0"></div>
      
      {/* Ambient Radial Mesh Flows */}
      <div className="fixed w-[1200px] h-[1200px] bg-[radial-gradient(circle,rgba(219,165,190,0.15)_0%,transparent,65%)] -top-[400px] -left-[200px] pointer-events-none rounded-full blur-3xl z-0"></div>
      <div className="fixed w-[900px] h-[900px] bg-[radial-gradient(circle,rgba(225,158,158,0.08)_0%,transparent,70%)] -bottom-[300px] -right-[200px] pointer-events-none rounded-full blur-3xl z-0"></div>

      <div className="max-w-5xl mx-auto relative z-10 space-y-10">
        
        {/* Navigation Core */}
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#e19e9e] hover:text-white transition-colors mb-2 group">
          <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Return to System Core
        </Link>

        {/* ─── DYNAMIC HERO HEADER ─── */}
        <div className="relative border border-white/[0.06] bg-gradient-to-b from-[#160f1b]/80 to-[#0e0811]/60 backdrop-blur-3xl rounded-3xl p-8 md:p-12 overflow-hidden shadow-2xl shadow-black/70 group">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#dba5be]/10 to-transparent pointer-events-none rounded-full blur-2xl"></div>
          
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#dba5be]/20 bg-[#dba5be]/5 text-[#dba5be] text-xs font-mono tracking-widest uppercase mb-6 shadow-inner shadow-[#dba5be]/10">
              <FiHelpCircle className="text-sm animate-pulse text-[#e19e9e]" /> Central Telemetry Hub
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black tracking-tight uppercase mb-4 text-white">
              SUPPORT <span className="bg-gradient-to-r from-[#dba5be] via-[#e19e9e] to-[#e8e8e8] bg-clip-text text-transparent">MATRIX</span>
            </h1>
            
            <p className="text-[#e8e8e8]/60 text-sm font-light leading-relaxed mb-8">
              Analyze diagnostic parameters, run network tracking matrices, and isolate client core configuration constraints.
            </p>

            {/* HIGH-END INTERACTIVE SEARCH CORE */}
            <div className="relative w-full group/search">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#dba5be]/30 to-[#e19e9e]/30 rounded-2xl blur opacity-30 group-focus-within/search:opacity-70 transition-opacity duration-500"></div>
              <div className="relative">
                <FiSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-[#e8e8e8]/30 group-focus-within/search:text-[#dba5be] text-xl transition-colors" />
                <input 
                  type="text" 
                  placeholder="Query diagnostics string, error keys, or systemic failure blocks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#0c060f]/90 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-sm font-light text-white placeholder-[#e8e8e8]/20 focus:outline-none focus:border-[#dba5be]/50 transition-all shadow-2xl shadow-black"
                />
              </div>
            </div>

            {/* QUICK MACRO REFRESH LINKS */}
            <div className="flex flex-wrap justify-center gap-2 mt-4 text-[11px] font-mono tracking-wider text-[#e8e8e8]/40">
              <span className="uppercase font-bold text-[#e19e9e]/60">Popular Macros:</span>
              {["#orders", "#offline", "#token-error", "#encryption"].map((macro) => (
                <button 
                  key={macro}
                  onClick={() => setSearchQuery(macro.replace("#", ""))}
                  className="hover:text-white transition-colors underline cursor-pointer"
                >
                  {macro}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ─── LIVE INFRASTRUCTURE METRICS BAR (Fills up visual space) ─── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border border-white/[0.04] bg-white/[0.01] backdrop-blur-xl rounded-2xl p-4 font-mono text-xs text-[#e8e8e8]/50">
          <div className="flex items-center gap-3 px-3 py-2 bg-black/20 rounded-xl border border-white/[0.02]">
            <FiRadio className="text-emerald-400 text-base animate-ping" style={{ animationDuration: '3s' }} />
            <div>
              <div className="text-white text-[10px] uppercase font-bold tracking-widest">API Gateway</div>
              <div className="text-[#e8e8e8]/40 mt-0.5">Latency: <span className="text-emerald-400">14ms (Optimal)</span></div>
            </div>
          </div>
          <div className="flex items-center gap-3 px-3 py-2 bg-black/20 rounded-xl border border-white/[0.02]">
            <FiCpu className="text-[#e19e9e] text-base" />
            <div>
              <div className="text-white text-[10px] uppercase font-bold tracking-widest">Support Nodes</div>
              <div className="text-[#e8e8e8]/40 mt-0.5">Operators: <span className="text-[#e19e9e]">8/8 Active</span></div>
            </div>
          </div>
          <div className="flex items-center gap-3 px-3 py-2 bg-black/20 rounded-xl border border-white/[0.02]">
            <FiActivity className="text-[#dba5be] text-base" />
            <div>
              <div className="text-white text-[10px] uppercase font-bold tracking-widest">Global Status</div>
              <div className="text-[#e8e8e8]/40 mt-0.5">System Ledger: <span className="text-white">Nominal</span></div>
            </div>
          </div>
        </div>

        {/* ─── SPLIT CATEGORY CONTROLS ─── */}
        <div className="flex flex-wrap justify-center gap-2 border-b border-white/[0.06] pb-5">
          {[
            { id: "all", name: "All Matrix Nodes" },
            { id: "orders", name: "Logistic & Transit" },
            { id: "library", name: "Database Libraries" },
            { id: "billing", name: "Simulated Ledger" },
            { id: "security", name: "Cryptographic Keys" }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all border ${
                selectedCategory === cat.id 
                  ? "bg-gradient-to-r from-[#dba5be]/15 to-[#e19e9e]/15 border-[#dba5be] text-[#dba5be] shadow-lg shadow-[#dba5be]/5 scale-[1.02]" 
                  : "bg-white/[0.02] border-white/5 text-[#e8e8e8]/40 hover:text-white hover:bg-white/[0.04]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* ─── DYNAMIC ACCORDION ARRAYS ─── */}
        <div className="space-y-4">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const IconComponent = faq.icon;
              const isExpanded = expandedFaq === faq.id;

              return (
                <div 
                  key={faq.id}
                  className={`bg-gradient-to-b from-white/[0.03] to-white/[0.01] backdrop-blur-3xl border transition-all duration-300 rounded-2xl shadow-xl overflow-hidden group ${
                    isExpanded ? "border-[#dba5be]/40 shadow-black/80 bg-white/[0.05]" : "border-white/[0.05] hover:border-white/[0.12] hover:bg-white/[0.02]"
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none"
                  >
                    <div className="flex items-center gap-4 pr-4">
                      <div className={`p-3 rounded-xl border transition-all duration-300 ${
                        isExpanded 
                          ? "bg-[#dba5be]/10 border-[#dba5be]/40 text-[#dba5be] shadow-inner" 
                          : "bg-[#0c060f] border-white/5 text-[#e8e8e8]/40 group-hover:border-white/10 group-hover:text-white"
                      }`}>
                        <IconComponent className="text-base md:text-lg" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 rounded bg-white/5 border border-white/5 text-[#e8e8e8]/30">
                          {faq.category}
                        </span>
                        <h3 className="text-sm md:text-base font-mono font-bold tracking-wide text-white mt-1">
                          {faq.question}
                        </h3>
                      </div>
                    </div>
                    <div className="text-[#e8e8e8]/30 shrink-0 ml-2">
                      {isExpanded ? <FiChevronUp className="text-xl text-[#dba5be]" /> : <FiChevronDown className="text-xl group-hover:text-white transition-colors" />}
                    </div>
                  </button>

                  <div 
                    className={`transition-all duration-300 ease-in-out overflow-hidden ${
                      isExpanded ? "max-h-[300px] border-t border-white/[0.04]" : "max-h-0"
                    }`}
                  >
                    <div className="p-6 md:p-8 bg-black/30 text-sm font-light text-[#e8e8e8]/70 leading-relaxed relative">
                      <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[#dba5be] to-transparent"></div>
                      {faq.answer}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="border border-dashed border-white/10 rounded-2xl p-16 text-center text-[#e8e8e8]/30 font-mono text-xs uppercase tracking-widest bg-white/[0.01]">
              No diagnostic parameters matched your filter request parameters.
            </div>
          )}
        </div>

        {/* ─── PREMIUM TARGET GMAIL INTERACTION DISPATCHER ─── */}
        <div className="relative border border-[#dba5be]/20 bg-gradient-to-b from-[#1c101a]/60 to-[#0e0811]/60 backdrop-blur-3xl rounded-3xl p-8 md:p-10 text-center max-w-2xl mx-auto shadow-2xl shadow-black group overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-[#e19e9e]/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="relative z-10 space-y-4">
            <div className="p-3.5 bg-[#dba5be]/5 rounded-2xl w-fit mx-auto text-[#dba5be] text-2xl border border-[#dba5be]/20 shadow-lg shadow-black/40">
              <FiMessageSquare />
            </div>
            
            <div className="space-y-1.5">
              <h4 className="text-lg font-mono font-black uppercase text-white tracking-wider">Still experiencing latency loops?</h4>
              <p className="text-xs text-[#e8e8e8]/50 max-w-sm mx-auto font-light leading-relaxed">
                Initialize an explicit support request ticket. This forces open Google Gmail Web Compose in a secure external matrix window.
              </p>
            </div>

            <div className="pt-2">
              <a 
                href="https://mail.google.com/mail/?view=cm&fs=1&to=support@bookverse.com&su=BookVerse+Support+Ticket+Request&body=System+Diagnostic+Data%3A+Code+2026.A%0D%0A%0D%0APlease+enter+your+issue+below%3A%0D%0A"
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-white to-[#f4f4f4] text-black font-mono font-black text-xs uppercase tracking-widest rounded-xl hover:shadow-xl hover:shadow-[#dba5be]/5 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                Dispatch Ticket to Gmail
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default HelpCenter;