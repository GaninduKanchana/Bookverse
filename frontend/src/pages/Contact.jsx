import { useState } from "react";
import axios from "axios"; // Added for handling database transmission pipelines
import { toast } from "react-toastify"; // For matching UI notification alerts
import {
  FiMapPin,
  FiMail,
  FiPhone,
  FiMessageSquare,
  FiTruck,
  FiBookOpen,
  FiHelpCircle,
  FiClock,
  FiLayers,
  FiSend,
} from "react-icons/fi";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // 1. Extract token from local storage to complete the security handshake
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Session missing. Please log out and log back in to submit a message.");
      setIsSubmitting(false);
      return;
    }

    try {
      // 2. Attach Authorization Bearer token to Axios headers configuration block
      const response = await axios.post(
        "http://localhost:5000/api/contact", 
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      
      // 3. Handle data verify status dynamically
      if (response.status === 200 || response.data.success) {
        toast.success("Payload successfully dispatched to admin registry! 📨");
        setForm({ name: "", email: "", message: "" });
      }
    } catch (err) {
      console.error("Transmission error:", err);
      
      // Pull explicit error strings returned by your Express app directly if possible
      if (err.response && err.response.data && err.response.data.message) {
        toast.error(`Routing Error: ${err.response.data.message}`);
      } else {
        toast.error("Message routing failed. Verify pipeline network status.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    /* GRADIENT CANVAS BACKGROUND SYSTEM */
    <div className="min-h-screen bg-[#0e0811] text-[#e8e8e8] relative overflow-hidden pb-32">

      {/* Primary Dynamic Mesh Blends matching global theme coordinates */}
      <div className="absolute w-[900px] h-[900px] bg-[radial-gradient(circle,rgba(219,165,190,0.15)_0%,transparent_70%)] -top-96 -left-48 pointer-events-none rounded-full blur-2xl"></div>
      <div className="absolute w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(225,158,158,0.12)_0%,transparent_75%)] top-[20%] -right-32 pointer-events-none rounded-full blur-3xl"></div>
      <div className="absolute w-[900px] h-[900px] bg-[radial-gradient(circle,rgba(232,232,232,0.04)_0%,transparent_60%)] bottom-12 left-1/4 pointer-events-none rounded-full blur-2xl"></div>

      {/* LUXURY HERO HEADER AREA */}
      <div className="relative border border-white/[0.04] bg-gradient-to-b from-[#140d18]/70 to-[#0e0811]/40 backdrop-blur-2xl rounded-3xl p-8 md:p-20 max-w-6xl mx-auto mt-16 mb-16 overflow-hidden text-center flex flex-col items-center shadow-2xl shadow-black/50">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(225,158,158,0.02)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-80"></div>
        
        {/* Micro Pill Layout Header */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#dba5be]/30 bg-[#dba5be]/5 text-[#dba5be] text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
          <FiLayers className="text-xs text-[#e19e9e]" /> Communications Gateway
        </div>

        <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4 text-white">
          GET IN{" "}
          <span className="bg-gradient-to-r from-[#dba5be] via-[#e19e9e] to-[#e8e8e8] bg-clip-text text-transparent bg-[length:200%_auto]">
            TOUCH
          </span>
        </h1>

        <p className="text-[#e8e8e8]/70 text-base md:text-xl font-light max-w-2xl leading-relaxed tracking-wide px-4">
          We’re here to help you route orders, query records, handle access credentials, or expand documentation pools. Contact our support grid around the clock.
        </p>
      </div>

      {/* METADATA NODE CARDS (CONTACT INFO) */}
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6 mb-16 relative z-10">

        <div className="bg-white/[0.02] backdrop-blur-md border border-white/5 p-6 rounded-2xl text-center hover:border-[#dba5be]/30 transition-all duration-300">
          <div className="text-xl text-[#dba5be] mb-2 flex justify-center items-center gap-2 font-bold uppercase tracking-wide">
            <FiMapPin /> Location
          </div>
          <p className="text-[#e8e8e8]/60 text-sm font-light">Sri Lanka Platform Node</p>
        </div>

        <div className="bg-white/[0.02] backdrop-blur-md border border-white/5 p-6 rounded-2xl text-center hover:border-[#e19e9e]/30 transition-all duration-300">
          <div className="text-xl text-[#e19e9e] mb-2 flex justify-center items-center gap-2 font-bold uppercase tracking-wide">
            <FiMail /> Email
          </div>
          <p className="text-[#e8e8e8]/60 text-sm font-light font-mono">support@bookverse.com</p>
        </div>

        <div className="bg-white/[0.02] backdrop-blur-md border border-white/5 p-6 rounded-2xl text-center hover:border-white/10 transition-all duration-300">
          <div className="text-xl text-white mb-2 flex justify-center items-center gap-2 font-bold uppercase tracking-wide">
            <FiPhone className="text-[#dba5be]" /> Phone
          </div>
          <p className="text-[#e8e8e8]/60 text-sm font-light font-mono">+94 76 123 0884</p>
        </div>

      </div>

      {/* PIPELINE CONTROL GRID LAYER (FORM & REPOSITORY NOTES) */}
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 mb-24 relative z-10">

        {/* INPUT FORM CONTAINER */}
        <div className="bg-gradient-to-b from-white/[0.04] to-white/[0.01] backdrop-blur-xl border border-white/5 p-8 rounded-2xl shadow-xl">
          <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-2 uppercase tracking-tight">
            <FiMessageSquare className="text-[#dba5be]" /> Send Payload Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <input
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-[#0e0811]/60 border border-white/5 focus:border-[#dba5be]/50 p-3 rounded-xl outline-none text-[#e8e8e8] text-sm transition-all placeholder:text-white/20"
              required
              disabled={isSubmitting}
            />

            <input
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-[#0e0811]/60 border border-white/5 focus:border-[#e19e9e]/50 p-3 rounded-xl outline-none text-[#e8e8e8] text-sm transition-all placeholder:text-white/20 font-mono"
              required
              disabled={isSubmitting}
            />

            <textarea
              placeholder="Your Message Data String..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full bg-[#0e0811]/60 border border-white/5 focus:border-[#dba5be]/50 p-3 rounded-xl h-36 outline-none text-[#e8e8e8] text-sm transition-all placeholder:text-white/20 resize-none leading-relaxed"
              required
              disabled={isSubmitting}
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-[#dba5be] to-[#e19e9e] text-black py-4 rounded-xl font-bold hover:scale-[1.02] transition-all duration-300 uppercase tracking-widest text-xs flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none"
            >
              {isSubmitting ? "Dispatching..." : "Dispatch Message"} <FiSend className="text-xs" />
            </button>
          </form>
        </div>

        {/* FUNCTIONAL SUPPORT DECK LIST */}
        <div className="flex flex-col justify-between space-y-6">

          <div className="bg-white/[0.01] border border-white/5 p-6 rounded-2xl backdrop-blur-md flex-grow hover:border-[#dba5be]/20 transition-all">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 uppercase tracking-wide">
              <FiMessageSquare className="text-[#dba5be]" /> Client Assistance Core
            </h3>
            <p className="text-[#e8e8e8]/60 mt-2 text-sm font-light leading-relaxed">
              Facing localized handshake discrepancies with checkout caches, processing nodes, or registry accounts? Our engineering helpdesk monitors pipelines continuously.
            </p>
          </div>

          <div className="bg-white/[0.01] border border-white/5 p-6 rounded-2xl backdrop-blur-md flex-grow hover:border-[#e19e9e]/20 transition-all">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 uppercase tracking-wide">
              <FiTruck className="text-[#e19e9e]" /> Fulfillment Pipeline Logistics
            </h3>
            <p className="text-[#e8e8e8]/60 mt-2 text-sm font-light leading-relaxed">
              Verify tracking parameters, intercept transit updates, or log item anomalies directly to our delivery system.
            </p>
          </div>

          <div className="bg-white/[0.01] border border-white/5 p-6 rounded-2xl backdrop-blur-md flex-grow hover:border-white/10 transition-all">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 uppercase tracking-wide">
              <FiBookOpen className="text-[#dba5be]" /> Volume Registry Requests
            </h3>
            <p className="text-[#e8e8e8]/60 mt-2 text-sm font-light leading-relaxed">
              If an index asset parameter returns unallocated results, supply our team with the catalog metadata requirements, and we will update the repository.
            </p>
          </div>

        </div>
      </div>

      {/* DOCUMENTATION ACCORDION BASE (FAQ SECTION) */}
      <div className="max-w-4xl mx-auto px-6 mb-12 relative z-10">
        <h2 className="text-3xl font-black text-center mb-10 uppercase tracking-tight text-white">
          Frequently Answered <span className="text-[#e19e9e]">Queries</span>
        </h2>

        <div className="space-y-4">

          <div className="bg-white/[0.01] border border-white/5 p-5 rounded-xl hover:border-[#dba5be]/20 transition-all">
            <h3 className="font-bold text-white flex items-center gap-2 uppercase tracking-wide text-sm">
              <FiClock className="text-[#dba5be]" /> Response Latency Thresholds
            </h3>
            <p className="text-[#e8e8e8]/60 text-sm mt-2 font-light leading-relaxed pl-6">
              Client requests clear staging layers and are assigned to system human agents within a 24-hour baseline processing window.
            </p>
          </div>

          <div className="bg-white/[0.01] border border-white/5 p-5 rounded-xl hover:border-[#e19e9e]/20 transition-all">
            <h3 className="font-bold text-white flex items-center gap-2 uppercase tracking-wide text-sm">
              <FiBookOpen className="text-[#e19e9e]" /> Unindexed Volume Custom Ingestion
            </h3>
            <p className="text-[#e8e8e8]/60 text-sm mt-2 font-light leading-relaxed pl-6">
              Absolutely. Forwarding the ISBN metadata variables via the transmission gateway prompts automated collection assessment routines.
            </p>
          </div>

          <div className="bg-white/[0.01] border border-white/5 p-5 rounded-xl hover:border-white/10 transition-all">
            <h3 className="font-bold text-white flex items-center gap-2 uppercase tracking-wide text-sm">
              <FiHelpCircle className="text-[#dba5be]" /> Transaction Reverse Safeguards
            </h3>
            <p className="text-[#e8e8e8]/60 text-sm mt-2 font-light leading-relaxed pl-6">
              Reversal triggers resolve automatically for any digital or verified package anomaly logged within system compliance boundaries.
            </p>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Contact;