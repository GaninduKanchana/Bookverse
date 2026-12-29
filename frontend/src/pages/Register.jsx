import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { 
  FiUser, FiMail, FiLock, FiCheckCircle, FiXCircle, FiArrowRight, 
  FiCpu, FiCheck, FiCompass, FiAward, FiMessageSquare, FiTrendingUp 
} from "react-icons/fi";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault(); // Prevents layout disruption on validation check

    if (!username || !email || !password || !confirmPassword) {
      toast.error("Please fill all fields");
      return;
    }

    if (!email.includes("@")) {
      toast.error("Enter a valid email address");
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    const cleanUsername = username.trim();
    const cleanEmail = email.trim();

    try {
      // 🔗 FETCH REQUEST TO YOUR MYSQL EXPRESS BACKEND ENDPOINT
      const response = await fetch("http://localhost:5000/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          username: cleanUsername, 
          email: cleanEmail, // If you choose to add an email field to your MySQL table later, it's sent here!
          password: password 
        }),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success(data.message || "Account provisioned successfully! 🎉");
        // Redirect them to the authentication handshake page
        setTimeout(() => navigate("/login"), 1000);
      } else {
        // Displays errors sent back by Express, such as "Username is already taken ❌"
        toast.error(data.message || "Registration failed ❌");
      }
    } catch (error) {
      console.error("Registration Client Error:", error);
      toast.error("Unable to connect to the authentication database server.");
    }
  };

  return (
    <div className="min-h-screen bg-[#110b14] text-white font-sans antialiased selection:bg-[#e29f9f]/30 flex relative overflow-hidden">
      
      {/* CINEMATIC BACKGROUND LAYER */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute w-[600px] h-[600px] bg-[#dba4bd]/10 blur-[130px] rounded-full -top-40 -left-20 animate-[pulse_7s_ease-in-out_infinite]"></div>
        <div className="absolute w-[700px] h-[700px] bg-[#e29f9f]/8 blur-[160px] rounded-full bottom-10 right-10 animate-[pulse_9s_ease-in-out_infinite_2s]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:32px_32px]"></div>
        <div className="absolute inset-0 bg-radial-gradient from-transparent to-[#110b14] opacity-60"></div>
      </div>

      {/* LEFT SIDE: MEMBER IMMERSION & PLATFORM TELEMETRY (7 COLS) */}
      <section className="hidden lg:flex lg:w-7/12 p-16 flex-col justify-between relative z-10 border-r border-white/5 bg-gradient-to-b from-white/[0.01] via-transparent to-black/20">
        
        {/* Core System Branding Identity */}
        <div className="flex items-center gap-3 group cursor-pointer w-fit">
          <div className="p-2.5 bg-gradient-to-br from-[#dba4bd]/10 to-[#e29f9f]/10 rounded-xl border border-[#e29f9f]/20 shadow-lg">
            <FiCpu className="text-xl text-[#e29f9f] animate-[spin_12s_linear_infinite]" />
          </div>
          <div>
            <span className="text-lg font-black tracking-tight bg-gradient-to-r from-[#dba4bd] via-[#fefefe] to-[#e29f9f] bg-clip-text text-transparent">
              BookVerse
            </span>
            <span className="text-[9px] text-white/30 uppercase tracking-widest font-black block mt-0.5">Quantum Node</span>
          </div>
        </div>

        {/* Dynamic Onboarding Roadmap Checklist */}
        <div className="max-w-xl space-y-8 my-auto">
          <div className="space-y-3">
            <h1 className="text-5xl font-black tracking-tight leading-[1.1] bg-gradient-to-br from-[#fefefe] via-[#dba4bd] to-[#e29f9f] bg-clip-text text-transparent">
              Provision Your Identity Profile.
            </h1>
            <p className="text-sm text-white/50 leading-relaxed font-medium">
              Create a localized ecosystem address to establish customized reading vectors, real-time library synchronization logs, and open catalog allocations.
            </p>
          </div>

          {/* Micro Step Status System to fill the screen space natively */}
          <div className="space-y-4 bg-white/[0.01] border border-white/5 p-6 rounded-2xl backdrop-blur-sm">
            <div className="flex items-start gap-4">
              <div className="p-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-lg mt-0.5">
                <FiCheck className="text-xs stroke-[4]" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white/90">Global Network Access</h4>
                <p className="text-[11px] text-white/40 mt-0.5">Instantly join thousands of active nodes monitoring global print data matrix channels.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-1.5 bg-[#dba4bd]/10 border border-[#dba4bd]/20 text-[#dba4bd] rounded-lg mt-0.5">
                <div className="w-3 h-3 flex items-center justify-center text-[9px] font-black">2</div>
              </div>
              <div>
                <h4 className="text-xs font-bold text-white/90">Curated Architecture Configuration</h4>
                <p className="text-[11px] text-white/40 mt-0.5">Unlock customized bookmarks, catalog tracking matrices, and tailored book logs.</p>
              </div>
            </div>
          </div>
        </div>

        {/* METRIC BENTO-BLOCKS */}
        <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-8">
          <div className="bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 p-5 rounded-2xl relative overflow-hidden">
            <div className="flex items-center gap-2 text-[#dba4bd] mb-2">
              <FiCompass className="text-base" />
              <span className="text-[9px] uppercase font-bold tracking-wider text-white/40">New Horizons</span>
            </div>
            <p className="text-2xl font-black text-[#fefefe] tracking-tight">100% Free</p>
          </div>

          <div className="bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 p-5 rounded-2xl relative overflow-hidden">
            <div className="flex items-center gap-2 text-[#e29f9f] mb-2">
              <FiAward className="text-base" />
              <span className="text-[9px] uppercase font-bold tracking-wider text-white/40">User Tier</span>
            </div>
            <p className="text-2xl font-black text-[#fefefe] tracking-tight">Unrestricted</p>
          </div>

          <div className="bg-gradient-to-b from-white/[0.03] to-transparent border border-white/5 p-5 rounded-2xl relative overflow-hidden">
            <div className="flex items-center gap-2 text-emerald-400 mb-2">
              <FiTrendingUp className="text-base" />
              <span className="text-[9px] uppercase font-bold tracking-wider text-white/40">Sync Rate</span>
            </div>
            <p className="text-2xl font-black text-emerald-400 tracking-tight">Real-Time</p>
          </div>
        </div>
      </section>

      {/* RIGHT SIDE: PREMIUM IDENTITY CONFIGURATION MODULE (5 COLS) */}
      <section className="w-full lg:w-5/12 flex items-center justify-center p-6 md:p-16 relative z-10">
        
        {/* Registration Outer Shell */}
        <div className="w-full max-w-md bg-white/[0.01] backdrop-blur-2xl border border-white/10 p-8 rounded-[2rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] relative overflow-hidden transition-all duration-500 hover:border-white/20">
          
          {/* Subtle Linear Accenting Bar */}
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-[#dba4bd] via-[#fefefe] to-[#e29f9f]"></div>

          {/* Form Header Context */}
          <div className="mb-6 text-center lg:text-left">
            <h2 className="text-3xl font-black tracking-tight text-[#fefefe] bg-gradient-to-r from-white to-white/80 bg-clip-text">
              Account Provision
            </h2>
            <p className="text-xs text-white/40 mt-1.5 font-medium tracking-wide">
              Configure parameters to deploy a new user entry node.
            </p>
          </div>

          {/* Submission Form Wrapper */}
          <form onSubmit={handleRegister} className="space-y-4">
            
            {/* Input Context: Username */}
            <div className="space-y-1.5">
              <label htmlFor="reg-username" className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1 block">
                Username Parameter
              </label>
              <div className="relative group/input">
                <input
                  id="reg-username"
                  type="text"
                  placeholder="Create username identity..."
                  className="w-full p-3.5 pl-11 bg-black/40 border border-white/10 rounded-xl focus:border-[#e29f9f] focus:bg-black/60 outline-none text-white text-xs transition-all duration-300 placeholder:text-white/20 font-medium"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
                <FiUser className="absolute left-4 top-4 text-white/30 group-focus-within/input:text-[#e29f9f] transition-colors text-sm" />
              </div>
            </div>

            {/* Input Context: Email */}
            <div className="space-y-1.5">
              <label htmlFor="reg-email" className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1 block">
                Electronic Mail Pointer
              </label>
              <div className="relative group/input">
                <input
                  id="reg-email"
                  type="text"
                  placeholder="Enter contact email root..."
                  className="w-full p-3.5 pl-11 bg-black/40 border border-white/10 rounded-xl focus:border-[#e29f9f] focus:bg-black/60 outline-none text-white text-xs transition-all duration-300 placeholder:text-white/20 font-medium"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <FiMail className="absolute left-4 top-4 text-white/30 group-focus-within/input:text-[#e29f9f] transition-colors text-sm" />
              </div>
            </div>

            {/* Input Context: Password */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center px-1">
                <label htmlFor="reg-password" className="text-[10px] font-bold uppercase tracking-widest text-white/40">
                  Secret Crypt Token
                </label>
                
                {/* Real-time Dynamic Validation Tag Badge */}
                <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded flex items-center gap-1 ${
                  password.length >= 6 
                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/10" 
                    : "bg-red-500/10 text-red-400 border border-red-500/10"
                }`}>
                  {password.length >= 6 ? (
                    <><FiCheckCircle className="text-[10px]" /> Safe Length</>
                  ) : (
                    <><FiXCircle className="text-[10px]" /> Min 6 Chars</>
                  )}
                </span>
              </div>
              <div className="relative group/input">
                <input
                  id="reg-password"
                  type="password"
                  placeholder="Minimum 6 characters long..."
                  className="w-full p-3.5 pl-11 bg-black/40 border border-white/10 rounded-xl focus:border-[#e29f9f] focus:bg-black/60 outline-none text-white text-xs transition-all duration-300 placeholder:text-white/20 tracking-widest font-medium"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <FiLock className="absolute left-4 top-4 text-white/30 group-focus-within/input:text-[#e29f9f] transition-colors text-sm" />
              </div>
            </div>

            {/* Input Context: Confirm Password */}
            <div className="space-y-1.5">
              <label htmlFor="reg-confirm" className="text-[10px] font-bold uppercase tracking-widest text-white/40 ml-1 block">
                Verify Secret Keyphrase
              </label>
              <div className="relative group/input">
                <input
                  id="reg-confirm"
                  type="password"
                  placeholder="Re-enter password criteria..."
                  className="w-full p-3.5 pl-11 bg-black/40 border border-white/10 rounded-xl focus:border-[#e29f9f] focus:bg-black/60 outline-none text-white text-xs transition-all duration-300 placeholder:text-white/20 tracking-widest font-medium"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <FiLock className="absolute left-4 top-4 text-white/30 group-focus-within/input:text-[#e29f9f] transition-colors text-sm" />
              </div>
            </div>

            {/* Action Trigger Button Controls */}
            <button
              type="submit"
              className="w-full mt-4 bg-gradient-to-r from-[#dba4bd] via-[#e29f9f] to-[#dba4bd] bg-[size:200%_auto] hover:bg-right text-[#110b14] font-black py-4 rounded-xl transition-all duration-500 transform active:scale-[0.98] flex items-center justify-center gap-2 shadow-xl shadow-[#e29f9f]/10 text-xs uppercase tracking-widest group"
            >
              Compile & Register Node
              <FiArrowRight className="text-sm group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </form>

          {/* Form Links Footer Context Area */}
          <footer className="mt-6 pt-5 border-t border-white/5 text-center">
            <p className="text-xs text-white/40 font-medium">
              Already registered in database?{" "}
              <Link to="/login" className="text-[#e29f9f] hover:text-[#dba4bd] font-bold transition-colors underline decoration-[#e29f9f]/20 underline-offset-4">
                Execute identity login
              </Link>
            </p>
          </footer>

        </div>
      </section>
    </div>
  );
}

export default Register;