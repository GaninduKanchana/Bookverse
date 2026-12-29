import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { 
  FiCreditCard, FiUser, FiCalendar, FiLock, FiShield, 
  FiCpu, FiArrowRight, FiInfo, FiShoppingBag, FiFileText
} from "react-icons/fi";

// Imported react-icons to serve as high-end premium network logo matrices
import { FaCcVisa, FaCcMastercard } from "react-icons/fa";

function PaymentSimulation() {
  const navigate = useNavigate();
  const [flipped, setFlipped] = useState(false);
  const [order, setOrder] = useState(null);

  const [card, setCard] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });

  useEffect(() => {
    // Check both potential storage nodes safely
    const storedOrder = localStorage.getItem("pendingOrder") || localStorage.getItem("lastOrder");
    if (storedOrder) {
      try {
        setOrder(JSON.parse(storedOrder));
      } catch (err) {
        console.error("Error compilation during parsing storage frames:", err);
      }
    }
  }, []);

  // FIX: Dynamic Card Issuer Network Token Scanner Mapping (IIN Industry Signatures)
  const getCardNetworkType = (cardNumberString) => {
    const cleanDigits = cardNumberString.replace(/\D/g, "");
    
    if (cleanDigits.startsWith("4")) {
      return "visa";
    }
    if (/^(5[1-5]|2[2-7])/.test(cleanDigits)) {
      return "mastercard";
    }
    return "unknown";
  };

  const currentNetwork = getCardNetworkType(card.number);

  // Format utility logic mapping spaces dynamically for UI preview display
  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      return parts.join(" ");
    } else {
      return v;
    }
  };

  const validateCard = () => {
    const errors = [];
    const cleanNumber = card.number.replace(/\s/g, "");
    
    if (!/^\d{16}$/.test(cleanNumber)) errors.push("Card number must contain exactly 16 digits.");
    if (!card.name.trim()) errors.push("Identity holder authorization signature is required.");
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(card.expiry)) errors.push("Expiry metrics layout must map to MM/YY format.");
    if (!/^\d{3}$/.test(card.cvv)) errors.push("Security verification token (CVV) must be 3 digits.");
    return errors;
  };

  const handlePay = async (e) => {
    e.preventDefault();
    const errors = validateCard();

    if (errors.length > 0) {
      errors.forEach((err) => toast.error(err));
      return;
    }

    // Capture safety validation strings for authorization handshake channels
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Security authorization token missing. Please log in again.");
      return;
    }

    // Compile transactional dataset parameters to map directly to DB relational schema tables
    const transactionPayload = {
      items: (order?.items || []).map(item => ({
        book_id: item.book_id || item.id || item._id, // Fallback chain to resolve your cart context identity
        book_title: item.book_title || item.title,
        price: item.price || 0,
        quantity: item.quantity || item.qty || 1
      })),
      total_price: displayTotal,
      deliveryCost: displayDelivery,
      subtotal: displaySubtotal
    };

    try {
      // Fire payload matrix directly into our live relational schema endpoint
      const response = await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(transactionPayload)
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // Clear runtime state indicators on successful backend logging execution
        localStorage.removeItem("pendingOrder");
        toast.success("Payment Matrix Authorized & Database Ledger Synchronized! 💳🎉");
        setTimeout(() => navigate("/"), 1500); // Reroute to base dashboard node
      } else {
        toast.error(result.message || "An exception was encountered processing authorization tables.");
      }
    } catch (err) {
      console.error("[NETWORK ERROR]:", err);
      toast.error("Network infrastructure pipeline communication drop.");
    }
  };

  // Safe calculated fallbacks to ensure zero toLocaleString execution crashes
  const displayTotal = order?.total_price || order?.total || 0;
  const displayDelivery = order?.deliveryCost || 0;
  const displaySubtotal = order?.subtotal || (displayTotal - displayDelivery);

  if (!order) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-white bg-[#110b14] font-sans">
        <div className="p-6 bg-white/5 border border-white/10 rounded-2xl max-w-sm text-center space-y-4 shadow-xl">
          <FiInfo className="text-2xl text-[#e29f9f] mx-auto animate-bounce" />
          <p className="text-sm text-white/60 font-medium">No active transactional checkout manifest found in this session block.</p>
          <button 
            onClick={() => navigate("/")} 
            className="w-full bg-white/5 border border-white/10 hover:bg-white/10 py-2.5 rounded-xl text-xs font-bold transition-all"
          >
            Return to Dashboard Node
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0e0812] text-white font-sans antialiased selection:bg-[#e29f9f]/30 flex flex-col relative overflow-x-hidden">
      
      {/* RICH CINEMATIC AMBIENT BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute w-[700px] h-[700px] bg-[#dba4bd]/10 blur-[150px] rounded-full -top-60 -left-40 animate-[pulse_8s_ease-in-out_infinite]"></div>
        <div className="absolute w-[700px] h-[700px] bg-[#e29f9f]/8 blur-[160px] rounded-full -bottom-20 -right-20 animate-[pulse_10s_ease-in-out_infinite_2s]"></div>
        <div className="absolute w-[400px] h-[400px] bg-[#7c3aed]/5 blur-[120px] rounded-full top-1/2 left-1/3 -translate-y-1/2"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff01_1px,transparent_1px)] bg-[size:32px_32px]"></div>
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#0e0812] opacity-70"></div>
      </div>

      {/* TOP NAVIGATION BANNER */}
      <header className="border-b border-white/5 bg-black/30 backdrop-blur-xl sticky top-0 z-50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-[#dba4bd]/10 to-[#e29f9f]/10 rounded-xl border border-[#e29f9f]/20">
              <FiCpu className="text-base text-[#e29f9f]" />
            </div>
            <div>
              <span className="text-md font-black tracking-tight bg-gradient-to-r from-[#dba4bd] to-[#fefefe] bg-clip-text text-transparent">BookVerse</span>
              <span className="text-[9px] text-white/30 uppercase tracking-widest font-black block -mt-0.5">Secure Gateway</span>
            </div>
          </div>
          <div className="text-[10px] bg-white/5 border border-white/10 px-3 py-1 rounded-full font-mono text-white/40 flex items-center gap-1.5 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span> SYSTEM_ENCRYPTED::TLS_1.3
          </div>
        </div>
      </header>

      {/* THREE-PANEL GRID LAYOUT */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 md:px-6 py-10 md:py-14 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: INTERACTIVE CARD MECHANICS & LEDGER METRICS */}
        <section className="lg:col-span-7 space-y-6 flex flex-col items-center lg:items-stretch">
          
          {/* Card Engine Viewport */}
          <div className="w-full flex justify-center py-6 bg-white/[0.01] border border-white/5 rounded-3xl backdrop-blur-md relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] to-transparent pointer-events-none"></div>
            
            <div
              className="relative w-full max-w-[340px] h-56 transition-transform duration-700"
              style={{
                transformStyle: "preserve-3d",
                transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
              }}
            >
              <div className="absolute inset-4 bg-[#e29f9f]/10 blur-2xl rounded-2xl pointer-events-none -z-10"></div>

              {/* CARD FRONT FACE */}
              <div
                className="absolute inset-0 rounded-[1.5rem] p-6 text-white overflow-hidden shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] border border-white/10 transition-all duration-500"
                style={{
                  // FIX: Alternates background ambient profiles gracefully matching active scanner states
                  background: currentNetwork === "visa"
                    ? "linear-gradient(135deg, #0b1a30 0%, #112d55 50%, #1a447e 100%)" // Deep Premium Sapphire Blue for Visa
                    : currentNetwork === "mastercard"
                    ? "linear-gradient(135deg, #231211 0%, #3d1b16 50%, #5c2419 100%)" // Crimson Burgundy for Mastercard
                    : "linear-gradient(135deg, #160f1d 0%, #2a1936 50%, #462147 100%)", // Base Shard Colorway
                  backfaceVisibility: "hidden",
                }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>
                <div className="flex justify-between items-start relative z-10">
                  
                  {/* FIX: Reactive Branding Token Injection Framework */}
                  <div>
                    {currentNetwork === "visa" && (
                      <div className="flex items-center gap-1.5 text-white animate-fadeIn">
                        <FaCcVisa className="text-3xl text-white drop-shadow" />
                        <span className="text-[8px] tracking-widest text-sky-300 font-black uppercase">Sapphire Node</span>
                      </div>
                    )}
                    {currentNetwork === "mastercard" && (
                      <div className="flex items-center gap-1.5 text-white animate-fadeIn">
                        <FaCcMastercard className="text-3xl text-white drop-shadow" />
                        <span className="text-[8px] tracking-widest text-orange-400 font-black uppercase">Apex Shard</span>
                      </div>
                    )}
                    {currentNetwork === "unknown" && (
                      <div>
                        <p className="text-xl font-black tracking-[4px] bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">CREDIT</p>
                        <p className="text-[8px] tracking-widest text-[#e29f9f] font-black uppercase mt-0.5">Quantum Core</p>
                      </div>
                    )}
                  </div>
                  
                  <p className="text-[10px] font-mono tracking-wider bg-white/5 px-2 py-0.5 border border-white/10 rounded uppercase text-white/40">DEBIT</p>
                </div>

                <div className="mt-5 w-11 h-8 relative z-10 bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-500 rounded-md shadow-md overflow-hidden p-1 flex flex-wrap gap-0.5 opacity-90">
                  <div className="w-full h-[1px] bg-black/10"></div>
                  <div className="w-1/3 h-full bg-black/5 border-r border-black/10"></div>
                  <div className="w-1/3 h-full bg-black/5"></div>
                </div>

                <div className="mt-5 relative z-10 font-mono tracking-[3px] text-md text-white/90 drop-shadow-md">
                  {card.number ? formatCardNumber(card.number) : "•••• •••• •••• ••••"}
                </div>

                <div className="mt-5 flex justify-between items-end relative z-10 border-t border-white/5 pt-3">
                  <div className="max-w-[180px]">
                    <p className="text-[8px] uppercase tracking-widest text-white/30 font-bold">Node Identity</p>
                    <p className="font-mono text-xs text-white/80 font-bold uppercase truncate mt-0.5">{card.name || "YOUR NAME"}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[8px] uppercase tracking-widest text-white/30 font-bold">Expiry</p>
                    <p className="font-mono text-xs text-white/80 font-bold mt-0.5">{card.expiry || "MM/YY"}</p>
                  </div>
                </div>
              </div>

              {/* CARD BACK FACE */}
              <div
                className="absolute inset-0 rounded-[1.5rem] p-6 text-white shadow-[0_25px_60px_-15px_rgba(0,0,0,0.6)] border border-white/10 overflow-hidden"
                style={{
                  background: currentNetwork === "visa"
                    ? "linear-gradient(135deg, #0b1a30 0%, #112d55 50%, #1a447e 100%)"
                    : currentNetwork === "mastercard"
                    ? "linear-gradient(135deg, #231211 0%, #3d1b16 50%, #5c2419 100%)"
                    : "linear-gradient(135deg, #160f1d 0%, #2a1936 50%, #462147 100%)",
                  transform: "rotateY(180deg)",
                  backfaceVisibility: "hidden",
                }}
              >
                <div className="bg-black/80 h-11 -mx-6 mt-2 border-y border-white/5 shadow-inner"></div>
                <div className="mt-6 flex justify-between items-center">
                  <div className="flex-1 mr-4">
                    <p className="text-[8px] font-black uppercase tracking-wider text-white/30 mb-1">Authorized Encryption Signature</p>
                    <div className="h-9 bg-gradient-to-r from-white/10 to-white/20 rounded-lg border border-white/5 relative flex items-center pl-3">
                      <span className="font-serif italic text-white/20 text-xs tracking-wider select-none">BookVerse Core</span>
                    </div>
                  </div>
                  <div className="w-16 text-center">
                    <p className="text-[8px] font-black uppercase tracking-wider text-white/30 mb-1">CVV Code</p>
                    <div className="bg-[#e29f9f] text-[#110b14] py-2 rounded-lg font-mono font-black text-xs shadow-inner tracking-widest">
                      {card.cvv || "•••"}
                    </div>
                  </div>
                </div>
                <div className="mt-8 flex items-center justify-center gap-1.5 text-[9px] font-mono text-white/20 uppercase tracking-widest">
                  <FiShield className="text-white/30" /> Decentralized Sandbox Loop
                </div>
              </div>
            </div>
          </div>

          {/* DYNAMIC CART ITEM PREVIEW MANIFEST */}
          <div className="w-full bg-white/[0.01] border border-white/5 rounded-2xl p-5 backdrop-blur-md">
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/5">
              <FiShoppingBag className="text-[#dba4bd] text-sm" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-white/70">Compiling Manifest Registry</h3>
            </div>
            
            <div className="max-h-48 overflow-y-auto space-y-2.5 pr-2 custom-scrollbar">
              {order.items && order.items.length > 0 ? (
                order.items.map((item, index) => (
                  <div key={item.id || index} className="flex justify-between items-center bg-black/20 border border-white/[0.03] p-3 rounded-xl">
                    <div>
                      <h4 className="text-xs font-bold text-white/90 truncate max-w-[240px]">{item.book_title || item.title}</h4>
                      <p className="text-[10px] text-white/40 font-mono mt-0.5">Unit cost allocation: Rs. {(item.price || 0).toLocaleString()}</p>
                    </div>
                    <span className="text-xs font-mono bg-white/5 border border-white/10 px-2 py-0.5 rounded text-white/60">
                      qty: {item.quantity || item.qty || 1}
                    </span>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-xs text-white/30 font-mono">Single row distribution entity tracking</div>
              )}
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: SECURE PAYMENT TERMINAL INPUT */}
        <section className="lg:col-span-5 w-full">
          <div className="bg-white/[0.01] backdrop-blur-2xl border border-white/10 p-8 rounded-[2rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#dba4bd] via-[#fefefe] to-[#e29f9f]"></div>

            <div className="mb-6">
              <h2 className="text-2xl font-black tracking-tight text-[#fefefe]">Secure Processing</h2>
              <p className="text-xs text-white/40 mt-1 font-medium tracking-wide">Enter valid allocation network parameters to clear balance invoices.</p>
            </div>

            <form onSubmit={handlePay} className="space-y-4">
              
              {/* Card Number Input Area */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center px-1">
                  <label htmlFor="card-num-node" className="text-[10px] font-bold uppercase tracking-widest text-white/40 block">
                    Primary Account Key String
                  </label>
                  
                  {/* Inline text identifier loop */}
                  {currentNetwork !== "unknown" && (
                    <span className="text-[9px] font-mono font-bold tracking-wider uppercase text-[#e29f9f] bg-[#e29f9f]/10 px-2 py-0.5 rounded animate-fadeIn">
                      Network: {currentNetwork}
                    </span>
                  )}
                </div>
                
                <div className="relative group/input">
                  <input
                    id="card-num-node"
                    type="text"
                    maxLength={19}
                    placeholder="Enter 16 digit card string..."
                    className="w-full p-3.5 pl-11 bg-black/40 border border-white/10 rounded-xl focus:border-[#e29f9f] focus:bg-black/60 outline-none text-white text-xs transition-all duration-300 placeholder:text-white/20 font-mono tracking-wider font-semibold"
                    value={formatCardNumber(card.number)}
                    // FIX: Replaced explicit inline map regex with sanitized numeric capturing values
                    onChange={(e) => setCard({ ...card, number: e.target.value.replace(/\D/g, "") })}
                  />
                  
                  {/* FIX: Changes left tracking prefix icon dynamically matching current issuer evaluation state */}
                  {currentNetwork === "visa" && (
                    <FaCcVisa className="absolute left-4 top-[15px] text-[#e29f9f] text-base transition-all scale-110 animate-fadeIn" />
                  )}
                  {currentNetwork === "mastercard" && (
                    <FaCcMastercard className="absolute left-4 top-[15px] text-orange-400 text-base transition-all scale-110 animate-fadeIn" />
                  )}
                  {currentNetwork === "unknown" && (
                    <FiCreditCard className="absolute left-4 top-4 text-white/30 group-focus-within/input:text-[#e29f9f] transition-colors text-sm" />
                  )}
                </div>
              </div>

              {/* Holder Name Input Area */}
              <div className="space-y-1.5">
                <label htmlFor="card-name-node" className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1 block">
                  Identity Holder Signature
                </label>
                <div className="relative group/input">
                  <input
                    id="card-name-node"
                    type="text"
                    placeholder="E.g., ALEXANDER VANCE"
                    className="w-full p-3.5 pl-11 bg-black/40 border border-white/10 rounded-xl focus:border-[#e29f9f] focus:bg-black/60 outline-none text-white text-xs transition-all duration-300 placeholder:text-white/20 font-medium uppercase tracking-wide"
                    value={card.name}
                    onChange={(e) => setCard({ ...card, name: e.target.value })}
                  />
                  <FiUser className="absolute left-4 top-4 text-white/30 group-focus-within/input:text-[#e29f9f] transition-colors text-sm" />
                </div>
              </div>

              {/* Expiry and CVV Fields Row Grid */}
              <div className="grid grid-cols-2 gap-4">
                
                {/* Expiry Input Area */}
                <div className="space-y-1.5">
                  <label htmlFor="card-exp-node" className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1 block">
                    Valid End-Cycle
                  </label>
                  <div className="relative group/input">
                    <input
                      id="card-exp-node"
                      type="text"
                      maxLength={5}
                      placeholder="MM/YY"
                      className="w-full p-3.5 pl-11 bg-black/40 border border-white/10 rounded-xl focus:border-[#e29f9f] focus:bg-black/60 outline-none text-white text-xs transition-all duration-300 placeholder:text-white/20 font-mono font-semibold"
                      value={card.expiry}
                      onChange={(e) => {
                        let val = e.target.value.replace(/\D/g, "");
                        if (val.length > 2) {
                          val = val.substring(0,2) + "/" + val.substring(2,4);
                        }
                        setCard({ ...card, expiry: val });
                      }}
                    />
                    <FiCalendar className="absolute left-4 top-4 text-white/30 group-focus-within/input:text-[#e29f9f] transition-colors text-sm" />
                  </div>
                </div>

                {/* CVV Input Area */}
                <div className="space-y-1.5">
                  <label htmlFor="card-cvv-node" className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1 block">
                    Security Token
                  </label>
                  <div className="relative group/input">
                    <input
                      id="card-cvv-node"
                      type="password"
                      maxLength={3}
                      placeholder="•••"
                      className="w-full p-3.5 pl-11 bg-black/40 border border-white/10 rounded-xl focus:border-[#e29f9f] focus:bg-black/60 outline-none text-white text-xs transition-all duration-300 placeholder:text-white/20 font-mono tracking-widest font-black"
                      value={card.cvv}
                      onFocus={() => setFlipped(true)}
                      onBlur={() => setFlipped(false)}
                      onChange={(e) => setCard({ ...card, cvv: e.target.value.replace(/\D/g, "") })}
                    />
                    <FiLock className="absolute left-4 top-4 text-white/30 group-focus-within/input:text-[#e29f9f] transition-colors text-sm" />
                  </div>
                </div>

              </div>

              {/* Order Calculations Summary Panel */}
              <div className="bg-black/30 border border-white/5 rounded-xl p-4 mt-2 space-y-2">
                <div className="flex justify-between text-[11px] text-white/40">
                  <span className="flex items-center gap-1"><FiFileText /> Invoice Reference</span>
                  <span className="font-mono">{order?.id || "BV-PENDING_COMMIT"}</span>
                </div>
                <div className="flex justify-between items-end border-t border-white/5 pt-2 mt-1">
                  <span className="text-[10px] uppercase font-bold tracking-wider text-white/40">Gross Charge</span>
                  <span className="text-xl font-black text-[#e29f9f] font-mono">Rs. {displayTotal.toLocaleString()}</span>
                </div>
              </div>

              {/* Authorization Submission Trigger Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[#dba4bd] via-[#e29f9f] to-[#dba4bd] bg-[size:200%_auto] hover:bg-right text-[#110b14] font-black py-4 rounded-xl transition-all duration-500 transform active:scale-[0.98] flex items-center justify-center gap-2 shadow-xl shadow-[#e29f9f]/10 text-xs uppercase tracking-widest group"
              >
                Authorize Invoice Payment
                <FiArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </section>

      </main>
    </div>
  );
}

export default PaymentSimulation;