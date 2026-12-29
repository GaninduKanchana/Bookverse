import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { 
  FiUser, 
  FiPackage, 
  FiDollarSign, 
  FiActivity, 
  FiCalendar, 
  FiMapPin, 
  FiLayers, 
  FiBookOpen,
  FiAlertOctagon,
  FiCpu,
  FiLogOut,
  FiShield,
  FiClock,
  FiTerminal,
  FiSettings
} from "react-icons/fi";

function Profile() {
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [dbStats, setDbStats] = useState({ total_orders: 0, total_spent: 0, total_units: 0 });
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview"); // "overview" | "settings"
  const navigate = useNavigate();

  // Mock secondary metrics for immersion
  const [systemPing, setSystemPing] = useState("24ms");
  const [sessionTime, setSessionTime] = useState("00:00:00");

  useEffect(() => {
    // 1. Recover Identity Signature Matrix
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) {
      setUser(savedUser);
    }

    // Live session tracker simulation
    const startTime = Date.now();
    const interval = setInterval(() => {
      const diff = Date.now() - startTime;
      const hrs = String(Math.floor(diff / 3600000)).padStart(2, "0");
      const mins = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
      const secs = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
      setSessionTime(`${hrs}:${mins}:${secs}`);
    }, 1000);

    // Dynamic ping fluctuation simulation
    const pingInterval = setInterval(() => {
      setSystemPing(`${Math.floor(Math.random() * 15) + 15}ms`);
    }, 4000);

    // 2. Dual-Channel API Pipeline
    const extractSystemDataMatrix = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("Authorization matrix missing. Halting network fetching.");
        setLoading(false);
        navigate("/login");
        return;
      }

      try {
        const statsPromise = fetch("http://localhost:5000/api/profile/stats", {
          method: "GET",
          headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" }
        });

        const ordersPromise = fetch("http://localhost:5000/api/orders", {
          method: "GET",
          headers: { "Authorization": `Bearer ${token}`, "Content-Type": "application/json" }
        });

        const [statsResponse, ordersResponse] = await Promise.all([statsPromise, ordersPromise]);

        if (statsResponse.ok) {
          const statsData = await statsResponse.json();
          setDbStats(statsData);
        }

        if (ordersResponse.ok) {
          const ordersData = await ordersResponse.json();
          
          const cleanOrdersMap = {};
          ordersData.forEach((order) => {
            const orderId = order.order_id || order.id;
            if (orderId) {
              if (!cleanOrdersMap[orderId]) {
                cleanOrdersMap[orderId] = {
                  ...order,
                  id: orderId,
                  items: []
                };
              }
              if (order.book_title) {
                cleanOrdersMap[orderId].items.push({
                  book_title: order.book_title,
                  quantity: order.quantity || 1,
                  price: order.price
                });
              }
            }
          });

          setOrders(Object.values(cleanOrdersMap).sort((a, b) => b.id - a.id));
        }

      } catch (error) {
        console.error("Critical execution pipeline mapping failure:", error);
        toast.error("Internal profile telemetry fetching crash.");
      } finally {
        setLoading(false);
      }
    };

    extractSystemDataMatrix();
    return () => {
      clearInterval(interval);
      clearInterval(pingInterval);
    };
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.success("Identity Matrix Severed. Logging out.");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-[#07030a] text-[#e2dbe5] relative overflow-hidden px-4 md:px-8 py-12 font-sans antialiased pb-32 selection:bg-[#dba5be]/30">
      
      {/* 🌌 AMBIENT MESH GRID GENERATORS */}
      <div className="absolute w-[1200px] h-[1200px] bg-[radial-gradient(circle,rgba(219,165,190,0.12)_0%,transparent_65%)] -top-[400px] -left-[200px] pointer-events-none rounded-full blur-[160px] z-0"></div>
      <div className="absolute w-[1000px] h-[1000px] bg-[radial-gradient(circle,rgba(225,158,158,0.07)_0%,transparent_70%)] bottom-0 -right-60 pointer-events-none rounded-full blur-[140px] z-0"></div>

      {/* CORE PROFILE FRAMEWORK WRAPPER */}
      <div className="max-w-5xl mx-auto relative z-10 space-y-8">
        
        {/* UPPER TELEMETRY TOP BAR */}
        <div className="flex flex-wrap justify-between items-center gap-4 px-6 py-3 bg-white/[0.02] border border-white/[0.05] rounded-2xl backdrop-blur-md text-[11px] font-mono tracking-wider text-white/40 uppercase">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-[#dba5be]"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping" /> Node: Online</span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span className="hidden sm:flex items-center gap-1.5"><FiCpu /> Latency: <span className="text-white/70">{systemPing}</span></span>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5"><FiClock /> Session Uptime: <span className="text-white/70">{sessionTime}</span></span>
          </div>
        </div>

        {/* PROFILE HERO HEADER BLOCKS */}
        <div className="relative overflow-hidden rounded-[2.5rem] border border-white/[0.06] bg-gradient-to-b from-[#140d18]/90 via-[#0e0811]/70 to-[#07030a]/40 p-8 md:p-12 shadow-3xl shadow-black/90 group">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(225,158,158,0.03)_1px,transparent_1px)] bg-[size:20px_24px] pointer-events-none opacity-70"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
              
              {/* Avatar Box with Glowing Border Elements */}
              <div className="relative group/avatar">
                <div className="absolute inset-0 bg-gradient-to-tr from-[#dba5be] to-[#e19e9e] rounded-3xl blur opacity-20 group-hover/avatar:opacity-40 transition-opacity duration-500"></div>
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-b from-white/[0.08] to-white/[0.01] border border-white/20 flex items-center justify-center text-[#e19e9e] text-4xl shadow-2xl relative z-10 transition-transform duration-500 group-hover/avatar:rotate-3">
                  <FiUser />
                </div>
                <div className="absolute -bottom-1 -right-1 bg-[#07030a] border border-white/10 px-2 py-0.5 rounded-md text-[9px] font-mono text-emerald-400 font-bold z-20 shadow-md uppercase tracking-widest">
                  Live
                </div>
              </div>

              {/* Bio Meta Blocks */}
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md border border-[#dba5be]/20 bg-[#dba5be]/5 text-[#dba5be] text-[10px] font-bold tracking-widest uppercase">
                  <FiTerminal className="text-xs" /> Cryptographic Identity Assigned
                </div>
                <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight uppercase">
                  {user?.username || "Guest Operator"}
                </h1>
                <p className="text-xs font-mono text-white/50 tracking-wide">
                  Registered Node Core Account // Secure Handshake Active
                </p>
              </div>
            </div>

            {/* Logout Controller CTA */}
            <button 
              onClick={handleLogout}
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-red-500/5 hover:bg-red-500/10 border border-red-500/15 hover:border-red-500/30 text-red-400 hover:text-red-300 text-xs font-mono uppercase tracking-wider font-bold transition-all duration-300 shadow-lg shadow-black/40"
            >
              <FiLogOut className="text-sm" /> Terminate Matrix
            </button>
          </div>

          {/* INTERNAL SYSTEM TABS NAVIGATOR */}
          <div className="flex gap-2 border-b border-white/[0.05] mt-10">
            <button
              onClick={() => setActiveTab("overview")}
              className={`pb-3 px-4 text-xs font-mono font-black uppercase tracking-widest border-b-2 transition-all duration-300 flex items-center gap-2 ${
                activeTab === "overview" 
                  ? "border-[#e19e9e] text-white" 
                  : "border-transparent text-white/40 hover:text-white/70"
              }`}
            >
              <FiLayers className="text-sm" /> 01 // System Overview
            </button>
            <button
              onClick={() => setActiveTab("settings")}
              className={`pb-3 px-4 text-xs font-mono font-black uppercase tracking-widest border-b-2 transition-all duration-300 flex items-center gap-2 ${
                activeTab === "settings" 
                  ? "border-[#e19e9e] text-white" 
                  : "border-transparent text-white/40 hover:text-white/70"
              }`}
            >
              <FiSettings className="text-sm" /> 02 // Node Parameters
            </button>
          </div>
        </div>

        {/* TAB TARGET: OVERVIEW VIEWPORTS */}
        {activeTab === "overview" && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* THREE-COLUMN AGGREGATED METRICS SHIELD */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              
              {/* METRIC CARD: BLOCK ORDERS */}
              <div className="bg-gradient-to-b from-white/[0.03] to-transparent border border-white/[0.05] p-6 rounded-2xl flex items-center justify-between group hover:border-[#dba5be]/30 hover:bg-white/[0.01] transition-all duration-300 shadow-xl">
                <div className="space-y-1 text-left">
                  <p className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Database Archives</p>
                  <p className="text-3xl font-black text-white tracking-tight">
                    {loading ? "..." : dbStats.total_orders} <span className="text-xs font-normal text-[#dba5be] font-mono uppercase tracking-normal">Blocks</span>
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#dba5be]/5 border border-[#dba5be]/10 text-[#dba5be] text-xl transition-transform duration-300 group-hover:scale-110">
                  <FiPackage />
                </div>
              </div>

              {/* METRIC CARD: QUANTITIES UNITS */}
              <div className="bg-gradient-to-b from-white/[0.03] to-transparent border border-white/[0.05] p-6 rounded-2xl flex items-center justify-between group hover:border-[#dba5be]/30 hover:bg-white/[0.01] transition-all duration-300 shadow-xl">
                <div className="space-y-1 text-left">
                  <p className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Asset Breakdowns</p>
                  <p className="text-3xl font-black text-white tracking-tight">
                    {loading ? "..." : dbStats.total_units} <span className="text-xs font-normal text-[#dba5be] font-mono uppercase tracking-normal">Units</span>
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#dba5be]/5 border border-[#dba5be]/10 text-[#dba5be] text-xl transition-transform duration-300 group-hover:scale-110">
                  <FiBookOpen />
                </div>
              </div>

              {/* METRIC CARD: GROSS ALLOCATION */}
              <div className="bg-gradient-to-b from-white/[0.03] to-transparent border border-white/[0.05] p-6 rounded-2xl flex items-center justify-between group hover:border-[#e19e9e]/30 hover:bg-white/[0.01] transition-all duration-300 shadow-xl">
                <div className="space-y-1 text-left">
                  <p className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Financial Ledger</p>
                  <p className="text-2xl font-mono font-black text-white tracking-tight">
                    Rs. {loading ? "..." : Number(dbStats.total_spent).toLocaleString()}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#e19e9e]/5 border border-[#e19e9e]/10 text-[#e19e9e] text-xl transition-transform duration-300 group-hover:scale-110">
                  <FiDollarSign />
                </div>
              </div>

            </div>

            {/* TIMELINE LEDGER CONTAINER ELEMENTS */}
            <div className="space-y-5">
              <div className="flex justify-between items-center px-2">
                <h2 className="text-lg font-black flex items-center gap-2 text-white uppercase tracking-tight text-left">
                  <FiActivity className="text-[#e19e9e] text-lg animate-pulse" /> Live Telemetry Log Feed
                </h2>
                <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest bg-white/5 border border-white/5 px-2.5 py-1 rounded-md">
                  Active Filter: All Streams
                </span>
              </div>

              {loading ? (
                <div className="py-24 text-center space-y-4 border border-white/5 bg-white/[0.01] rounded-[2rem] backdrop-blur-sm">
                  <div className="w-10 h-10 border-2 border-dashed border-[#e19e9e] border-t-transparent rounded-full animate-spin mx-auto"></div>
                  <p className="text-[10px] font-mono text-white/30 tracking-widest uppercase animate-pulse">De-serializing Ledger Pipeline Elements Array...</p>
                </div>
              ) : orders.length === 0 ? (
                <div className="bg-white/[0.01] border border-white/[0.04] p-16 rounded-[2.5rem] text-center text-[#e2dbe5]/40 border-dashed flex flex-col items-center justify-center gap-4">
                  <FiAlertOctagon className="text-4xl text-white/20" />
                  <div>
                    <p className="text-lg font-light tracking-wide text-white/80">No transaction logs compiled on this node.</p>
                    <p className="text-[10px] font-mono text-white/20 uppercase mt-1 tracking-widest">Pipeline Cache Memory Blank</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order, index) => {
                    const orderTotal = Number(order?.total_price || order?.price || 0);
                    const formattedDate = order.created_at 
                      ? new Date(order.created_at).toLocaleDateString()
                      : "Active Sync Block";
                    
                    return (
                      <div
                        key={order.id || index}
                        className="bg-gradient-to-b from-white/[0.03] to-transparent border border-white/[0.05] hover:border-white/10 hover:bg-white/[0.015] p-5 rounded-2xl transition-all duration-300 flex flex-col justify-between gap-4 relative overflow-hidden group shadow-lg"
                      >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="flex items-center gap-4 text-left">
                            <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] text-[#dba5be] text-lg shrink-0 group-hover:text-[#e19e9e] group-hover:bg-[#e19e9e]/5 transition-all duration-300">
                              <FiCpu />
                            </div>
                            <div className="space-y-0.5">
                              <p className="font-mono text-sm font-black text-white uppercase tracking-wider group-hover:text-white transition-colors">
                                {order.id ? `#BV-${order.id}` : `NODE-LOG::0x${index + 901}`}
                              </p>
                              <p className="text-[10px] font-mono text-white/40 flex items-center gap-1.5">
                                <FiCalendar className="text-white/20" /> Matrix Registered: {formattedDate}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center justify-between md:justify-end gap-5 border-t md:border-t-0 pt-3 md:pt-0 border-white/[0.05]">
                            <div className="text-left md:text-right space-y-0.5">
                              <span className="text-[8px] uppercase tracking-widest text-white/20 font-black block">Net Quantized Value</span>
                              <p className="text-base font-mono font-black text-white tracking-tight">
                                Rs. {orderTotal.toLocaleString()}
                              </p>
                            </div>
                            
                            <span className="text-[9px] font-mono font-black uppercase tracking-widest text-[#e19e9e] bg-[#e19e9e]/5 px-2.5 py-1.5 rounded-md border border-[#e19e9e]/15 shadow-sm">
                              {order.status || "In Pipeline"}
                            </span>

                            <button
                              onClick={() => navigate("/orders")}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-white/5 bg-black/40 hover:bg-white/10 text-[10px] font-mono font-black uppercase tracking-wider text-[#dba5be] hover:text-white transition-all shadow-inner"
                            >
                              <FiMapPin className="text-[#e19e9e]" /> Inspect Node
                            </button>
                          </div>
                        </div>

                        {/* PARCEL MATERIAL ITEMIZER MATRIX BREAKDOWNS */}
                        {order?.items && order.items.length > 0 && (
                          <div className="mt-1 pt-4 border-t border-white/[0.04] space-y-2.5">
                            <p className="text-[9px] uppercase tracking-widest text-white/30 font-black flex items-center gap-1.5 text-left">
                              <FiBookOpen className="text-xs text-[#dba5be]" /> Parcel Inventory Target Allocation Arrays
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {order.items.map((item, subIdx) => (
                                <div key={subIdx} className="bg-black/30 border border-white/[0.03] px-3 py-2 rounded-xl flex justify-between items-center text-xs font-mono transition-colors hover:border-white/10">
                                  <span className="text-white/60 truncate max-w-[240px] text-left">
                                    {item.book_title}
                                  </span>
                                  <span className="text-[#e19e9e] font-bold text-[11px] shrink-0 bg-white/5 px-2 py-0.5 rounded border border-white/5">
                                    x{item.quantity}
                                  </span>
                                </div>
                              ))}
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
        )}

        {/* TAB TARGET: PARAMETERS / SETTINGS CONFIGURATORS */}
        {activeTab === "settings" && (
          <div className="bg-gradient-to-b from-white/[0.03] to-transparent border border-white/[0.05] rounded-3xl p-6 md:p-8 space-y-6 text-left animate-fadeIn">
            <div>
              <h3 className="text-xl font-black text-white uppercase tracking-tight flex items-center gap-2">
                <FiShield className="text-[#dba5be]" /> Security Clearance Parameters
              </h3>
              <p className="text-xs font-mono text-white/40 mt-1 uppercase">Configure client node encryption layers and clearance matrices</p>
            </div>
            
            <hr className="border-white/[0.05]" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
              <div className="bg-black/20 p-4 rounded-xl border border-white/[0.03] space-y-1">
                <span className="text-white/30 uppercase text-[10px] tracking-wider block">Operator Role Matrix</span>
                <span className="text-white font-bold text-sm uppercase">{user?.role || "Standard Authorized Operator"}</span>
              </div>
              <div className="bg-black/20 p-4 rounded-xl border border-white/[0.03] space-y-1">
                <span className="text-white/30 uppercase text-[10px] tracking-wider block">Network Authorization Signature</span>
                <span className="text-[#e19e9e] truncate block font-bold text-xs">SHA256::0x{localStorage.getItem("token")?.substring(0, 24) || "MISSING"}...</span>
              </div>
            </div>

            <div className="bg-amber-500/5 border border-amber-500/20 rounded-2xl p-4 flex gap-4 items-start">
              <FiAlertOctagon className="text-amber-400 text-xl shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="text-amber-300 font-bold text-xs uppercase font-mono tracking-wider">Critical Configuration Overrides Blocked</h4>
                <p className="text-[11px] text-white/50 leading-relaxed">
                  To recalculate operational values, amend root parameters directly through core endpoint channels. Self-imposed modification arrays require dual security phase signature approvals.
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Profile;