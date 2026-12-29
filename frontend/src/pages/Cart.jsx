import { useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import {
  FiShoppingCart,
  FiLayers,
  FiMinus,
  FiPlus,
  FiTrash2,
  FiFileText,
  FiCreditCard,
  FiShield,
  FiShoppingBag,
  FiArrowRight,
} from "react-icons/fi";

function Cart() {
  const { cart, removeFromCart, increaseQty, decreaseQty } =
    useContext(CartContext);

  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) navigate("/login");
  }, [navigate]);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    /* GRADIENT CANVAS BACKGROUND SYSTEM */
    <div className="min-h-screen bg-[#0e0811] text-[#e8e8e8] relative overflow-hidden pb-32">

      {/* Primary Dynamic Mesh Blends using your exact hex color parameters */}
      <div className="absolute w-[900px] h-[900px] bg-[radial-gradient(circle,rgba(219,165,190,0.15)_0%,transparent_70%)] -top-96 -left-48 pointer-events-none rounded-full blur-2xl"></div>
      <div className="absolute w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(225,158,158,0.12)_0%,transparent_75%)] top-[20%] -right-32 pointer-events-none rounded-full blur-3xl"></div>
      <div className="absolute w-[900px] h-[900px] bg-[radial-gradient(circle,rgba(232,232,232,0.04)_0%,transparent_60%)] bottom-12 left-1/4 pointer-events-none rounded-full blur-2xl"></div>

      {/* LUXURY HERO HEADER AREA */}
      <div className="relative border-b border-white/[0.05] bg-gradient-to-b from-[#140d18]/70 to-[#0e0811]/40 backdrop-blur-2xl rounded-3xl p-8 md:p-16 max-w-6xl mx-auto mt-16 mb-16 overflow-hidden text-center flex flex-col items-center shadow-2xl shadow-black/50">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(225,158,158,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-80"></div>
        
        {/* Micro Pill Layout Header */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#dba5be]/30 bg-[#dba5be]/5 text-[#dba5be] text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
          <FiLayers className="text-xs text-[#e19e9e]" /> Procurement Buffer Stage
        </div>

        <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase mb-4 text-white flex items-center gap-3">
          SHOPPING <span className="bg-gradient-to-r from-[#dba5be] via-[#e19e9e] to-[#e8e8e8] bg-clip-text text-transparent bg-[length:200%_auto]">CART</span>
          <FiShoppingCart className="text-[#dba5be] text-3xl md:text-4xl" />
        </h1>

        <p className="text-[#e8e8e8]/70 text-base md:text-lg font-light max-w-xl leading-relaxed tracking-wide px-4">
          Review staged index allocations and quantity coefficients before routing data to the main execution gateway.
        </p>
      </div>

      {/* CONTENT PROCUREMENT TRACK */}
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">

        {/* LEFT COMPONENT: STAGED CART ITEMS */}
        <div className="md:col-span-2 space-y-4">
          {cart.length === 0 ? (
            
            /* PREMIUM EMPTY STATE BLOCK */
            <div className="text-center border border-white/5 bg-white/[0.01] backdrop-blur-md rounded-2xl p-16 flex flex-col items-center shadow-xl">
              <div className="w-16 h-16 rounded-full bg-white/[0.02] border border-white/10 flex items-center justify-center text-2xl text-[#e19e9e] mb-4">
                <FiShoppingBag />
              </div>
              <h3 className="text-lg font-bold text-white uppercase tracking-wide">Procurement Cart Unallocated</h3>
              <p className="text-[#e8e8e8]/50 text-sm font-light mt-1 max-w-xs">
                No active indices have been pushed to the checkout cache object.
              </p>
              <Link
                to="/books"
                className="mt-6 inline-flex items-center gap-2 bg-gradient-to-r from-[#dba5be] to-[#e19e9e] text-black px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-transform duration-300 hover:scale-105"
              >
                Explore Books <FiArrowRight />
              </Link>
            </div>

          ) : (
            
            cart.map((item) => (
              <div
                key={item.id}
                className="bg-white/[0.02] backdrop-blur-md border border-white/5 p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-white/10 transition-all duration-300"
              >
                
                {/* ELEMENT DATA METADATA */}
                <div className="space-y-1">
                  <h2 className="font-extrabold text-lg text-white tracking-tight">{item.title}</h2>
                  <p className="text-[#e19e9e] font-mono text-sm font-bold">
                    Rs. {item.price}
                  </p>
                </div>

                {/* QUANTITY RUNTIME MODIFIERS */}
                <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start">
                  
                  <div className="flex items-center gap-1.5 bg-[#0e0811]/60 px-2.5 py-1.5 rounded-xl border border-white/5">
                    <button
                      onClick={() => decreaseQty(item.id)}
                      className="text-white/40 hover:text-[#e19e9e] p-1.5 transition-colors text-xs"
                      title="Decrement Quantity"
                    >
                      <FiMinus />
                    </button>

                    <span className="font-mono font-bold text-white px-3 min-w-[24px] text-center text-sm">
                      {item.qty}
                    </span>

                    <button
                      onClick={() => increaseQty(item.id)}
                      className="text-white/40 hover:text-[#dba5be] p-1.5 transition-colors text-xs"
                      title="Increment Quantity"
                    >
                      <FiPlus />
                    </button>
                  </div>

                  {/* REMOVE HANDLE ELEMENT */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-red-400 bg-red-950/20 border border-red-900/30 px-3 py-2 rounded-xl hover:bg-red-500 hover:text-black hover:border-red-500 transition-all duration-300"
                  >
                    <FiTrash2 /> Remove
                  </button>

                </div>

              </div>
            ))
          )}
        </div>

        {/* RIGHT COMPONENT: METRIC ORDER SUMMARY */}
        <div className="bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-xl border border-white/5 p-6 rounded-2xl h-fit shadow-xl relative">
          
          <h2 className="text-xl font-black mb-6 text-white flex items-center gap-2 uppercase tracking-tight">
            <FiFileText className="text-[#dba5be]" /> Order Summary
          </h2>

          <div className="space-y-4 text-sm font-light text-[#e8e8e8]/70">
            
            <div className="flex justify-between items-center">
              <span className="tracking-wide">Active Index Groups</span>
              <span className="font-mono font-bold text-white bg-white/[0.04] px-2.5 py-0.5 rounded-md border border-white/5">
                {cart.length}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="tracking-wide">Subtotal Base</span>
              <span className="font-mono text-white font-semibold">Rs. {total}</span>
            </div>

            <div className="flex justify-between items-start">
              <span className="tracking-wide">Logistics Routing</span>
              <span className="text-[#e19e9e] text-xs font-mono text-right max-w-[150px]">
                Calculated at gateway
              </span>
            </div>

          </div>

          <hr className="my-5 border-white/[0.05]" />

          <div className="flex justify-between items-baseline mb-6">
            <span className="text-base font-bold text-white uppercase tracking-tight">Total Matrix</span>
            <span className="text-2xl font-black text-[#e19e9e] tracking-tight">
              Rs. {total}
            </span>
          </div>

          {/* CHECKOUT PROCESS PIPELINE EXECUTER */}
          <button
            onClick={() => navigate("/checkout")}
            disabled={cart.length === 0}
            className="w-full bg-gradient-to-r from-[#dba5be] via-[#e19e9e] to-[#e8e8e8] text-black py-4 rounded-xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all duration-300 hover:scale-[1.02] bg-[length:150%_auto] hover:bg-right shadow-xl shadow-[#e19e9e]/5 disabled:opacity-30 disabled:pointer-events-none"
          >
            Proceed to Checkout <FiCreditCard className="text-sm" />
          </button>

          <div className="flex items-center justify-center gap-1.5 text-[10px] uppercase tracking-widest font-mono text-white/30 text-center mt-4">
            <FiShield className="text-[#dba5be]" /> Node Security Handshake Confirmed
          </div>

        </div>

      </div>
    </div>
  );
}

export default Cart;