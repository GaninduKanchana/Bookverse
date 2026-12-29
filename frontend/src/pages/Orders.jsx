import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { 
  FiBox, 
  FiClock, 
  FiXCircle, 
  FiBookOpen, 
  FiDollarSign, 
  FiTruck, 
  FiAlertOctagon,
  FiLayers,
  FiActivity,
  FiShield,
  FiUser
} from "react-icons/fi";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // 🔐 STRICT ADMIN ACCOUNT CHECK
  const [isAdmin, setIsAdmin] = useState(() => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");
      return user.role === "admin" || localStorage.getItem("userRole") === "admin";
    } catch (e) {
      return false;
    }
  }); 

  const navigate = useNavigate();

  useEffect(() => {
    fetchUserOrders();
  }, []);

  const fetchUserOrders = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      console.warn("Authentication passport string missing from storage container.");
      toast.error("Session authentication missing. Please log in again.");
      setLoading(false);
      return;
    }

    try {
      // 🌐 GLOBAL LINK CONDITION: 
      // If admin, hit the global administrative endpoint; otherwise, pull standard user records.
      const endpoint = isAdmin 
        ? "http://localhost:5000/api/orders/all" 
        : "http://localhost:5000/api/orders";

      const response = await fetch(endpoint, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}` 
        }
      });

      if (response.status === 401 || response.status === 403) {
        throw new Error("Unauthorized access gateway. Session expired or corrupt.");
      }

      if (!response.ok) {
        throw new Error(`HTTP Endpoint Error: Status ${response.status}`);
      }

      const data = await response.json();
      const rawOrdersArray = Array.isArray(data) ? data : data.orders || data.data || [];
      
      const processedOrders = rawOrdersArray.map(order => {
        const orderId = order.id || order.order_id;
        const rawTotal = Number(order.total_price || order.total || 0);
        const rawDeliveryCost = Number(order.delivery_cost || order.deliveryCost || 0);
        const calculatedSubtotal = order.subtotal !== undefined ? Number(order.subtotal) : Math.max(0, rawTotal - rawDeliveryCost);

        let formattedDate = new Date().toISOString();
        const targetedDateStr = order.created_at || order.order_date || order.date;
        if (targetedDateStr) {
          const parsedTimestamp = Date.parse(targetedDateStr);
          if (!isNaN(parsedTimestamp)) {
            formattedDate = new Date(parsedTimestamp).toISOString();
          }
        }

        const operationalItems = Array.isArray(order.items) 
          ? order.items.map(item => ({
              title: item.book_title || item.title || "Unknown Book Entry",
              qty: item.quantity || item.qty || 1,
              price: Number(item.price || 0).toFixed(2)
            }))
          : [];

        return {
          id: orderId,
          date: formattedDate,
          status: order.status || "Order Received", 
          subtotal: calculatedSubtotal.toFixed(2),
          deliveryCost: rawDeliveryCost.toFixed(2),
          deliveryType: rawDeliveryCost >= 1000 ? "Immediate Next-Day Drop" : rawDeliveryCost >= 500 ? "Express Shift Logistics" : "Standard Transit Protocol",
          total: rawTotal.toFixed(2),
          items: operationalItems,
          // 👤 FIXED MATCHING KEY: Pulls straight from order.username provided by server.js
          userEmail: order.username || order.userEmail || "System Account"
        };
      });

      setOrders(processedOrders);
      setLoading(false);
    } catch (error) {
      console.error("Failed to synchronize orders network map stream:", error);
      toast.error(`Order Pipeline Alert: ${error.message}`);
      setLoading(false);
    }
  };

  const cancelOrder = async (id) => {
    const targetOrder = orders.find(o => o.id === id);
    if (!targetOrder) return;

    // 🛑 UPDATED RULE PROTECTION SHIELD
    // Prevents cancellation if the order has hit "Ready to Ship" or progressed further down the logistics line
    const nonCancellableStatuses = [
      "Ready to Ship",
      "Picked Up",
      "In Transit",
      "Out for Delivery",
      "Delivered"
    ];

    if (nonCancellableStatuses.includes(targetOrder.status)) {
      toast.error("Security Halt: This parcel network allocation has reached our terminal shipping phase and cannot be terminated.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) return;
    
    try {
      const response = await fetch(`http://localhost:5000/api/orders/${id}/cancel`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        }
      });

      if (!response.ok) {
        throw new Error("Failed to process status change cancellation request.");
      }

      const updated = orders.map((order) =>
        order.id === id ? { ...order, status: "Cancelled" } : order
      );
      setOrders(updated);
      toast.success("Order status execution terminated successfully.");
    } catch (err) {
      console.error("Order adjustment write signal error:", err);
      toast.error("Unable to execute order status adjustments.");
    }
  };

  const handleAdminUpdateStatus = async (id, newStatus) => {
    if (!isAdmin) {
      toast.error("Access Refused: Your local profile lacks security clearance required for status manipulation overrides.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const response = await fetch(`http://localhost:5000/api/orders/${id}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (!response.ok) {
        throw new Error("Administrative status alteration packet refused by database server.");
      }

      const updated = orders.map((order) =>
        order.id === id ? { ...order, status: newStatus } : order
      );
      setOrders(updated);
      toast.success(`Pipeline routing status shifted successfully to: ${newStatus}`);
    } catch (err) {
      console.error("Admin alteration error:", err);
      toast.error(`Override Error: ${err.message}`);
    }
  };

  const formatDisplayDate = (dateString) => {
    try {
      const d = new Date(dateString);
      return isNaN(d.getTime()) ? "Date Unverified" : d.toLocaleString();
    } catch (e) {
      return "Date Unverified";
    }
  };

  const handleTrackOrderRedirect = (order) => {
    localStorage.removeItem("currentTrackingStep");
    localStorage.setItem("lastOrder", JSON.stringify(order));
    navigate(`/order-tracking/${order.id}`, { state: { order } });
  };

  const getDeliveryPercentage = (status) => {
    switch(status) {
      case "Order Received": return "15%";
      case "Seller to Pack": return "30%";
      case "Packed": return "45%";
      case "Ready to Ship": return "60%";
      case "Picked Up": return "73%";
      case "In Transit": return "85%";
      case "Out for Delivery": return "95%";
      case "Delivered": return "100%";
      default: return "100%"; 
    }
  };

  return (
    <div className="min-h-screen bg-[#0e0811] text-[#e8e8e8] relative overflow-hidden px-4 md:px-8 py-20 font-sans antialiased pb-32">
      
      <div className="fixed w-[1000px] h-[1000px] bg-[radial-gradient(circle,rgba(219,165,190,0.12)_0%,transparent,70%)] -top-96 -left-48 pointer-events-none rounded-full blur-3xl z-0"></div>
      <div className="fixed w-[900px] h-[900px] bg-[radial-gradient(circle,rgba(225,158,158,0.08)_0%,transparent,75%)] bottom-0 -right-32 pointer-events-none rounded-full blur-3xl z-0"></div>

      {/* LUXURY HERO HEADER AREA */}
      <div className="relative border border-white/[0.05] bg-gradient-to-b from-[#140d18]/70 to-[#0e0811]/40 backdrop-blur-2xl rounded-3xl p-10 md:p-14 max-w-6xl mx-auto mb-16 overflow-hidden text-center flex flex-col items-center shadow-2xl shadow-black/50 z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(222,158,158,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-80"></div>
        
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#dba5be]/30 bg-[#dba5be]/5 text-[#dba5be] text-sm font-black tracking-widest uppercase mb-6 shadow-sm">
          <FiLayers className="text-base text-[#e19e9e]" /> Fulfillment Center Ledger
        </div>

        <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4 text-white max-w-4xl leading-none">
          {isAdmin ? "ALL SYSTEM ORDERS" : "MY ORDERS"}{" "}
          <span className="bg-gradient-to-r from-[#dba5be] via-[#e19e9e] to-[#e8e8e8] bg-clip-text text-transparent bg-[length:200%_auto]">DASHBOARD</span>
        </h1>
        <p className="text-[#e8e8e8]/60 text-lg font-light max-w-2xl tracking-wide px-4">
          {isAdmin 
            ? "Global control ledger. Inspecting all distributed network order acquisitions." 
            : "Monitor your asset acquisitions, real-time dispatch progress, and historical logs."}
        </p>

        {isAdmin && (
          <div className="mt-6 flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-emerald-400 border border-emerald-500/20 bg-emerald-500/5 px-4 py-1.5 rounded-xl shadow-inner">
            <FiShield className="text-sm animate-pulse" /> Administrative Terminal Override Root Enabled
          </div>
        )}
      </div>

      {/* ORDERS STACK INDEX */}
      <div className="max-w-6xl mx-auto space-y-8 relative z-10">

        {loading ? (
          <div className="text-center font-mono text-xs text-white/30 p-12">
            Loading active server node allocations...
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white/[0.01] border border-white/[0.03] p-16 rounded-3xl text-center text-[#e8e8e8]/40 border-dashed flex flex-col items-center justify-center gap-4">
            <FiAlertOctagon className="text-4xl text-white/20" />
            <div>
              <p className="text-xl font-light tracking-wide">No transaction allocations found in your history log.</p>
              <p className="text-xs font-mono text-white/20 uppercase mt-2 tracking-widest">Pipeline Stack Empty</p>
            </div>
          </div>
        ) : (
          orders.map((order, index) => (

            <div
              key={order.id || index}
              className="bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-2xl border border-white/[0.05] rounded-3xl p-6 md:p-8 hover:border-white/10 transition-all duration-300 shadow-xl shadow-black/40"
            >

              {/* TOP DATA ROW BAR */}
              <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 pb-6 border-b border-white/[0.04]">

                <div className="flex items-center gap-4">
                  <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/10 text-[#e19e9e] text-2xl">
                    <FiBox />
                  </div>
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-lg md:text-xl font-mono font-black text-white uppercase tracking-wider">
                        Log Vector: <span className="text-[#dba5be]">#{order.id}</span>
                      </h2>
                      
                      {/* 👤 HIGH VISIBILITY ADMIN USER METADATA TAG */}
                      {isAdmin && order.userEmail && (
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border border-emerald-500/20 bg-emerald-500/5 font-mono text-xs font-bold text-emerald-400">
                          <FiUser className="text-xs" /> {order.userEmail}
                        </div>
                      )}
                    </div>
                    <p className="text-sm font-mono text-white/40 flex items-center gap-1.5">
                      <FiClock className="text-xs" /> {formatDisplayDate(order.date)}
                    </p>
                  </div>
                </div>

                {/* CONTROL BUTTON ACTIONS CONTAINER */}
                <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
                  
                  {isAdmin ? (
                    <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-xl">
                      <span className="text-[10px] font-mono uppercase text-[#dba5be]">Update State:</span>
                      <select 
                        value={order.status}
                        onChange={(e) => handleAdminUpdateStatus(order.id, e.target.value)}
                        className="bg-transparent border-none outline-none font-mono font-black text-xs uppercase tracking-wider text-white cursor-pointer"
                      >
                        <option value="Order Received" className="bg-[#140d18] text-white">Order Received</option>
                        <option value="Seller to Pack" className="bg-[#140d18] text-white">Seller to Pack</option>
                        <option value="Packed" className="bg-[#140d18] text-white">Packed</option>
                        <option value="Ready to Ship" className="bg-[#140d18] text-white">Ready to Ship</option>
                        <option value="Picked Up" className="bg-[#140d18] text-white">Picked Up</option>
                        <option value="In Transit" className="bg-[#140d18] text-white">In Transit</option>
                        <option value="Out for Delivery" className="bg-[#140d18] text-white">Out for Delivery</option>
                        <option value="Delivered" className="bg-[#140d18] text-emerald-400 font-bold">Delivered</option>
                        <option value="Cancelled" className="bg-[#140d18] text-red-400">Cancelled</option>
                      </select>
                    </div>
                  ) : (
                    <span
                      className={`px-4 py-1.5 rounded-full font-mono font-black text-xs uppercase tracking-widest border
                        ${
                          order.status === "Cancelled"
                            ? "bg-red-500/10 border-red-500/30 text-red-400"
                            : ["Out for Delivery", "Delivered"].includes(order.status)
                            ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                            : ["Picked Up", "In Transit"].includes(order.status)
                            ? "bg-blue-500/10 border-blue-500/30 text-blue-400"
                            : "bg-[#e19e9e]/10 border-[#e19e9e]/20 text-[#e19e9e]"
                        }`}
                    >
                      {order.status}
                    </span>
                  )}

                  {order.status !== "Cancelled" && (
                    <button
                      onClick={() => handleTrackOrderRedirect(order)}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#dba5be]/20 to-[#e19e9e]/20 hover:from-[#dba5be]/30 hover:to-[#e19e9e]/30 border border-[#e19e9e]/30 text-xs font-mono font-black uppercase tracking-widest text-white transition-all duration-300 shadow-md shadow-black/20 hover:scale-[1.02]"
                    >
                      <FiActivity className="text-sm text-[#dba5be]" /> Track Order
                    </button>
                  )}

                  {/* 🛑 CONDITIONAL RENDER UPDATE */}
                  {/* Keep button open for "Order Received", "Seller to Pack", and "Packed" states */}
                  {!["Ready to Ship", "Picked Up", "In Transit", "Out for Delivery", "Delivered", "Cancelled"].includes(order.status) ? (
                    <button
                      onClick={() => cancelOrder(order.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-transparent hover:border-red-500/20 text-xs font-mono font-black uppercase tracking-widest text-red-400 hover:bg-red-500/5 transition-all"
                    >
                      <FiXCircle className="text-sm" /> Terminate Order
                    </button>
                  ) : (
                    order.status !== "Cancelled" && (
                      <span className="text-[10px] font-mono opacity-30 uppercase tracking-wider select-none px-2">
                        Locked ({order.status === "Delivered" ? "Completed" : "In Transit"})
                      </span>
                    )
                  )}
                </div>
              </div>

              {/* FINANCIAL BREAKDOWN MATRIX GRID */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                <div className="bg-white/[0.01] border border-white/[0.03] p-5 rounded-2xl">
                  <p className="text-xs font-mono text-white/40 uppercase tracking-wider">Subtotal Ledger</p>
                  <p className="text-xl font-black text-white mt-1">Rs. {Number(order.subtotal).toLocaleString()}</p>
                </div>

                <div className="bg-white/[0.01] border border-white/[0.03] p-5 rounded-2xl">
                  <p className="text-xs font-mono text-white/40 uppercase tracking-wider">Transit Protocol</p>
                  <p className="text-xl font-black text-white mt-1 truncate">
                    {order.deliveryType} <span className="text-xs text-[#dba5be] font-mono font-normal">(Rs. {Number(order.deliveryCost).toLocaleString()})</span>
                  </p>
                </div>

                <div className="bg-white/[0.01] border border-white/[0.03] p-5 rounded-2xl relative overflow-hidden group">
                  <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#e19e9e]/5 to-transparent pointer-events-none"></div>
                  <p className="text-xs font-mono text-[#e19e9e] uppercase tracking-wider flex items-center gap-1">
                    <FiDollarSign className="text-xs" /> Total Settled
                  </p>
                  <p className="text-2xl font-black text-white mt-0.5">
                    Rs. {Number(order.total).toLocaleString()}
                  </p>
                </div>
              </div>

              {/* MANIFESTED REPOSITORY ITEMS */}
              <div className="mt-6">
                <h3 className="text-sm font-mono font-bold uppercase tracking-wider mb-3 text-white/50 flex items-center gap-2">
                  <FiBookOpen className="text-[#dba5be]" /> Item Manifest Content
                </h3>

                <div className="space-y-2 max-h-44 overflow-y-auto pr-2 scrollbar-thin">
                  {order.items?.map((item, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center bg-white/[0.01] border border-white/[0.03] p-3.5 rounded-xl hover:bg-white/[0.03] transition-colors"
                    >
                      <span className="text-base font-medium text-white/80 select-text pr-4">{item.title}</span>
                      <span className="font-mono text-sm font-bold text-[#e19e9e] shrink-0 bg-white/[0.02] px-3 py-1 rounded-lg border border-white/[0.05]">
                        {item.qty} <span className="text-white/30 font-normal">×</span> Rs. {Number(item.price).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* RUNTIME DELIVERY PROGRESS STATUS BAR */}
              <div className="mt-8 pt-6 border-t border-white/[0.03]">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-xs font-mono text-white/40 uppercase tracking-wider flex items-center gap-1.5">
                    <FiTruck className="text-[#dba5be]" /> Transmission Progress
                  </p>
                  <span className="text-[10px] font-mono text-white/20 uppercase tracking-widest hidden sm:inline">
                    State Machine Node: Tracked
                  </span>
                </div>

                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden p-[1px]">
                  <div
                    className={`h-full rounded-full transition-all duration-500
                      ${
                        order.status === "Cancelled"
                          ? "bg-gradient-to-r from-red-600 to-red-400"
                          : ["Out for Delivery", "Delivered"].includes(order.status)
                          ? "bg-gradient-to-r from-emerald-500 to-teal-400"
                          : "bg-gradient-to-r from-[#dba5be] via-[#e19e9e] to-[#e8e8e8]"
                      }`}
                    style={{
                      width: order.status === "Cancelled" ? "100%" : getDeliveryPercentage(order.status),
                    }}
                  ></div>
                </div>

                <div className="flex justify-between text-[10px] font-mono text-white/30 uppercase mt-2 tracking-widest">
                  <span className={order.status === "Order Received" ? "text-[#e19e9e] font-bold" : ""}>Received</span>
                  <span className={["Seller to Pack", "Packed", "Ready to Ship"].includes(order.status) ? "text-[#dba5be] font-bold" : ""}>Processing</span>
                  <span className={["Picked Up", "In Transit"].includes(order.status) ? "text-blue-400 font-bold" : ""}>In Transit</span>
                  <span className={["Out for Delivery", "Delivered"].includes(order.status) ? "text-emerald-400 font-bold" : ""}>
                    {order.status === "Delivered" ? "🎉 Delivered" : "Out for Delivery"}
                  </span>
                </div>
              </div>

            </div>
          ))
        )}

      </div>
    </div>
  );
}

export default Orders;