import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { 
  FiTrash2, FiMinus, FiPlus, FiTruck, FiShoppingBag, 
  FiChevronRight, FiCreditCard, FiCpu, FiFileText, FiMapPin, FiUser, FiPhone
} from "react-icons/fi";

function Checkout() {
  const { cart, setCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [delivery, setDelivery] = useState("standard");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ⭐ NEW: SHIPPING DETAILS LAYER LOCAL STATE
  const [shippingInfo, setShippingInfo] = useState({
    fullName: "",
    phone: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    postalCode: "",
  });

  // Handle Input Changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setShippingInfo((prev) => ({ ...prev, [name]: value }));
  };

  // ⭐ QUANTITY ADJUSTMENT CONTROLLER (STAYS LOCAL)
  const updateQty = (id, direction) => {
    if (isSubmitting) return;
    
    const modifiedCart = cart.map((item) => {
      if (item.id === id) {
        const currentQty = item.qty || 1;
        return {
          ...item,
          qty: direction === "inc" ? currentQty + 1 : Math.max(1, currentQty - 1),
        };
      }
      return item;
    });
    setCart(modifiedCart);
  };

  // ⭐ ITEM REMOVAL CONTROLLER (STAYS LOCAL)
  const removeItem = (id) => {
    if (isSubmitting) return;
    const filteredCart = cart.filter((item) => item.id !== id);
    setCart(filteredCart);
    toast.info("Item unlinked from current manifest vector.");
  };

  // METRICS AND INVOICE COMPUTATION ENGINE
  const subtotal = cart.reduce((acc, item) => acc + (item.price * (item.qty || 1)), 0);

  const deliveryCost = 
    delivery === "express" 
      ? 500 
      : delivery === "nextday" 
      ? 1000 
      : 200;

  const totalInvoiceAmount = subtotal + deliveryCost;

  // ⭐ LOCAL RUNTIME CONTROLLER (STAGES DATA AND REROUTES TO SIMULATION)
  const stageOrderAndProceed = (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }

    if (isSubmitting) return;

    if (!cart || cart.length === 0) {
      toast.error("Operation aborted. Manifest ledger contains zero entries.");
      return;
    }

    // 🛡️ FRONTEND COMPLIANCE VALIDATION: Ensure delivery coordinates are populated
    if (
      !shippingInfo.fullName.trim() || 
      !shippingInfo.phone.trim() || 
      !shippingInfo.addressLine1.trim() || 
      !shippingInfo.city.trim()
    ) {
      toast.error("Required tracking vectors missing. Complete shipping matrix profile.");
      return;
    }

    const verificationToken = localStorage.getItem("token");
    if (!verificationToken) {
      toast.error("Security handshake failed. Active session token not found.");
      navigate("/login");
      return;
    }

    // Freeze interactions during context payload generation 
    setIsSubmitting(true);

    try {
      // Map structures carefully including item segments and target logistics info
      const orderPayloadStage = {
        id: `BV-${Math.floor(10000 + Math.random() * 90000)}`,
        items: cart.map((item) => ({
          book_id: item.book_id || item.id || item._id,
          book_title: item.title || item.book_title,
          price: item.price || 0,
          quantity: item.qty || item.quantity || 1,
        })),
        subtotal: subtotal,
        deliveryCost: deliveryCost,
        total_price: totalInvoiceAmount,
        status: "Staged",
        shippingDetails: shippingInfo, // Bundled customer dispatch tracking parameters
        deliveryStrategy: delivery,
        timestamp: new Date().toISOString()
      };

      // Set items to cache frames so PaymentSimulation's useEffect hook pulls them
      localStorage.setItem("pendingOrder", JSON.stringify(orderPayloadStage));
      localStorage.setItem("lastOrder", JSON.stringify(orderPayloadStage));

      toast.success("Transaction matrix staged! Routing to secure payment gateway... 💳");

      // Wipe application shopping context state now that records are cached safely in memory
      setCart([]);

      // Route directly into your payment interface
      navigate("/payment", { replace: true });

    } catch (err) {
      console.error("Context staging failure:", err);
      toast.error("An error occurred while compiling your layout matrix.");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#110b14] text-white font-sans antialiased selection:bg-[#e29f9f]/30 relative pb-20 overflow-x-hidden">
      
      {/* CINEMATIC VECTOR GRAPHICS BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute w-[650px] h-[650px] bg-[#dba4bd]/4 blur-[130px] rounded-full -top-40 -left-20"></div>
        <div className="absolute w-[650px] h-[650px] bg-[#e29f9f]/4 blur-[130px] rounded-full bottom-10 right-10"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      {/* HEADER CONTROL BAR */}
      <header className="border-b border-white/5 bg-black/20 backdrop-blur-md sticky top-0 z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-[#dba4bd]/10 to-[#e29f9f]/10 rounded-xl border border-[#e29f9f]/20">
              <FiCpu className="text-base text-[#e29f9f]" />
            </div>
            <div>
              <span className="text-md font-black tracking-tight bg-gradient-to-r from-[#dba4bd] to-[#fefefe] bg-clip-text text-transparent">BookVerse</span>
              <span className="text-[9px] text-white/30 uppercase tracking-widest font-black block -mt-0.5">Secure Checkout Terminal</span>
            </div>
          </div>
          <div className="text-[10px] bg-white/5 border border-white/10 px-3 py-1 rounded-full font-mono text-white/40 tracking-wider">
            SESSION_STATUS::STAGING_BLOCK
          </div>
        </div>
      </header>

      {/* GRID LAYOUT SPLIT WRAPPER */}
      <main className="max-w-6xl mx-auto px-4 md:px-6 mt-12 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COMPONENT COLUMN: INTERACTIVE ITEM AND LOGISTICS MANAGEMENT (7 COLS) */}
        <section className="lg:col-span-7 space-y-6">
          
          {/* Module: Manifest Records Ledger */}
          <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-6 relative overflow-hidden shadow-2xl">
            <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-white/5">
              <FiShoppingBag className="text-[#dba4bd]" />
              <h2 className="text-lg font-black tracking-tight text-[#fefefe]">Manifest Inventory</h2>
              <span className="ml-auto text-xs font-mono text-white/30">[{cart.length} allocated strings]</span>
            </div>

            <div className="space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <p className="text-sm text-white/30 font-medium">Your localized digital index repository is completely empty.</p>
                  <button 
                    onClick={() => navigate("/")} 
                    className="text-xs text-[#e29f9f] font-bold underline decoration-[#e29f9f]/30 underline-offset-4 hover:text-[#dba4bd] transition-colors"
                  >
                    Sync with main distribution catalog
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-white/[0.01] border border-white/5 hover:border-white/10 transition-colors group">
                    <div className="space-y-1 max-w-sm">
                      <p className="text-sm font-bold tracking-tight text-white/90 group-hover:text-white transition-colors line-clamp-1">{item.title}</p>
                      <p className="text-xs font-mono text-[#dba4bd]/80">Rs. {parseFloat(item.price || 0).toLocaleString()}</p>
                    </div>

                    {/* FIELD CONTROL MANAGEMENT CLUSTER */}
                    <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 pt-3 sm:pt-0 border-white/5">
                      {/* Counter Interactive Element */}
                      <div className="flex items-center gap-1.5 bg-black/40 border border-white/10 p-1 rounded-lg">
                        <button 
                          disabled={isSubmitting}
                          onClick={() => updateQty(item.id, "dec")}
                          className="w-6 h-6 rounded flex items-center justify-center bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-xs transition-colors disabled:opacity-20 disabled:pointer-events-none"
                        >
                          <FiMinus />
                        </button>
                        <span className="w-8 text-center text-xs font-mono font-bold text-white/80">{item.qty || 1}</span>
                        <button 
                          disabled={isSubmitting}
                          onClick={() => updateQty(item.id, "inc")}
                          className="w-6 h-6 rounded flex items-center justify-center bg-white/5 hover:bg-white/10 text-white/60 hover:text-white text-xs transition-colors disabled:opacity-20 disabled:pointer-events-none"
                        >
                          <FiPlus />
                        </button>
                      </div>

                      {/* Decouple Element Action Button */}
                      <button 
                        disabled={isSubmitting}
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-white/30 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all disabled:opacity-20 disabled:pointer-events-none"
                        title="Purge Object Row"
                      >
                        <FiTrash2 className="text-sm" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* ⭐ NEW MODULE: SHIPPING CORRELATION METRIC INPUTS */}
          <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-white/5">
              <FiMapPin className="text-[#dba4bd]" />
              <h2 className="text-lg font-black tracking-tight text-[#fefefe]">Delivery Matrix Destination</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <FiUser className="absolute top-4 left-4 text-white/30 text-xs" />
                <input
                  type="text"
                  name="fullName"
                  placeholder="Recipient Full Name *"
                  disabled={isSubmitting}
                  value={shippingInfo.fullName}
                  onChange={handleInputChange}
                  className="w-full bg-black/40 border border-white/5 focus:border-[#e29f9f]/50 py-3 pl-10 pr-4 rounded-xl text-xs font-mono outline-none transition-all placeholder:text-white/20 text-white"
                />
              </div>

              <div className="relative">
                <FiPhone className="absolute top-4 left-4 text-white/30 text-xs" />
                <input
                  type="text"
                  name="phone"
                  placeholder="Contact Mobile Shard *"
                  disabled={isSubmitting}
                  value={shippingInfo.phone}
                  onChange={handleInputChange}
                  className="w-full bg-black/40 border border-white/5 focus:border-[#e29f9f]/50 py-3 pl-10 pr-4 rounded-xl text-xs font-mono outline-none transition-all placeholder:text-white/20 text-white"
                />
              </div>

              <div className="md:col-span-2">
                <input
                  type="text"
                  name="addressLine1"
                  placeholder="Destination Coordinates (Address Line 1) *"
                  disabled={isSubmitting}
                  value={shippingInfo.addressLine1}
                  onChange={handleInputChange}
                  className="w-full bg-black/40 border border-white/5 focus:border-[#e29f9f]/50 py-3 px-4 rounded-xl text-xs font-mono outline-none transition-all placeholder:text-white/20 text-white"
                />
              </div>

              <div className="md:col-span-2">
                <input
                  type="text"
                  name="addressLine2"
                  placeholder="Building Suite / Sector Alias (Address Line 2)"
                  disabled={isSubmitting}
                  value={shippingInfo.addressLine2}
                  onChange={handleInputChange}
                  className="w-full bg-black/40 border border-white/5 focus:border-[#e29f9f]/50 py-3 px-4 rounded-xl text-xs font-mono outline-none transition-all placeholder:text-white/20 text-white"
                />
              </div>

              <div>
                <input
                  type="text"
                  name="city"
                  placeholder="Target City Network *"
                  disabled={isSubmitting}
                  value={shippingInfo.city}
                  onChange={handleInputChange}
                  className="w-full bg-black/40 border border-white/5 focus:border-[#e29f9f]/50 py-3 px-4 rounded-xl text-xs font-mono outline-none transition-all placeholder:text-white/20 text-white"
                />
              </div>

              <div>
                <input
                  type="text"
                  name="postalCode"
                  placeholder="Postal Zone Identifier"
                  disabled={isSubmitting}
                  value={shippingInfo.postalCode}
                  onChange={handleInputChange}
                  className="w-full bg-black/40 border border-white/5 focus:border-[#e29f9f]/50 py-3 px-4 rounded-xl text-xs font-mono outline-none transition-all placeholder:text-white/20 text-white"
                />
              </div>
            </div>
          </div>

          {/* Module: Logistics Routing Protocols */}
          <div className="bg-white/[0.01] border border-white/5 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center gap-2.5 mb-6 pb-4 border-b border-white/5">
              <FiTruck className="text-[#e29f9f]" />
              <h2 className="text-lg font-black tracking-tight text-[#fefefe]">Dispatch Logistics Protocol</h2>
            </div>

            <div className="space-y-3">
              {/* Option Vector: Standard */}
              <label className="flex items-center gap-4 p-4 rounded-xl bg-black/20 border border-white/5 hover:border-white/10 cursor-pointer transition-all group relative overflow-hidden">
                <input 
                  disabled={isSubmitting}
                  type="radio" 
                  name="delivery_strategy"
                  value="standard" 
                  checked={delivery === "standard"}
                  onChange={(e) => setDelivery(e.target.value)}
                  className="accent-[#e29f9f] w-4 h-4 disabled:opacity-40"
                />
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-white/80 group-hover:text-white">Standard Distribution Network</span>
                    <span className="text-xs font-mono font-bold text-[#dba4bd]">Rs. 200</span>
                  </div>
                  <p className="text-[11px] text-white/40 mt-0.5">Dispatched via regional freight arrays and localized courier streams (3-5 structural loop cycles).</p>
                </div>
              </label>

              {/* Option Vector: Express */}
              <label className="flex items-center gap-4 p-4 rounded-xl bg-black/20 border border-white/5 hover:border-white/10 cursor-pointer transition-all group relative overflow-hidden">
                <input 
                  disabled={isSubmitting}
                  type="radio" 
                  name="delivery_strategy"
                  value="express" 
                  checked={delivery === "express"}
                  onChange={(e) => setDelivery(e.target.value)}
                  className="accent-[#e29f9f] w-4 h-4 disabled:opacity-40"
                />
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-white/80 group-hover:text-white">Accelerated Priority Channel</span>
                    <span className="text-xs font-mono font-bold text-[#dba4bd]">Rs. 500</span>
                  </div>
                  <p className="text-[11px] text-white/40 mt-0.5">High priority sorting index pipelines equipped with active live telemetry tracking (1-2 structural loop cycles).</p>
                </div>
              </label>

              {/* Option Vector: Next Day */}
              <label className="flex items-center gap-4 p-4 rounded-xl bg-black/20 border border-white/5 hover:border-white/10 cursor-pointer transition-all group relative overflow-hidden">
                <input 
                  disabled={isSubmitting}
                  type="radio" 
                  name="delivery_strategy"
                  value="nextday" 
                  checked={delivery === "nextday"}
                  onChange={(e) => setDelivery(e.target.value)}
                  className="accent-[#e29f9f] w-4 h-4 disabled:opacity-40"
                />
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-white/80 group-hover:text-white">Overnight Hyper-Route Drop</span>
                    <span className="text-xs font-mono font-bold text-[#dba4bd]">Rs. 1,000</span>
                  </div>
                  <p className="text-[11px] text-white/40 mt-0.5">Top-tier express prioritization. Node delivery guaranteed within the next direct daylight sweep cycle.</p>
                </div>
              </label>
            </div>
          </div>
        </section>

        {/* RIGHT COMPONENT COLUMN: PRICING LEDGER META PANEL (5 COLS) */}
        <section className="lg:col-span-5 lg:sticky lg:top-24 h-fit">
          <div className="bg-white/[0.01] backdrop-blur-xl border border-white/10 p-6 rounded-[2rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#dba4bd] via-[#fefefe] to-[#e29f9f]"></div>
            
            <div className="flex items-center gap-2 mb-6 pb-3 border-b border-white/5">
              <FiFileText className="text-[#dba4bd]" />
              <h3 className="text-md font-black tracking-tight text-[#fefefe]">Financial Ledger Metrics</h3>
            </div>

            {/* Invoicing Computations Block */}
            <div className="space-y-3.5 mb-6">
              <div className="flex justify-between items-center text-xs">
                <span className="text-white/40 font-medium">Core Content Subtotal</span>
                <span className="font-mono text-white/80">Rs. {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-white/40 font-medium">Logistics Overhead Tariff</span>
                <span className="font-mono text-white/80">Rs. {deliveryCost.toLocaleString()}</span>
              </div>
              
              <div className="border-t border-white/5 my-2 pt-3.5 flex justify-between items-end">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-white/30 block">Aggregate Invoice Sum</span>
                  <span className="text-xs text-white/40 font-medium">System processing fees bundled</span>
                </div>
                <span className="text-2xl font-black font-mono tracking-tight text-[#fefefe] bg-gradient-to-r from-[#fefefe] to-[#dba4bd] bg-clip-text">
                  Rs. {totalInvoiceAmount.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Micro Compliance Callout Frame */}
            <div className="p-3 bg-black/40 border border-white/5 rounded-xl text-[10px] text-white/40 leading-relaxed font-mono mb-6">
              NOTICE:: Staging data frame allocations to localized memory matrices. Actual structural table insertions happen at card signature entry.
            </div>

            {/* Primary Action Button Dispatcher */}
            <button
              onClick={stageOrderAndProceed}
              disabled={!cart || cart.length === 0 || isSubmitting}
              className={`w-full font-black py-4 rounded-xl transition-all duration-500 transform flex items-center justify-center gap-2 shadow-xl text-xs uppercase tracking-widest group
                ${isSubmitting 
                  ? "bg-white/5 text-white/20 cursor-not-allowed shadow-none border border-white/5" 
                  : "bg-gradient-to-r from-[#dba4bd] via-[#e29f9f] to-[#dba4bd] bg-[size:200%_auto] hover:bg-right text-[#110b14] active:scale-[0.98] shadow-[#e29f9f]/10"
                }`}
            >
              <FiCreditCard className="text-sm" />
              {isSubmitting ? "Staging Parameters..." : "Proceed to Payment Matrix"}
              {!isSubmitting && <FiChevronRight className="text-md group-hover:translate-x-1 transition-transform" />}
            </button>
          </div>
        </section>

      </main>
    </div>
  );
}

export default Checkout;