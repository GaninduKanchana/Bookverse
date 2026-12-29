import { Link } from "react-router-dom";
import {
  FiTarget,
  FiGlobe,
  FiBookOpen,
  FiZap,
  FiLock,
  FiSearch,
  FiShoppingCart,
  FiCheckCircle,
  FiBarChart2,
  FiUsers,
  FiHeadphones,
  FiLayers,
  FiArrowRight,
  FiCalendar,
  FiCpu,
  FiAward,
} from "react-icons/fi";

function About() {
  return (
    /* GRADIENT CANVAS BACKGROUND SYSTEM */
    <div className="min-h-screen bg-[#0e0811] text-[#e8e8e8] relative overflow-hidden pb-32">
      
      {/* Primary Dynamic Mesh Blends using your exact hex color parameters */}
      <div className="absolute w-[900px] h-[900px] bg-[radial-gradient(circle,rgba(219,165,190,0.15)_0%,transparent_70%)] -top-96 -left-48 pointer-events-none rounded-full blur-2xl"></div>
      <div className="absolute w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(225,158,158,0.12)_0%,transparent_75%)] top-[20%] -right-32 pointer-events-none rounded-full blur-3xl"></div>
      <div className="absolute w-[900px] h-[900px] bg-[radial-gradient(circle,rgba(232,232,232,0.04)_0%,transparent_60%)] bottom-12 left-1/4 pointer-events-none rounded-full blur-2xl"></div>

      {/* LUXURY HERO HEADER AREA */}
      <div className="relative border border-white/[0.04] bg-gradient-to-b from-[#140d18]/70 to-[#0e0811]/40 backdrop-blur-2xl rounded-3xl p-8 md:p-20 max-w-6xl mx-auto mt-16 mb-16 overflow-hidden text-center flex flex-col items-center shadow-2xl shadow-black/50">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(225,158,158,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-80"></div>
        
        {/* Micro Pill Layout Header */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#dba5be]/30 bg-[#dba5be]/5 text-[#dba5be] text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
          <FiLayers className="text-xs text-[#e19e9e]" /> Operational Framework Context
        </div>

        <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4 text-white">
          ABOUT{" "}
          <span className="bg-gradient-to-r from-[#dba5be] via-[#e19e9e] to-[#e8e8e8] bg-clip-text text-transparent bg-[length:200%_auto]">
            BOOKVERSE
          </span>
        </h1>

        <p className="text-[#e8e8e8]/70 text-base md:text-xl font-light max-w-3xl leading-relaxed tracking-wide px-4">
          BookVerse is a modern digital bookstore architecture optimized for readers demanding 
          instant repository access to thousands of volumes across every operational genre. 
          We believe knowledge distribution should be direct, clean, and seamlessly integrated.
        </p>
      </div>

      {/* CORPORATE HISTORICAL TIMELINE SECTION */}
      <div className="max-w-6xl mx-auto px-6 mb-24 relative z-10">
        <h2 className="text-3xl font-black text-center mb-12 uppercase tracking-tight text-white">
          Our <span className="bg-gradient-to-r from-[#dba5be] to-[#e19e9e] bg-clip-text text-transparent">Genesis & Roadmap</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-white/5 bg-white/[0.02] backdrop-blur-md rounded-2xl p-6 relative overflow-hidden hover:border-[#e19e9e]/20 transition-colors duration-300">
            <div className="text-xs font-mono text-[#e19e9e] mb-2 flex items-center gap-2 font-bold">
              <FiCalendar /> Q1 2026
            </div>
            <h3 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">The Founding</h3>
            <p className="text-[#e8e8e8]/60 text-sm font-light leading-relaxed">
              BookVerse was officially founded in 2026 with a core objective: to build a high-performance digital alternative to traditional, slow online distribution platforms.
            </p>
          </div>

          <div className="border border-white/5 bg-white/[0.02] backdrop-blur-md rounded-2xl p-6 relative overflow-hidden hover:border-[#dba5be]/20 transition-colors duration-300">
            <div className="text-xs font-mono text-[#dba5be] mb-2 flex items-center gap-2 font-bold">
              <FiCpu /> Q3 2026
            </div>
            <h3 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">Pipeline Integration</h3>
            <p className="text-[#e8e8e8]/60 text-sm font-light leading-relaxed">
              Successfully engineered our relational search indices and local caching layers, scaling file sync down to sub-second processing thresholds.
            </p>
          </div>

          <div className="border border-white/5 bg-white/[0.02] backdrop-blur-md rounded-2xl p-6 relative overflow-hidden hover:border-white/10 transition-colors duration-300">
            <div className="text-xs font-mono text-[#e8e8e8]/80 mb-2 flex items-center gap-2 font-bold">
              <FiAward className="text-[#e19e9e]" /> Global Horizon
            </div>
            <h3 className="text-lg font-bold text-white mb-2 uppercase tracking-wide">Universal Delivery</h3>
            <p className="text-[#e8e8e8]/60 text-sm font-light leading-relaxed">
              Expanded logistics routing to support localized payment structures, fast-tracking print book delivery timelines across expanded regions.
            </p>
          </div>
        </div>
      </div>

      {/* CORE MISSION / VISION CONTAINER DUO */}
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 mb-24 relative z-10">
        
        <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-[#dba5be]/30 hover:shadow-xl hover:shadow-[#dba5be]/5">
          <div>
            <h2 className="text-2xl font-black text-white group-hover:text-[#dba5be] transition-colors duration-300 mb-4 flex items-center gap-3 uppercase tracking-tight">
              <FiTarget className="text-[#dba5be]" /> Our Mission
            </h2>
            <p className="text-[#e8e8e8]/60 leading-relaxed font-light text-base">
              To make high-end literary assets universally accessible to any user terminal, anywhere, at any given moment. We purposefully collapse the friction between global readers and critical knowledge systems by deployment of optimized client interfaces.
            </p>
          </div>
        </div>

        <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-[#e19e9e]/30 hover:shadow-xl hover:shadow-[#e19e9e]/5">
          <div>
            <h2 className="text-2xl font-black text-white group-hover:text-[#e19e9e] transition-colors duration-300 mb-4 flex items-center gap-3 uppercase tracking-tight">
              <FiGlobe className="text-[#e19e9e]" /> Our Vision
            </h2>
            <p className="text-[#e8e8e8]/60 leading-relaxed font-light text-base">
              To continuously engineer a premier cross-border catalog deployment platform where query searches resolve to checkout pipelines within a single automated workflow, effectively backing students, developers, and global learners.
            </p>
          </div>
        </div>

      </div>

      {/* CORE VALUE PROPOSITIONS TRICOLUMN GRID */}
      <div className="max-w-6xl mx-auto px-6 mb-24 relative z-10">
        <h2 className="text-3xl font-black text-center mb-12 uppercase tracking-tight text-white">
          Why Choose <span className="bg-gradient-to-r from-[#e19e9e] to-[#dba5be] bg-clip-text text-transparent">BookVerse?</span>
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          
          <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur-md hover:bg-white/[0.05] hover:border-white/10 transition-all duration-300">
            <h3 className="text-[#dba5be] font-bold text-lg mb-3 flex items-center gap-2 uppercase tracking-wide">
              <FiBookOpen className="text-sm" /> Huge Library
            </h3>
            <p className="text-[#e8e8e8]/60 text-sm leading-relaxed font-light">
              Thousands of titles index-mapped directly across adaptive domains, covering academic documentation, technical frameworks, and immersive fiction.
            </p>
          </div>

          <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur-md hover:bg-white/[0.05] hover:border-white/10 transition-all duration-300">
            <h3 className="text-[#e19e9e] font-bold text-lg mb-3 flex items-center gap-2 uppercase tracking-wide">
              <FiZap className="text-sm" /> Instant Access
            </h3>
            <p className="text-[#e8e8e8]/60 text-sm leading-relaxed font-light">
              Instantly track down, parse, and verify catalog entries with zero lag, driven by an optimized frontend engine pipeline design.
            </p>
          </div>

          <div className="rounded-2xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur-md hover:bg-white/[0.05] hover:border-white/10 transition-all duration-300">
            <h3 className="text-[#e8e8e8] font-bold text-lg mb-3 flex items-center gap-2 uppercase tracking-wide">
              <FiLock className="text-sm text-[#dba5be]" /> Secure System
            </h3>
            <p className="text-[#e8e8e8]/60 text-sm leading-relaxed font-light">
              State-of-the-art tokenized cryptographic authentication paired with secure operational checkout frameworks to safeguard digital transactions.
            </p>
          </div>

        </div>
      </div>

      {/* PIPELINE LOGISTICS TRACK ("HOW IT WORKS") */}
      <div className="max-w-4xl mx-auto px-6 mb-24 relative z-10">
        <h2 className="text-3xl font-black text-center mb-12 uppercase tracking-tight text-white">
          System <span className="text-[#dba5be]">Architecture Overview</span>
        </h2>

        <div className="relative border-l border-white/5 ml-4 pl-6 md:pl-10 space-y-8">
          
          <div className="relative group">
            <div className="absolute -left-[35px] md:-left-[51px] top-0 w-6 h-6 rounded-full bg-[#0e0811] border-2 border-[#dba5be] flex items-center justify-center text-[10px] text-[#dba5be] font-bold group-hover:bg-[#dba5be] group-hover:text-black transition-colors duration-300 shadow-md">
              1
            </div>
            <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-6 hover:border-[#dba5be]/20 transition-all duration-300 backdrop-blur-md">
              <h3 className="font-bold text-lg text-white flex items-center gap-2 uppercase tracking-wide">
                <FiSearch className="text-[#dba5be]" /> Browse System Repositories
              </h3>
              <p className="text-[#e8e8e8]/60 text-sm mt-2 font-light leading-relaxed">
                Filter and parse comprehensive arrays by executing structural keyword parameter calls matching localized records.
              </p>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -left-[35px] md:-left-[51px] top-0 w-6 h-6 rounded-full bg-[#0e0811] border-2 border-[#e19e9e] flex items-center justify-center text-[10px] text-[#e19e9e] font-bold group-hover:bg-[#e19e9e] group-hover:text-black transition-colors duration-300 shadow-md">
              2
            </div>
            <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-6 hover:border-[#e19e9e]/20 transition-all duration-300 backdrop-blur-md">
              <h3 className="font-bold text-lg text-white flex items-center gap-2 uppercase tracking-wide">
                <FiShoppingCart className="text-[#e19e9e]" /> Stage Procurement Cart
              </h3>
              <p className="text-[#e8e8e8]/60 text-sm mt-2 font-light leading-relaxed">
                Consolidate your targeted payload entries into a real-time reactive global checkout cache storage object.
              </p>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -left-[35px] md:-left-[51px] top-0 w-6 h-6 rounded-full bg-[#0e0811] border-2 border-[#e8e8e8]/40 flex items-center justify-center text-[10px] text-white font-bold group-hover:bg-white group-hover:text-black transition-colors duration-300 shadow-md">
              3
            </div>
            <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-all duration-300 backdrop-blur-md">
              <h3 className="font-bold text-lg text-white flex items-center gap-2 uppercase tracking-wide">
                <FiCheckCircle className="text-emerald-400" /> Execute Pipeline Checkout
              </h3>
              <p className="text-[#e8e8e8]/60 text-sm mt-2 font-light leading-relaxed">
                Authorize safe transaction handshakes and stream down data or deploy physical asset transit immediately.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* METRIC CORE TELEMETRY TRACKERS */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-3 gap-4 text-center mb-28 relative z-10">
        
        <div className="bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 p-6 rounded-2xl backdrop-blur-md shadow-lg">
          <h3 className="text-3xl font-black text-[#dba5be] flex justify-center items-center gap-2 tracking-tight">
            <FiBarChart2 className="text-xl" /> 10K+
          </h3>
          <p className="text-[#e8e8e8]/40 text-xs uppercase tracking-widest font-mono mt-2">Active Indexes</p>
        </div>

        <div className="bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 p-6 rounded-2xl backdrop-blur-md shadow-lg">
          <h3 className="text-3xl font-black text-[#e19e9e] flex justify-center items-center gap-2 tracking-tight">
            <FiUsers className="text-xl" /> 5K+
          </h3>
          <p className="text-[#e8e8e8]/40 text-xs uppercase tracking-widest font-mono mt-2">Active Sessions</p>
        </div>

        <div className="bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 p-6 rounded-2xl backdrop-blur-md shadow-lg col-span-2 md:col-span-1">
          <h3 className="text-3xl font-black text-[#e8e8e8] flex justify-center items-center gap-2 tracking-tight">
            <FiHeadphones className="text-xl text-[#dba5be]" /> 24/7
          </h3>
          <p className="text-[#e8e8e8]/40 text-xs uppercase tracking-widest font-mono mt-2">Uptime Support</p>
        </div>

      </div>

      {/* CALL TO ACTION FRAMEWORK ELEMENT */}
      <div className="text-center pb-12 relative z-10">
        <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-6 uppercase tracking-tight">
          Ready to initialize your reading journey?
        </h2>

        <Link
          to="/books"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-[#dba5be] via-[#e19e9e] to-[#e8e8e8] text-black px-8 py-4 rounded-xl font-bold hover:scale-105 transition-all duration-300 shadow-xl shadow-[#e19e9e]/20 uppercase tracking-wider text-sm bg-[length:150%_auto] hover:bg-right"
        >
          Access Data Catalog <FiArrowRight className="text-sm" />
        </Link>
      </div>

    </div>
  );
}

export default About;