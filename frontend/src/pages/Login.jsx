import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { 
  FiUser, FiLock, FiArrowRight, FiBookOpen, FiShield, 
  FiUsers, FiCompass, FiTerminal, FiLayers, FiCpu 
} from "react-icons/fi";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      toast.error("Please fill all fields");
      return;
    }

    const cleanUsername = username.trim();
    const cleanPassword = password.trim();

    try {
      // 🔗 FETCH FROM YOUR UPDATED MYSQL BACKEND ENDPOINT
      const response = await fetch("http://localhost:5000/api/users/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: cleanUsername, password: cleanPassword }),
      });

      const data = await response.json();

      if (response.ok) {
        // 🛡️ CRITICAL SECURITY CHECK: Ensure user object exists in the payload before parsing
        if (!data || !data.user) {
          console.error("Payload mismatch detected:", data);
          toast.error("System node returned an invalid profile signature.");
          return;
        }

        // 🚨 PRE-FLIGHT BOUNDARY CLEANING: Wipe data from the previous account session
        localStorage.removeItem("orders");
        localStorage.removeItem("cart");
        localStorage.removeItem("cartItems"); // Clears any shopping cart mutations

        // 1. Store database user profile and unique JWT session token
        localStorage.setItem("user", JSON.stringify(data.user));
        localStorage.setItem("token", data.token);

        // 2. Alert the active layout tab to sync navbar values instantly
        window.dispatchEvent(new Event("authChange"));

        toast.success(data.message || "Login successful! ✅");
        
        // 3. Force a complete window reload on redirect to purge stale RAM variables
        setTimeout(() => {
          window.location.href = "/";
        }, 1000);

      } else {
        // Safe rejection pathway: Handles 401/400 errors cleanly without disrupting local storage
        toast.error(data.message || "Authentication failed ❌");
      }
    } catch (error) {
      console.error("Login Client Error:", error);
      toast.error("Unable to connect to the authentication server.");
    }
  };

  return (
    <div className="min-h-screen bg-[#110b14] text-white font-sans antialiased selection:bg-[#e29f9f]/30 flex relative overflow-hidden">
      
      {/* CINEMATIC BACKGROUND AMBIENCE */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute w-[600px] h-[600px] bg-[#dba4bd]/10 blur-[130px] rounded-full -top-40 -left-20 animate-[pulse_6s_ease-in-out_infinite]"></div>
        <div className="absolute w-[700px] h-[700px] bg-[#e29f9f]/8 blur-[160px] rounded-full bottom-10 right-10 animate-[pulse_8s_ease-in-out_infinite_1s]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:32px_32px]"></div>
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#110b14] opacity-60"></div>
      </div>

      {/* LEFT SIDE: PRESTIGE DASHBOARD VISUALS (7 COLS) */}
      <section className="hidden lg:flex lg:w-7/12 p-16 flex-col justify-between relative z-10 border-r border-white/5 bg-gradient-to-b from-white/[0.01] via-transparent to-black/20">
        
        <div className="flex items-center gap-3 group cursor-pointer w-fit">
          <div className="p-2.5 bg-gradient-to-br from-[#dba4bd]/10 to-[#e29f9f]/10 rounded-xl border border-[#e29f9f]/20 transition-all duration-300 group-hover:border-[#e29f9f]/50 shadow-lg">
            <FiCpu className="text-xl text-[#e29f9f] animate-[spin_12s_linear_infinite]" />
          </div>
          <div>
            <span className="text-lg font-black tracking-tight bg-gradient-to-r from-[#dba4bd] via-[#fefefe] to-[#e29f9f] bg-clip-text text-transparent">
              BookVerse
            </span>
            <span className="text-[9px] text-white/30 uppercase tracking-widest font-black block mt-0.5">Quantum Node</span>
          </div>
        </div>

        <div className="max-w-xl space-y-6 my-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 text-[#e29f9f] text-[10px] font-black uppercase tracking-widest rounded-full shadow-inner">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
            System Live Engine v4.9
          </div>
          <h1 className="text-6xl font-black tracking-tight leading-[1.05] bg-gradient-to-br from-[#fefefe] via-[#dba4bd] to-[#e29f9f] bg-clip-text text-transparent drop-shadow-sm">
            Step Into The Archive Matrix.
          </h1>
          <p className="text-sm text-white/50 leading-relaxed font-medium">
            Synchronize instantly with our globally isolated cloud database. Seamlessly map customized data payloads, catalog deep index frameworks, and discover new literary coordinates.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-8">
          <div className="bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 p-5 rounded-2xl relative overflow-hidden group hover:border-[#dba4bd]/20 transition-all duration-300">
            <div className="flex items-center gap-2 text-[#dba4bd] mb-2">
              <FiUsers className="text-base" />
              <span className="text-[9px] uppercase font-bold tracking-wider text-white/40">Active Entities</span>
            </div>
            <p className="text-2xl font-black text-[#fefefe] tracking-tight">184,912</p>
            <div className="absolute -bottom-2 -right-2 text-white/[0.01] text-5xl font-black group-hover:text-white/[0.02] transition-colors"><FiUsers /></div>
          </div>

          <div className="bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 p-5 rounded-2xl relative overflow-hidden group hover:border-[#e29f9f]/20 transition-all duration-300">
            <div className="flex items-center gap-2 text-[#e29f9f] mb-2">
              <FiLayers className="text-base" />
              <span className="text-[9px] uppercase font-bold tracking-wider text-white/40">Data Shards</span>
            </div>
            <p className="text-2xl font-black text-[#fefefe] tracking-tight">2.4M</p>
            <div className="absolute -bottom-2 -right-2 text-white/[0.01] text-5xl font-black group-hover:text-white/[0.02] transition-colors"><FiLayers /></div>
          </div>

          <div className="bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 p-5 rounded-2xl relative overflow-hidden group hover:border-emerald-500/20 transition-all duration-300">
            <div className="flex items-center gap-2 text-emerald-400 mb-2">
              <FiShield className="text-base" />
              <span className="text-[9px] uppercase font-bold tracking-wider text-white/40">Security Relay</span>
            </div>
            <p className="text-2xl font-black text-emerald-400 tracking-tight">Active</p>
            <div className="absolute -bottom-2 -right-2 text-white/[0.01] text-5xl font-black group-hover:text-white/[0.02] transition-colors"><FiShield /></div>
          </div>
        </div>
      </section>

      {/* RIGHT SIDE: GLASSMORPHIC AUTHENTICATION INTERACTIVE ZONE (5 COLS) */}
      <section className="w-full lg:w-5/12 flex items-center justify-center p-6 md:p-16 relative z-10">
        
        <div className="w-full max-w-md bg-white/[0.01] backdrop-blur-2xl border border-white/10 p-8 rounded-[2rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] relative overflow-hidden group transition-all duration-500 hover:border-white/20">
          
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#dba4bd] via-[#fefefe] to-[#e29f9f]"></div>

          <div className="mb-8 text-center lg:text-left">
            <div className="inline-flex p-2 bg-white/5 rounded-xl border border-white/10 mb-4 lg:hidden">
              <FiBookOpen className="text-xl text-[#e29f9f]" />
            </div>
            <h2 className="text-3xl font-black tracking-tight text-[#fefefe] bg-gradient-to-r from-white to-white/80 bg-clip-text">
              Identity Verification
            </h2>
            <p className="text-xs text-white/40 mt-1.5 font-medium tracking-wide">
              Provide credentials to decode personal database directories.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="username-field" className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1 block">
                User Index Name
              </label>
              <div className="relative group/input">
                <input
                  id="username-field"
                  type="text"
                  placeholder="Enter system username..."
                  className="w-full p-4 pl-12 bg-black/40 border border-white/10 rounded-2xl focus:border-[#e29f9f] focus:bg-black/60 outline-none text-white text-xs transition-all duration-300 placeholder:text-white/20 font-medium"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
                <FiUser className="absolute left-4.5 top-4 text-white/30 group-focus-within/input:text-[#e29f9f] transition-colors text-sm" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label htmlFor="password-field" className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                  Access Key token
                </label>
                <span className="text-[10px] text-[#dba4bd]/70 hover:text-[#e29f9f] transition-colors cursor-pointer font-bold tracking-wide">
                  Recover Token?
                </span>
              </div>
              <div className="relative group/input">
                <input
                  id="password-field"
                  type="password"
                  placeholder="••••••••••••"
                  className="w-full p-4 pl-12 bg-black/40 border border-white/10 rounded-2xl focus:border-[#e29f9f] focus:bg-black/60 outline-none text-white text-xs transition-all duration-300 placeholder:text-white/20 tracking-widest font-medium"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <FiLock className="absolute left-4.5 top-4 text-white/30 group-focus-within/input:text-[#e29f9f] transition-colors text-sm" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-3 bg-gradient-to-r from-[#dba4bd] via-[#e29f9f] to-[#dba4bd] bg-[size:200%_auto] hover:bg-right text-[#110b14] font-black py-4 rounded-2xl transition-all duration-500 transform active:scale-[0.98] flex items-center justify-center gap-2 shadow-xl shadow-[#e29f9f]/10 text-xs uppercase tracking-widest group"
            >
              Initialize Handshake
              <FiArrowRight className="text-sm group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </form>

          <div className="mt-6 p-3 bg-black/30 border border-white/5 rounded-xl flex items-center gap-2.5 font-mono text-[10px] text-white/30">
            <FiTerminal className="text-[#dba4bd]" />
            <span className="truncate">READY:: Awaiting authentication handshake request...</span>
          </div>

          <footer className="mt-8 pt-5 border-t border-white/5 text-center">
            <p className="text-xs text-white/40 font-medium">
              New system entity?{" "}
              <Link to="/register" className="text-[#e29f9f] hover:text-[#dba4bd] font-bold transition-colors underline decoration-[#e29f9f]/20 underline-offset-4">
                Create Account Profile
              </Link>
            </p>
          </footer>

        </div>
      </section>
    </div>
  );
}

export default Login;