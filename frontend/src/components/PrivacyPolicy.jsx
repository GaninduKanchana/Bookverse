import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  FiShield, 
  FiEye, 
  FiLock, 
  FiServer, 
  FiArrowLeft, 
  FiUser, 
  FiActivity, 
  FiCreditCard, 
  FiDatabase, 
  FiTrash2, 
  FiMail,
  FiTerminal,
  FiCpu,
  FiSliders,
  FiLayers
} from "react-icons/fi";

function PrivacyPolicy() {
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
      
      {/* Sub-grid lines for visual depth */}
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
                <FiShield className="text-sm text-[#e19e9e] animate-pulse" /> SECURITY PROTOCOL SYSTEM // CORE_V2
              </div>
              <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-white leading-none">
                PRIVACY <span className="bg-gradient-to-r from-[#dba5be] via-[#e19e9e] to-[#f4f4f4] bg-clip-text text-transparent">DATA MATRIX</span>
              </h1>
              <p className="text-[#e8e8e8]/60 text-sm font-light leading-relaxed">
                At BookVerse, we partition, isolate, and safeguard your literacy telemetry vectors with absolute structural integrity. Review our active encryption boundaries below.
              </p>
            </div>
            
            <div className="flex flex-row md:flex-col items-end gap-2 font-mono text-right shrink-0">
              <div className="bg-white/5 border border-white/5 px-4 py-2 rounded-xl text-left md:text-right min-w-[180px]">
                <div className="text-[10px] uppercase text-[#e8e8e8]/40 font-bold tracking-wider">SYSTEM STATUS</div>
                <div className="text-xs text-[#e19e9e] font-bold mt-0.5 flex items-center gap-1.5 justify-end">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  SECURE_LEDGER_OK
                </div>
              </div>
              <div className="bg-white/5 border border-white/5 px-4 py-2 rounded-xl text-left md:text-right min-w-[180px]">
                <div className="text-[10px] uppercase text-[#e8e8e8]/40 font-bold tracking-wider">LAST COMPILE TIME</div>
                <div className="text-xs text-white font-bold mt-0.5">JULY 2026 // 04.00Z</div>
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
                <FiTerminal className="text-[#dba5be]" /> COMPLIANCE CONSOLE
              </div>

              {/* Navigation Anchors mapped as interactive code arrays */}
              <div className="space-y-2 font-mono text-xs">
                {[
                  { id: "sec-1", num: "01", label: "DATA GATHERING VECTOR", icon: FiEye },
                  { id: "sec-2", num: "02", label: "PROCESSING REGISTRY", icon: FiServer },
                  { id: "sec-3", num: "03", label: "CRYPTOGRAPHIC BLOCKS", icon: FiLock },
                  { id: "sec-4", num: "04", label: "LOCAL MEMORY CACHE", icon: FiDatabase },
                  { id: "sec-5", num: "05", label: "SOVEREIGN USER RIGHTS", icon: FiTrash2 },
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
                  <span>Transport Encryption</span>
                  <span className="text-white font-bold">TLS_1.3_AES_256</span>
                </div>
                <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-[#dba5be] to-[#e19e9e] h-full w-[100%]"></div>
                </div>
                
                <div className="flex items-center justify-between font-mono text-[10px] uppercase text-[#e8e8e8]/30 pt-1">
                  <span>Anonymization Ratio</span>
                  <span className="text-[#e19e9e] font-bold">100% Secure</span>
                </div>
              </div>
            </div>

            {/* Micro Live Sandbox Stats */}
            <div className="border border-white/[0.03] bg-gradient-to-r from-white/[0.02] to-transparent rounded-xl p-4 font-mono text-[10px] text-[#e8e8e8]/40 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <FiCpu className="text-[#e19e9e] animate-spin" style={{ animationDuration: '6s' }} />
                <span>PARTITION STATE:</span>
              </div>
              <span className="text-white bg-white/5 px-2 py-0.5 rounded border border-white/5 font-bold">ISOLATED_SANDBOX</span>
            </div>
          </div>

          {/* RIGHT COLUMN: HIGH-DENSITY DOCUMENTATION BLOCKS */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* 1. Information Collection */}
            <div 
              id="sec-1"
              onMouseEnter={() => setActiveSection("sec-1")}
              className={`bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-3xl border rounded-3xl p-6 md:p-8 shadow-xl transition-all duration-300 relative ${
                activeSection === "sec-1" ? "border-[#dba5be]/40 shadow-black/60 bg-white/[0.05]" : "border-white/[0.05]"
              }`}
            >
              <div className="absolute top-4 right-4 font-mono text-xs text-[#e8e8e8]/20 select-none">DATA_MODULE_01 // TYPE: INTAKE</div>
              <h2 className="text-xl font-mono font-black text-white uppercase tracking-wider flex items-center gap-3 mb-4">
                <FiEye className="text-[#dba5be]" /> 1. Information Gathering Parameters
              </h2>
              <p className="text-[#e8e8e8]/70 text-sm leading-relaxed font-light mb-6">
                To serve an optimized client layout layer, BookVerse parses incoming system telemetry strings. We slice collected parameter data paths into two explicit containment matrices:
              </p>
              
              {/* Enhanced Sub-Grid Modules */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-black/40 p-5 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-white/10 transition-colors">
                  <div className="absolute top-0 right-0 px-2 py-0.5 bg-white/5 font-mono text-[8px] tracking-widest text-[#dba5be] border-l border-b border-white/5">SYS_AUTH_01</div>
                  <div className="flex items-center gap-2 text-[#dba5be] text-xs font-mono uppercase tracking-wider mb-2.5 font-black">
                    <FiUser className="text-sm" /> Account Profiles
                  </div>
                  <p className="text-[#e8e8e8]/50 text-xs font-light leading-relaxed">
                    Identity profiles provided explicitly during client runtime setup, including unique usernames, email registries, encrypted passcode arrays, and configuration layout variables.
                  </p>
                </div>

                <div className="bg-black/40 p-5 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-white/10 transition-colors">
                  <div className="absolute top-0 right-0 px-2 py-0.5 bg-white/5 font-mono text-[8px] tracking-widest text-[#e19e9e] border-l border-b border-white/5">SYS_LOG_02</div>
                  <div className="flex items-center gap-2 text-[#e19e9e] text-xs font-mono uppercase tracking-wider mb-2.5 font-black">
                    <FiActivity className="text-sm" /> Telemetry Matrices
                  </div>
                  <p className="text-[#e8e8e8]/50 text-xs font-light leading-relaxed">
                    Real-time action strings including localized checkout pipelines, wishlists, asset selection variables, network routing parameters (IP signatures), and device system architectures.
                  </p>
                </div>
              </div>
            </div>

            {/* 2. Telemetry Utilization */}
            <div 
              id="sec-2"
              onMouseEnter={() => setActiveSection("sec-2")}
              className={`bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-3xl border rounded-3xl p-6 md:p-8 shadow-xl transition-all duration-300 relative ${
                activeSection === "sec-2" ? "border-[#dba5be]/40 shadow-black/60 bg-white/[0.05]" : "border-white/[0.05]"
              }`}
            >
              <div className="absolute top-4 right-4 font-mono text-xs text-[#e8e8e8]/20 select-none">DATA_MODULE_02 // TYPE: ENGINE</div>
              <h2 className="text-xl font-mono font-black text-white uppercase tracking-wider flex items-center gap-3 mb-4">
                <FiServer className="text-[#e19e9e]" /> 2. Data Processing & Utilization
              </h2>
              <p className="text-[#e8e8e8]/70 text-sm leading-relaxed font-light mb-6">
                Third-party user metadata monetizing models are strictly blacklisted from the codebase loops. Your parameter indices operate entirely inside dedicated core workflows:
              </p>
              
              {/* Technical Block Lists */}
              <div className="space-y-3 font-mono text-xs">
                {[
                  { text: "Processing end-to-end digital checkouts, physical shipping logs, and ledger verification.", label: "TRANSACTION" },
                  { text: "Re-indexing catalog structures to surface optimal reading matrices and search queries.", label: "ALGORITHM" },
                  { text: "Dispatching automated service status notifications, patch records, and system statements.", label: "TELECOMM" }
                ].map((item, index) => (
                  <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-black/30 rounded-xl border border-white/[0.03]">
                    <div className="flex items-start gap-2.5 text-[#e8e8e8]/70 font-sans text-sm font-light">
                      <span className="text-[#e19e9e] font-mono select-none mt-0.5">↳</span>
                      <span>{item.text}</span>
                    </div>
                    <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-white/5 border border-white/5 text-white/40 tracking-wider self-start sm:self-center">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Cryptographic Security */}
            <div 
              id="sec-3"
              onMouseEnter={() => setActiveSection("sec-3")}
              className={`bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-3xl border rounded-3xl p-6 md:p-8 shadow-xl transition-all duration-300 relative ${
                activeSection === "sec-3" ? "border-[#dba5be]/40 shadow-black/60 bg-white/[0.05]" : "border-white/[0.05]"
              }`}
            >
              <div className="absolute top-4 right-4 font-mono text-xs text-[#e8e8e8]/20 select-none">DATA_MODULE_03 // TYPE: SHIELD</div>
              <h2 className="text-xl font-mono font-black text-white uppercase tracking-wider flex items-center gap-3 mb-4">
                <FiLock className="text-[#dba5be]" /> 3. Cryptographic Safeguards
              </h2>
              <p className="text-[#e8e8e8]/70 text-sm leading-relaxed font-light mb-6">
                All client endpoints utilize secure data pathways to safeguard information flows. Core transaction vectors remain entirely unexposed to external internet networks.
              </p>
              
              {/* High-fidelity security badge container */}
              <div className="relative overflow-hidden border border-[#e19e9e]/30 bg-gradient-to-r from-[#dba5be]/10 to-[#e19e9e]/5 rounded-2xl p-5 shadow-inner">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#e19e9e]/5 rounded-full blur-xl pointer-events-none"></div>
                <div className="flex items-start gap-4">
                  <div className="bg-[#09040a] p-3 rounded-xl border border-white/10 text-[#e19e9e] shrink-0 shadow-lg shadow-black/50">
                    <FiCreditCard className="text-xl animate-pulse" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-white text-xs font-mono uppercase tracking-wider font-black flex items-center gap-2">
                      Tokenized Gateway Decoupling <span className="text-[9px] bg-[#e19e9e]/20 text-[#e19e9e] font-normal normal-case px-1.5 py-0.5 rounded">Active Layer</span>
                    </h4>
                    <p className="text-[#e8e8e8]/60 text-xs font-light leading-relaxed">
                      Financial inputs pass cleanly through standalone external transaction modules. Credit arrays are simulated or directly transformed into immutable tokens, completely locking out server-side ledger retention vulnerabilities.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* 4. Cookies & Persistent Tokens */}
            <div 
              id="sec-4"
              onMouseEnter={() => setActiveSection("sec-4")}
              className={`bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-3xl border rounded-3xl p-6 md:p-8 shadow-xl transition-all duration-300 relative ${
                activeSection === "sec-4" ? "border-[#dba5be]/40 shadow-black/60 bg-white/[0.05]" : "border-white/[0.05]"
              }`}
            >
              <div className="absolute top-4 right-4 font-mono text-xs text-[#e8e8e8]/20 select-none">DATA_MODULE_04 // TYPE: SECTOR</div>
              <h2 className="text-xl font-mono font-black text-white uppercase tracking-wider flex items-center gap-3 mb-4">
                <FiDatabase className="text-[#e8e8e8]" /> 4. Local Storage & Cookie Matrices
              </h2>
              <p className="text-[#e8e8e8]/70 text-sm leading-relaxed font-light mb-5">
                We deploy localized terminal data units and secure web cookies to stabilize cross-session integrity. These indices record ongoing interface choices, UI display aesthetics, and cache active checkout structures so your location parameters are never wiped out.
              </p>
              
              <div className="border border-white/5 bg-black/40 rounded-2xl p-4 font-mono text-[11px] space-y-2 text-[#e8e8e8]/50">
                <div className="flex justify-between items-center text-[#dba5be] font-bold border-b border-white/5 pb-2">
                  <span>DEPLOYED_COOKIE_KEY</span>
                  <span>RETVENTION_SCOPE</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>__verse_session_token</span>
                  <span className="text-white/80">Persistent // Auth Lock</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>__verse_layout_theme</span>
                  <span className="text-white/80">Local Storage Matrix</span>
                </div>
                <p className="font-sans text-xs font-light text-[#e8e8e8]/40 pt-2 border-t border-white/5">
                  You preserve the user sovereignty authority to limit or scrub localized cache instances directly from your client browser preference window.
                </p>
              </div>
            </div>

            {/* 5. User Rights Framework */}
            <div 
              id="sec-5"
              onMouseEnter={() => setActiveSection("sec-5")}
              className={`bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-3xl border rounded-3xl p-6 md:p-8 shadow-xl transition-all duration-300 relative ${
                activeSection === "sec-5" ? "border-[#dba5be]/40 shadow-black/60 bg-white/[0.05]" : "border-white/[0.05]"
              }`}
            >
              <div className="absolute top-4 right-4 font-mono text-xs text-[#e8e8e8]/20 select-none">DATA_MODULE_05 // TYPE: ACCESS</div>
              <h2 className="text-xl font-mono font-black text-white uppercase tracking-wider flex items-center gap-3 mb-4">
                <FiTrash2 className="text-[#e19e9e]" /> 5. Data Sovereignty & User Rights
              </h2>
              <p className="text-[#e8e8e8]/70 text-sm leading-relaxed font-light mb-6">
                Clients retain clear administrative jurisdiction over their database registries. You can trigger explicit readout queries or execute complete ledger resets instantly:
              </p>
              
              {/* Premium 3-Column Interface Panels */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs text-left">
                {[
                  { title: "Right to Inspect", desc: "Request an explicit diagnostic data download tracking all cached user parameters.", icon: FiSliders },
                  { title: "Right to Mutate", desc: "Instantly reconfigure identity properties or client layout preferences within account portals.", icon: FiLayers },
                  { title: "Right to Erasure", desc: "Execute a permanent network wipe query to purge all data structures from live servers.", icon: FiTrash2 }
                ].map((box, i) => {
                  const BoxIcon = box.icon;
                  return (
                    <div key={i} className="bg-gradient-to-b from-white/[0.02] to-transparent border border-white/5 rounded-2xl p-5 flex flex-col justify-between hover:border-white/10 transition-colors">
                      <div className="space-y-2">
                        <div className="text-[#dba5be] text-base"><BoxIcon /></div>
                        <div className="text-white font-bold uppercase tracking-wide">{box.title}</div>
                        <p className="text-[#e8e8e8]/50 font-sans text-xs font-light leading-relaxed">{box.desc}</p>
                      </div>
                      <div className="text-[9px] text-[#e19e9e]/40 mt-4 uppercase tracking-widest">[ USER_VECTORS_OK ]</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 6. Node Contact Terminal */}
            <div className="border border-[#dba5be]/20 bg-gradient-to-b from-[#140811]/70 to-[#09040a]/80 backdrop-blur-3xl rounded-3xl p-8 text-center max-w-2xl mx-auto shadow-2xl shadow-black relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#dba5be]"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#e19e9e]"></div>
              
              <div className="inline-flex items-center justify-center p-3.5 rounded-2xl bg-[#dba5be]/5 text-[#dba5be] mb-5 border border-[#dba5be]/20 shadow-lg shadow-black/40">
                <FiMail className="text-2xl animate-pulse" />
              </div>
              
              <h3 className="text-lg font-mono font-black text-white uppercase tracking-wider mb-2">
                Privacy Communication Gateway
              </h3>
              <p className="text-[#e8e8e8]/60 text-xs font-light leading-relaxed max-w-md mx-auto mb-6">
                Encountering processing exceptions, compliance bottlenecks, or requiring a manual data profile wipe? Dispatched logs hit our priority gateway link below:
              </p>
              
              <a 
                href="mailto:privacy@bookverse.com" 
                className="inline-flex items-center gap-3 bg-[#e8e8e8] border border-transparent text-[#09040a] font-mono text-xs font-black uppercase tracking-widest px-8 py-4 rounded-xl hover:bg-transparent hover:text-white hover:border-white/20 hover:shadow-xl hover:shadow-[#dba5be]/5 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                privacy@bookverse.com
              </a>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default PrivacyPolicy;