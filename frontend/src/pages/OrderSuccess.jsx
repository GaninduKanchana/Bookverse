import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  FiCheckCircle, FiCpu, FiBox, FiClock, FiDollarSign, 
  FiArrowRight, FiInfo, FiActivity 
} from "react-icons/fi";

function OrderSuccess() {
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [countdown, setCountdown] = useState(6);

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem("lastOrder"));
      setOrder(data || null);
    } catch (err) {
      setOrder(null);
    }

    const countdownInterval = setInterval(() => {
      setCountdown((prev) => (prev > 1 ? prev - 1 : 1));
    }, 1000);

    const timer = setTimeout(() => {
      navigate("/track");
    }, 6000);

    return () => {
      clearInterval(countdownInterval);
      clearTimeout(timer);
    };
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#0e0812] text-white font-sans antialiased selection:bg-[#e29f9f]/30 flex flex-col relative overflow-hidden">
      
      {/* CINEMATIC LAYERED BACKGROUND ENGINES */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] bg-[#dba4bd]/10 blur-[80px] sm:blur-[140px] rounded-full -top-20 sm:-top-40 left-1/2 -translate-x-1/2 animate-[pulse_6s_ease-in-out_infinite]"></div>
        <div className="absolute w-[200px] sm:w-[400px] h-[200px] sm:h-[400px] bg-[#e29f9f]/5 blur-[60px] sm:blur-[120px] rounded-full bottom-10 left-5 sm:left-10"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:24px_24px] sm:bg-[size:32px_32px]"></div>
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#0e0812] opacity-80"></div>
      </div>

      {/* HEADER NAVBAR INTERFACE BRANDING */}
      <header className="border-b border-white/5 bg-black/30 backdrop-blur-xl sticky top-0 z-50 px-4 sm:px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="p-1.5 sm:p-2 bg-gradient-to-br from-[#dba4bd]/10 to-[#e29f9f]/10 rounded-xl border border-[#e29f9f]/20 shrink-0">
              <FiCpu className="text-sm sm:text-base text-[#e29f9f]" />
            </div>
            <div>
              <span className="text-sm sm:text-md font-black tracking-tight bg-gradient-to-r from-[#dba4bd] to-[#fefefe] bg-clip-text text-transparent">BookVerse</span>
              <span className="text-[8px] sm:text-[9px] text-white/30 uppercase tracking-widest font-black block -mt-0.5">Authorization Node</span>
            </div>
          </div>
          <div className="text-[8px] sm:text-[10px] bg-white/5 border border-white/10 px-2.5 sm:px-3 py-1 rounded-full font-mono text-white/40 flex items-center gap-1.5 shrink-0">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span> 
            <span className="hidden xs:inline">TRANSMISSION_COMPLETE</span>
            <span className="xs:hidden">READY</span>
          </div>
        </div>
      </header>

      {/* CENTRAL COMPONENT TERMINAL INBOUND STAGE */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6 relative z-10">
        
        <div className="w-full max-w-[95%] xs:max-w-[90%] sm:max-w-md bg-white/[0.01] backdrop-blur-2xl border border-white/10 p-5 xs:p-6 sm:p-8 rounded-[2rem] sm:rounded-[2.5rem] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.7)] text-center relative overflow-hidden group">
          
          {/* Accent top styling string */}
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#dba4bd] via-[#fefefe] to-[#e29f9f]"></div>
          
          {/* RADIAL GLOW NODE SPOTLIGHT BEHIND SUCCESS ICON */}
          <div className="absolute w-24 sm:w-32 h-24 sm:h-32 bg-[#e29f9f]/10 blur-xl sm:blur-2xl rounded-full top-6 left-1/2 -translate-x-1/2 pointer-events-none -z-10"></div>

          {/* PULSING SUCCESS SIGNIFIER GRAPHIC */}
          <div className="relative inline-flex items-center justify-center mb-4 sm:mb-5">
            <div className="absolute inset-0 bg-[#e29f9f]/20 blur-lg sm:blur-xl rounded-full animate-ping opacity-40 [animation-duration:3s]"></div>
            <div className="p-3.5 sm:p-4 bg-gradient-to-br from-[#dba4bd]/10 to-[#e29f9f]/10 border border-[#e29f9f]/30 rounded-2xl shadow-inner text-[#e29f9f]">
              <FiCheckCircle className="text-3xl sm:text-4xl transition-transform duration-500 group-hover:rotate-12" />
            </div>
          </div>

          {/* TRANSACTION FEEDBACK HEADINGS */}
          <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#fefefe]">
            Order Authorized
          </h1>
          <p className="text-[11px] sm:text-xs text-white/40 font-medium tracking-wide mt-1.5 max-w-[280px] sm:max-w-none mx-auto">
            Your transaction allocation was validated successfully on <span className="text-white/60 font-semibold">BookVerse</span>.
          </p>

          {/* DYNAMIC RECORD LEDGER ARCHITECTURE */}
          {order ? (
            <div className="mt-5 sm:mt-6 bg-black/40 border border-white/5 rounded-xl sm:rounded-2xl p-3.5 sm:p-4 text-left space-y-3 shadow-inner relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-b from-white/[0.01] to-transparent pointer-events-none"></div>

              {/* Data Node Line item: ID */}
              <div className="flex justify-between items-center gap-2 text-[11px] sm:text-xs">
                <span className="text-white/40 font-medium flex items-center gap-1.5 shrink-0">
                  <FiCpu className="text-[10px]" /> Hash ID
                </span>
                <span className="font-mono text-[#e29f9f] bg-[#e29f9f]/5 border border-[#e29f9f]/10 px-1.5 sm:px-2 py-0.5 rounded font-bold truncate max-w-[150px] xs:max-w-[200px] sm:max-w-none text-right">
                  {order.id}
                </span>
              </div>

              {/* Data Node Line item: Status */}
              <div className="flex justify-between items-center gap-2 text-[11px] sm:text-xs border-t border-white/5 pt-3">
                <span className="text-white/40 font-medium flex items-center gap-1.5 shrink-0">
                  <FiActivity className="text-[10px]" /> Status
                </span>
                <span className="text-emerald-400 font-mono font-bold uppercase tracking-wider text-[9px] sm:text-[10px] bg-emerald-500/5 border border-emerald-500/10 px-1.5 sm:px-2 py-0.5 rounded flex items-center gap-1 shrink-0">
                  <span className="w-1 h-1 bg-emerald-400 rounded-full animate-pulse"></span>
                  {order.status || "Confirmed"}
                </span>
              </div>

              {/* Data Node Line item: Courier Interval */}
              <div className="flex justify-between items-center text-[11px] sm:text-xs border-t border-white/5 pt-3">
                <span className="text-white/40 font-medium flex items-center gap-1.5">
                  <FiBox className="text-[10px]" /> Routing
                </span>
                <span className="text-white/80 font-medium text-right">
                  2 – 4 Cycle Days
                </span>
              </div>

              {/* Data Node Line item: Sum Value */}
              <div className="flex justify-between items-center border-t border-white/5 pt-3 mt-1">
                <span className="text-[9px] sm:text-[10px] uppercase font-black tracking-widest text-white/30 flex items-center gap-1.5">
                  <FiDollarSign className="text-[10px] sm:text-[11px]" /> Settled Gross
                </span>
                <span className="font-mono text-sm sm:text-base font-black text-[#fefefe]">
                  Rs. {(order.total || 0).toLocaleString()}
                </span>
              </div>

            </div>
          ) : (
            <div className="mt-5 sm:mt-6 bg-black/30 border border-white/5 p-4 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 text-[11px] sm:text-xs text-white/30">
              <FiInfo className="text-sm shrink-0" /> No cached node receipt registry discovered.
            </div>
          )}

          {/* DEPLOYMENT PROCESS SUMMARY STRIP */}
          <div className="mt-5 sm:mt-6 bg-white/[0.02] border border-white/5 py-2.5 px-3 sm:px-4 rounded-xl flex items-center justify-center gap-2 text-[9px] sm:text-[10px] font-mono tracking-wide text-white/40">
            <span className="w-1.5 h-1.5 bg-[#dba4bd] rounded-full animate-pulse shrink-0"></span>
            <span className="truncate">Node items gathering for dispatch.</span>
          </div>

          {/* ACTION NAVIGATION ROUTING BUTTON */}
          <button
            onClick={() => navigate("/track")}
            className="mt-5 sm:mt-6 w-full bg-gradient-to-r from-[#dba4bd] via-[#e29f9f] to-[#dba4bd] bg-[size:200%_auto] hover:bg-right text-[#110b14] font-black py-3 sm:py-3.5 rounded-xl transition-all duration-500 transform active:scale-[0.98] flex items-center justify-center gap-2 shadow-xl shadow-[#e29f9f]/10 text-[11px] sm:text-xs uppercase tracking-widest group"
          >
            Track Cargo Manifest
            <FiArrowRight className="text-sm group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* AUTOMATED REDIRECT RUNTIME SYSTEM METER */}
          <div className="mt-4 sm:mt-5 flex items-center justify-center gap-1.5 text-[9px] sm:text-[10px] font-mono text-white/20 uppercase tracking-widest">
            <FiClock className="text-white/30 animate-spin [animation-duration:12s] shrink-0" /> 
            <span>Redirecting in <span className="text-white/40 font-black font-mono">{countdown}s</span></span>
          </div>

        </div>
        
      </main>
    </div>
  );
}

export default OrderSuccess;