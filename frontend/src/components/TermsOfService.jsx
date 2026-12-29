import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  FiFileText, 
  FiCheckCircle, 
  FiAlertTriangle, 
  FiActivity, 
  FiArrowLeft, 
  FiUser, 
  FiLock, 
  FiDollarSign, 
  FiBookOpen, 
  FiTerminal, 
  FiAlertCircle,
  FiCpu,
  FiSliders,
  FiShieldAlert
} from "react-icons/fi";

function TermsOfService() {
  const [activeSection, setActiveSection] = useState("sec-1");

  const scrollIntoView = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <div className="min-h-screen bg-[#09040a] text-[#e8e8e8] relative overflow-hidden px-4 md:px-8 py-16 font-sans antialiased pb-32">
      
      {/* ─── TECHNICAL VISUAL BACKDROP ─── */}
      {/* Precision Digital Grid Mapping */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none z-0"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff01_8px,transparent_8px),linear-gradient(to_bottom,#ffffff01_8px,transparent_8px)] bg-[size:128px_128px] pointer-events-none z-0"></div>

      {/* Cybernetic High-Intensity Glow Arrays */}
      <div className="fixed w-[1200px] h-[1200px] bg-[radial-gradient(circle,rgba(219,165,190,0.14)_0%,transparent,60%)] -top-[500px] -left-[300px] pointer-events-none rounded-full blur-3xl z-0"></div>
      <div className="fixed w-[1000px] h-[1000px] bg-[radial-gradient(circle,rgba(225,158,158,0.07)_0%,transparent,65%)] -bottom-[400px] -right-[300px] pointer-events-none rounded-full blur-3xl z-0"></div>

      {/* Main Structural Container */}
      <div className="max-w-7xl mx-auto relative z-10 space-y-8">
        
        {/* Navigation Core */}
        <Link to="/" className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-[#e19e9e] hover:text-white transition-colors mb-2 group">
          <FiArrowLeft className="group-hover:-translate-x-1 transition-transform" /> [ ESCAPE_DECOUPLE_ROUTE ]
        </Link>

        {/* ─── COMMAND SYSTEM HERO HEADER ─── */}
        <div className="relative border border-white/[0.06] bg-gradient-to-b from-[#120a16]/90 to-[#09040a]/80 backdrop-blur-3xl rounded-3xl p-8 md:p-12 overflow-hidden shadow-2xl shadow-black/80">
          {/* Asymmetric design corners */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#dba5be]/40"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#e19e9e]/30"></div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-[#dba5be]/20 bg-[#dba5be]/5 text-[#dba5be] text-xs font-mono tracking-widest uppercase shadow-inner shadow-[#dba5be]/10">
                <FiFileText className="text-sm text-[#e19e9e] dynamic-pulse" /> SYSTEM REGISTRY FRAMEWORK // LEGAL_V2
              </div>
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-white leading-none">
                TERMS OF <span className="bg-gradient-to-r from-[#dba5be] via-[#e19e9e] to-[#f4f4f4] bg-clip-text text-transparent">SERVICE</span>
              </h1>
              <p className="text-[#e8e8e8]/60 text-sm font-light leading-relaxed">
                Welcome to BookVerse. By registering an account profile, provisioning digital media pipelines, or consuming platform infrastructure, you mandate compliance with the structural protocols itemized below.
              </p>
            </div>
            
            <div className="flex flex-row md:flex-col items-end gap-2 font-mono text-right shrink-0">
              <div className="bg-white/5 border border-white/5 px-4 py-2 rounded-xl text-left md:text-right min-w-[180px]">
                <div className="text-[10px] uppercase text-[#e8e8e8]/40 font-bold tracking-wider">SYSTEM PROTOCOL CODE</div>
                <div className="text-xs text-[#e19e9e] font-bold mt-0.5 flex items-center gap-1.5 justify-end">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                  CORE_RUN.2026.A
                </div>
              </div>
              <div className="bg-white/5 border border-white/5 px-4 py-2 rounded-xl text-left md:text-right min-w-[180px]">
                <div className="text-[10px] uppercase text-[#e8e8e8]/40 font-bold tracking-wider">COMPLIANCE ENGINE</div>
                <div className="text-xs text-white font-bold mt-0.5">VERIFIED // CLOUD_STABLE</div>
              </div>
            </div>
          </div>
        </div>

        {/* ─── SYSTEM ARCHITECTURE DUAL-COLUMN LAYOUT ─── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SIDEBAR: STICKY METRIC TELEMETRY INDEX */}
          <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-8 hidden lg:block z-20">
            <div className="border border-white/[0.04] bg-[#100914]/60 backdrop-blur-2xl rounded-2xl p-5 space-y-6 shadow-xl">
              <div className="flex items-center gap-2 text-white font-mono text-xs uppercase font-black tracking-widest border-b border-white/10 pb-3">
                <FiTerminal className="text-[#dba5be]" /> ARCHITECTURE INDEX
              </div>

              {/* Navigation Anchors mapped as interactive code arrays */}
              <div className="space-y-2 font-mono text-xs">
                {[
                  { id: "sec-1", num: "01", label: "ACCOUNT PROFILE INTEGRITY", icon: FiUser },
                  { id: "sec-2", num: "02", label: "PROHIBITED PIPELINE USE", icon: FiActivity },
                  { id: "sec-3", num: "03", label: "VALUATION & SANDBOXES", icon: FiDollarSign },
                  { id: "sec-4", num: "04", label: "INTELLECTUAL RIGHTS ASSETS", icon: FiBookOpen },
                  { id: "sec-5", num: "05", label: "LIABILITY BOUNDARY LIMITS", icon: FiAlertTriangle },
                  { id: "sec-6", num: "06", label: "TERMINATION PROTOCOLS", icon: FiAlertCircle },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollIntoView(item.id)}
                      className={`w-full text-left flex items-center justify-between p-3 rounded-xl border transition-all duration-300 ${
                        activeSection === item.id 
                          ? "bg-[#dba5be]/10 border-[#dba5be]/40 text-[#dba5be] shadow-inner font-bold translate-x-1" 
                          : "bg-black/30 border-white/5 text-[#e8e8e8]/40 hover:text-white hover:bg-white/[0.02]"
                      }`}
                    >
                      <div className="flex items-center gap-3 truncate">
                        <Icon className="text-sm shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </div>
                      <span className="text-[10px] opacity-60 ml-2">[{item.num}]</span>
                    </button>
                  );
                })}
              </div>

              <div className="border-t border-white/5 pt-4 space-y-3">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase text-[#e8e8e8]/30">
                  <span>SLA Operational Sync</span>
                  <span className="text-white font-bold">99.99% UPSTREAM</span>
                </div>
                <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-[#dba5be] to-[#e19e9e] h-full w-[100%]"></div>
                </div>
                
                <div className="flex items-center justify-between font-mono text-[10px] uppercase text-[#e8e8e8]/30 pt-1">
                  <span>Enforcement Mechanism</span>
                  <span className="text-[#e19e9e] font-bold">AUTOMATED_BAN</span>
                </div>
              </div>
            </div>

            {/* Micro Live Sandbox Stats */}
            <div className="border border-white/[0.03] bg-gradient-to-r from-white/[0.02] to-transparent rounded-xl p-4 font-mono text-[10px] text-[#e8e8e8]/40 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <FiCpu className="text-[#e19e9e] animate-spin" style={{ animationDuration: '6s' }} />
                <span>ISOLATION BOUNDS:</span>
              </div>
              <span className="text-white bg-white/5 px-2 py-0.5 rounded border border-white/5 font-bold">STRICT_CONTAINMENT</span>
            </div>
          </div>

          {/* RIGHT COLUMN: HIGH-DENSITY DOCUMENTATION BLOCKS */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* 1. Account Integrity */}
            <div 
              id="sec-1"
              onMouseEnter={() => setActiveSection("sec-1")}
              className={`bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-3xl border rounded-3xl p-6 md:p-8 shadow-xl transition-all duration-300 relative ${
                activeSection === "sec-1" ? "border-[#dba5be]/40 shadow-black/60 bg-white/[0.05]" : "border-white/[0.05]"
              }`}
            >
              <div className="absolute top-4 right-4 font-mono text-xs text-[#e8e8e8]/20 select-none">NODE_SYS_01 // ACCESS</div>
              <h2 className="text-xl font-mono font-black text-white uppercase tracking-wider flex items-center gap-3 mb-4">
                <FiUser className="text-[#dba5be]" /> 1. User Account Integrity
              </h2>
              <p className="text-[#e8e8e8]/70 text-sm leading-relaxed font-light mb-6">
                When generating a unique identifier profile within the BookVerse core hub, you declare that all credential parameters (including email registries, verification tokens, and profile payloads) are perfectly authentic and directly under your exclusive monitoring.
              </p>
              
              {/* Internal Dynamic Warning Frame */}
              <div className="bg-black/40 p-5 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-white/10 transition-colors">
                <div className="absolute top-0 right-0 px-2 py-0.5 bg-white/5 font-mono text-[8px] tracking-widest text-[#e19e9e] border-l border-b border-white/5">CIPHER_SEC_01</div>
                <div className="flex items-center gap-2 text-[#e19e9e] text-xs font-mono uppercase tracking-wider mb-2.5 font-black">
                  <FiLock className="text-sm" /> Credential Security Responsibility
                </div>
                <p className="text-[#e8e8e8]/50 text-xs font-light leading-relaxed">
                  You are solely and entirely accountable for preserving the absolute confidentiality of active runtime keys and passwords. Leaked access points stemming from local client system vulnerabilities, shared terminal inputs, or device exploit trees will initiate immediate operational termination protocol blocks.
                </p>
              </div>
            </div>

            {/* 2. Pipeline Abuse */}
            <div 
              id="sec-2"
              onMouseEnter={() => setActiveSection("sec-2")}
              className={`bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-3xl border rounded-3xl p-6 md:p-8 shadow-xl transition-all duration-300 relative ${
                activeSection === "sec-2" ? "border-[#dba5be]/40 shadow-black/60 bg-white/[0.05]" : "border-white/[0.05]"
              }`}
            >
              <div className="absolute top-4 right-4 font-mono text-xs text-[#e8e8e8]/20 select-none">NODE_SYS_02 // ABUSE_BLOCK</div>
              <h2 className="text-xl font-mono font-black text-white uppercase tracking-wider flex items-center gap-3 mb-4">
                <FiActivity className="text-[#e19e9e]" /> 2. Service Pipeline & Prohibited Activities
              </h2>
              <p className="text-[#e8e8e8]/70 text-sm leading-relaxed font-light mb-6">
                Consumers are strictly required to interface naturally with our frontend application layers. Any automated logic intentionally degrading database network structures or maximizing processing latency limits is fundamentally banned.
              </p>
              
              {/* Technical Split Vectors */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-black/40 border border-white/5 rounded-2xl relative">
                  <div className="absolute top-2 right-3 font-mono text-[9px] text-white/25">[ SCRAPE_BAN ]</div>
                  <span className="text-[#e19e9e] text-sm font-mono block mb-2 font-bold">✕ Extraction Vectors</span>
                  <p className="text-[#e8e8e8]/50 text-xs font-light leading-relaxed">
                    Deploying automatic bots, synthetic scraping engines, or custom curl injections to extract proprietary ebook data arrays or structural catalog indexing.
                  </p>
                </div>
                <div className="p-4 bg-black/40 border border-white/5 rounded-2xl relative">
                  <div className="absolute top-2 right-3 font-mono text-[9px] text-white/25">[ FLOOD_BAN ]</div>
                  <span className="text-[#e19e9e] text-sm font-mono block mb-2 font-bold">✕ Transaction Flooding</span>
                  <p className="text-[#e8e8e8]/50 text-xs font-light leading-relaxed">
                    Bombarding transactional pipeline APIs with mechanical micro-signals designed to stall system processing loops or modify checkout priority arrays.
                  </p>
                </div>
              </div>
            </div>

            {/* 3. Valuation & Sandboxes */}
            <div 
              id="sec-3"
              onMouseEnter={() => setActiveSection("sec-3")}
              className={`bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-3xl border rounded-3xl p-6 md:p-8 shadow-xl transition-all duration-300 relative ${
                activeSection === "sec-3" ? "border-[#dba5be]/40 shadow-black/60 bg-white/[0.05]" : "border-white/[0.05]"
              }`}
            >
              <div className="absolute top-4 right-4 font-mono text-xs text-[#e8e8e8]/20 select-none">NODE_SYS_03 // LEDGER</div>
              <h2 className="text-xl font-mono font-black text-white uppercase tracking-wider flex items-center gap-3 mb-4">
                <FiDollarSign className="text-[#dba5be]" /> 3. Purchasing, Pricing & Simulated Payments
              </h2>
              <p className="text-[#e8e8e8]/70 text-sm leading-relaxed font-light mb-6">
                BookVerse states literal system metrics regarding product checkouts, recurring premium tiers, and library memberships. We preserve the uninhibited right to correct database pricing errors before financial execution flows finish processing.
              </p>
              
              {/* Specialized Technical Sandbox Callout */}
              <div className="relative overflow-hidden border border-[#e19e9e]/30 bg-gradient-to-r from-[#dba5be]/10 to-[#e19e9e]/5 rounded-2xl p-5 shadow-inner">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#e19e9e]/5 rounded-full blur-xl pointer-events-none"></div>
                <div className="flex items-start gap-4">
                  <div className="bg-[#09040a] p-3 rounded-xl border border-white/10 text-[#dba5be] shrink-0 shadow-lg shadow-black/50">
                    <FiTerminal className="text-xl animate-pulse" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-white text-xs font-mono uppercase tracking-wider font-black flex items-center gap-2">
                      Simulated Sandbox Environments <span className="text-[9px] bg-[#dba5be]/20 text-[#dba5be] px-1.5 py-0.5 rounded font-normal normal-case">TEST_DECK</span>
                    </h4>
                    <p className="text-[#e8e8e8]/60 text-xs font-light leading-relaxed">
                      Assigned financial workflows run strictly via non-live, simulated terminal engines for demonstration or beta-phase loops. Users pledge explicitly to interact with sandbox elements utilizing authorized testing coordinates only.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Intellectual Assets */}
            <div 
              id="sec-4"
              onMouseEnter={() => setActiveSection("sec-4")}
              className={`bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-3xl border rounded-3xl p-6 md:p-8 shadow-xl transition-all duration-300 relative ${
                activeSection === "sec-4" ? "border-[#dba5be]/40 shadow-black/60 bg-white/[0.05]" : "border-white/[0.05]"
              }`}
            >
              <div className="absolute top-4 right-4 font-mono text-xs text-[#e8e8e8]/20 select-none">NODE_SYS_04 // PATENTS</div>
              <h2 className="text-xl font-mono font-black text-white uppercase tracking-wider flex items-center gap-3 mb-4">
                <FiBookOpen className="text-[#e8e8e8]" /> 4. Intellectual Property & Digital Rights
              </h2>
              <p className="text-[#e8e8e8]/70 text-sm leading-relaxed font-light">
                All source entities unified within this environment—including layout architectures, interface styling scripts, book indices, logotypes, media summaries, and custom rendering viewer software arrays—remain the absolute intellectual asset matrix of BookVerse. Users gain no authorization to reverse-engineer, redistribute, or monetize foundational core properties without structural written legal deployment consent.
              </p>
            </div>

            {/* 5. Liability Disclaimers */}
            <div 
              id="sec-5"
              onMouseEnter={() => setActiveSection("sec-5")}
              className={`bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-3xl border rounded-3xl p-6 md:p-8 shadow-xl transition-all duration-300 relative ${
                activeSection === "sec-5" ? "border-[#dba5be]/40 shadow-black/60 bg-white/[0.05]" : "border-white/[0.05]"
              }`}
            >
              <div className="absolute top-4 right-4 font-mono text-xs text-[#e8e8e8]/20 select-none">NODE_SYS_05 // FAULT_ZONE</div>
              <h2 className="text-xl font-mono font-black text-white uppercase tracking-wider flex items-center gap-3 mb-4">
                <FiAlertTriangle className="text-red-400" /> 5. Liability Boundaries & Disclaimers
              </h2>
              
              <div className="space-y-4">
                <div className="p-4 bg-red-950/20 border border-red-500/20 text-red-200 rounded-xl font-mono text-xs tracking-wide leading-relaxed">
                  [ WARNING_STATE ] : THE BOOKVERSE LAYER DESIGNS ARE COMPLED AND DELIVERED ABSOLUTELY ON AN "AS-IS" AND "AS-AVAILABLE" SYSTEM RUNTIME BACKEND, ABSENT OF EXPLICIT WARRANTIES OR GUARANTEES OF ANY SPECIFIC VARIETY.
                </div>
                
                <p className="text-[#e8e8e8]/60 text-xs font-light leading-relaxed">
                  We assume no structural liability for execution loop delays, dropouts in downstream logistical supply chains, runtime browser caching malfunctions, or processing stalls induced by individual endpoint adjustments. Tweaking local device attributes remains exclusively your operational responsibility.
                </p>
              </div>
            </div>

            {/* 6. Termination Protocols */}
            <div 
              id="sec-6"
              onMouseEnter={() => setActiveSection("sec-6")}
              className={`bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-3xl border rounded-3xl p-6 md:p-8 shadow-xl transition-all duration-300 relative ${
                activeSection === "sec-6" ? "border-[#dba5be]/40 shadow-black/60 bg-white/[0.05]" : "border-white/[0.05]"
              }`}
            >
              <div className="absolute top-4 right-4 font-mono text-xs text-[#e8e8e8]/20 select-none">NODE_SYS_06 // PURGE</div>
              <h2 className="text-xl font-mono font-black text-white uppercase tracking-wider flex items-center gap-3 mb-4">
                <FiAlertCircle className="text-[#e19e9e]" /> 6. Termination Protocols
              </h2>
              <p className="text-[#e8e8e8]/70 text-sm leading-relaxed font-light">
                We retain absolute operational control to isolate network pipelines or permanently scrub profile databases from the system cluster without notice. This protocol triggers instantly if consumer behaviors risk system ledger security, destabilize API load distributions, or present structural exploitation methods against the environment.
              </p>
            </div>

            {/* ─── TECHNICAL CONTACT GATEWAY ─── */}
            <div className="border border-[#dba5be]/20 bg-gradient-to-b from-[#140811]/70 to-[#09040a]/80 backdrop-blur-3xl rounded-3xl p-8 text-center max-w-2xl mx-auto shadow-2xl shadow-black relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#dba5be]"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#e19e9e]"></div>
              
              <div className="inline-flex items-center justify-center p-3.5 rounded-2xl bg-[#dba5be]/5 text-[#dba5be] mb-5 border border-[#dba5be]/20 shadow-lg shadow-black/40">
                <FiSliders className="text-2xl animate-pulse" />
              </div>
              
              <h3 className="text-lg font-mono font-black text-white uppercase tracking-wider mb-2">
                Legal Compliance Desk
              </h3>
              <p className="text-[#e8e8e8]/60 text-xs font-light leading-relaxed max-w-md mx-auto mb-6">
                Require comprehensive registry telemetry files or have structural inquiries regarding our operational pipeline mandates? File a query string with our data team:
              </p>
              
              <a 
                href="mailto:legal@bookverse.com" 
                className="inline-flex items-center gap-3 bg-[#e8e8e8] border border-transparent text-[#09040a] font-mono text-xs font-black uppercase tracking-widest px-8 py-4 rounded-xl hover:bg-transparent hover:text-white hover:border-white/20 hover:shadow-xl hover:shadow-[#dba5be]/5 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                legal@bookverse.com
              </a>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default TermsOfService;