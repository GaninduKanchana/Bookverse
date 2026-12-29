import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  FiCheck, 
  FiLayers, 
  FiShield, 
  FiArrowLeft, 
  FiZap, 
  FiAward, 
  FiPackage 
} from "react-icons/fi";

function Membership() {
  const [selectedPlan, setSelectedPlan] = useState("basic"); // Defaulted to basic tier as standard product anchor

  const plans = [
    {
      id: "free",
      name: "Standard Tier",
      price: "Rs. 0",
      period: "Forever Allocation",
      icon: <FiPackage className="text-3xl text-[#e8e8e8]/50" />,
      features: [
        "Limited ecosystem storage access",
        "Standard indexing metrics",
        "Community support terminal",
      ],
      glowColor: "rgba(232,232,232,0.03)",
    },
    {
      id: "basic",
      name: "Professional Core",
      price: "Rs. 999",
      period: "per runtime month",
      icon: <FiZap className="text-3xl text-[#e19e9e]" />,
      features: [
        "Unrestricted asset catalog access",
        "Tailored content recommendations",
        "Localized disconnected compilation",
        "Standard high-priority queues",
      ],
      glowColor: "rgba(225,158,158,0.12)",
    },
    {
      id: "premium",
      name: "Enterprise Matrix",
      price: "Rs. 1999",
      period: "per runtime month",
      icon: <FiAward className="text-3xl text-[#dba5be]" />,
      features: [
        "Full capability baseline validation",
        "Accelerated release distributions",
        "Neural-net telemetry matching",
        "Dedicated 24/7 priority endpoint",
        "Multi-node data mirroring sync",
      ],
      glowColor: "rgba(219,165,190,0.15)",
    },
  ];

  return (
    /* GRADIENT CANVAS BACKGROUND SYSTEM */
    <div className="min-h-screen bg-[#0e0811] text-[#e8e8e8] relative overflow-hidden px-8 py-20 font-sans select-none antialiased pb-32">

      {/* Primary Dynamic Mesh Blends using your exact hex color parameters */}
      <div className="absolute w-[1000px] h-[1000px] bg-[radial-gradient(circle,rgba(219,165,190,0.14)_0%,transparent_70%)] -top-96 -left-48 pointer-events-none rounded-full blur-3xl z-0"></div>
      <div className="absolute w-[900px] h-[900px] bg-[radial-gradient(circle,rgba(225,158,158,0.1)_0%,transparent_75%)] bottom-0 -right-32 pointer-events-none rounded-full blur-3xl z-0"></div>

      {/* LUXURY HERO HEADER AREA */}
      <div className="relative border border-white/[0.05] bg-gradient-to-b from-[#140d18]/70 to-[#0e0811]/40 backdrop-blur-2xl rounded-3xl p-10 md:p-16 max-w-6xl mx-auto mb-20 overflow-hidden text-center flex flex-col items-center shadow-2xl shadow-black/50">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(225,158,158,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-80"></div>
        
        {/* Micro Pill Layout Header */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#dba5be]/30 bg-[#dba5be]/5 text-[#dba5be] text-sm font-black tracking-widest uppercase mb-6 shadow-sm">
          <FiLayers className="text-base text-[#e19e9e]" /> ACCESS LICENSE MANAGER
        </div>

        <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-6 text-white max-w-4xl leading-none">
          CHOOSE YOUR <span className="bg-gradient-to-r from-[#dba5be] via-[#e19e9e] to-[#e8e8e8] bg-clip-text text-transparent bg-[length:200%_auto]">CAPACITY RATIO</span>
        </h1>

        <p className="text-[#e8e8e8]/60 text-lg md:text-xl font-light max-w-2xl leading-relaxed tracking-wide px-4">
          Provision an environment optimized for your exact technical throughput metrics and data consumption requirements.
        </p>
      </div>

      {/* THREE-COLUMN SUBSCRIPTION TIERS FRAME GRID */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10 items-stretch">

        {plans.map((plan) => {
          const isSelected = selectedPlan === plan.id;

          return (
            <div
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              className={`relative rounded-3xl p-8 md:p-10 border backdrop-blur-xl flex flex-col justify-between cursor-pointer transition-all duration-500 transform hover:-translate-y-2 select-none
              ${
                isSelected
                  ? "bg-gradient-to-b from-white/[0.06] to-white/[0.02] border-[#e19e9e]/50 shadow-[0_25px_60px_-15px_rgba(225,158,158,0.15)]"
                  : "bg-white/[0.02] border-white/[0.05] hover:border-white/20 hover:bg-white/[0.04]"
              }`}
              style={{
                boxShadow: isSelected ? `0 20px 50px -12px ${plan.glowColor}` : ""
              }}
            >
              {/* BRAND CARD GRADIENT TOP GLOW */}
              <div 
                className="absolute inset-x-0 top-0 h-40 rounded-t-3xl opacity-20 pointer-events-none blur-xl transition-opacity duration-500"
                style={{
                  background: `radial-gradient(circle at top, ${plan.glowColor.replace('0.1', '0.4')} 0%, transparent 70%)`
                }}
              ></div>

              {/* FLOATING STATUS RUNTIME BADGE */}
              {isSelected && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-[#dba5be] to-[#e19e9e] text-black px-4 py-1 text-xs font-black tracking-widest rounded-full uppercase shadow-md shadow-[#e19e9e]/20">
                  ACTIVE MATRIX TARGET
                </div>
              )}

              {/* CARD STRUCTURE SUB CONTAINER */}
              <div>
                {/* TIER LOGO & LABEL */}
                <div className="flex items-start justify-between mb-8 relative z-10">
                  <div className="space-y-1.5">
                    <h2 className="text-2xl font-black text-white uppercase tracking-tight">
                      {plan.name}
                    </h2>
                    <p className="text-sm font-mono text-[#e8e8e8]/40 uppercase tracking-widest">
                      SYSTEM METRIC TIER
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] shadow-inner">
                    {plan.icon}
                  </div>
                </div>

                {/* RATE RATIO STATS METRICS */}
                <div className="mb-8 border-b border-white/[0.04] pb-6 relative z-10">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black text-white tracking-tighter">
                      {plan.price}
                    </span>
                  </div>
                  <p className="text-sm font-mono text-[#e19e9e] mt-1 uppercase tracking-wider">
                    {plan.period}
                  </p>
                </div>

                {/* FEATURES LIST STRUCT MATRIX */}
                <div className="space-y-4 text-base font-light text-[#e8e8e8]/80 mb-10 relative z-10">
                  {plan.features.map((f, idx) => (
                    <p key={idx} className="flex items-start gap-3 leading-snug">
                      <span className="mt-1 shrink-0 flex items-center justify-center w-5 h-5 rounded-full bg-white/[0.03] border border-white/10 text-[#e19e9e] text-xs font-bold">
                        <FiCheck />
                      </span>
                      <span className="text-justify">{f}</span>
                    </p>
                  ))}
                </div>
              </div>

              {/* SUBMIT VECTOR BUTTON DECK */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedPlan(plan.id);
                }}
                className={`w-full py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all duration-300 relative z-10 border
                ${
                  isSelected
                    ? "bg-gradient-to-r from-[#dba5be] via-[#e19e9e] to-[#e8e8e8] text-black border-transparent shadow-xl shadow-[#e19e9e]/10 hover:opacity-90"
                    : "bg-white/[0.02] text-white/70 border-white/10 hover:bg-white/[0.06] hover:text-white hover:border-white/20"
                }`}
              >
                {isSelected ? "Provision Finalized" : "Initialize Matrix Segment"}
              </button>

            </div>
          );
        })}
      </div>

      {/* FOOTER NAV CONTAINER EXPORTS */}
      <div className="text-center mt-24 relative z-10 space-y-6">
        <p className="text-sm font-mono text-white/40 tracking-wide uppercase">
          Environment scalability modifications can be issued dynamically post-handshake.
        </p>

        <Link 
          to="/books" 
          className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest bg-white/[0.02] border border-white/5 hover:border-[#dba5be]/40 text-[#dba5be] px-5 py-3 rounded-xl transition-all"
        >
          <FiArrowLeft className="text-base" /> Return to Catalog System
        </Link>

        <div className="flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-mono text-white/20 pt-6">
          <FiShield className="text-[#dba5be]" /> Node Security Verification Confirmed
        </div>
      </div>

    </div>
  );
}

export default Membership;