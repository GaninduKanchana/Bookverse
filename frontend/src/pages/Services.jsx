import { Link } from "react-router-dom";
import {
  FiBookOpen,
  FiTarget,
  FiTruck,
  FiHeart,
  FiUser,
  FiMessageCircle,
  FiShield,
  FiDownload,
  FiAward,
  FiLayers,
  FiArrowRight,
} from "react-icons/fi";

function Services() {
  const services = [
    {
      title: "E-Book Library",
      desc: "Access 10,000+ digital books instantly with offline reading support.",
      extra: "Includes PDF, EPUB & audio formats for flexible reading.",
      icon: <FiBookOpen />,
      color: "from-[#daa4bc] to-[#7c3aed]",
      link: "/ebooks",
    },
    {
      title: "Smart Recommendations",
      desc: "AI-powered book suggestions based on your reading behavior.",
      extra: "Learns your taste and improves suggestions over time.",
      icon: <FiTarget />,
      color: "from-[#e09e9f] to-[#ec4899]",
      link: "/books",
    },
    {
      title: "Fast Delivery",
      desc: "Get physical books delivered within 24–72 hours.",
      extra: "Real-time tracking and secure packaging guaranteed.",
      icon: <FiTruck />,
      color: "from-[#daa4bc] to-[#e09e9f]",
      link: "/checkout",
    },
    {
      title: "Wishlist System",
      desc: "Save books and organize your reading list easily.",
      extra: "Syncs across all devices when logged in.",
      icon: <FiHeart />,
      color: "from-[#e09e9f] to-[#7c3aed]",
      link: "/wishlist",
    },
    {
      title: "User Dashboard",
      desc: "Track orders, reading history, and personalized stats.",
      extra: "Includes reading streaks and achievements system.",
      icon: <FiUser />,
      color: "from-[#daa4bc] to-[#e09e9f]",
      link: "/profile",
    },
    {
      title: "24/7 Support",
      desc: "Instant help via chat and email support system.",
      extra: "Average response time under 2 minutes.",
      icon: <FiMessageCircle />,
      color: "from-[#e09e9f] to-[#ef4444]",
      link: "/contact",
    },
    {
      title: "Secure Payments",
      desc: "Encrypted transactions with multiple payment options.",
      extra: "Supports cards, wallets, and bank transfers.",
      icon: <FiShield />,
      color: "from-[#6366f1] to-[#daa4bc]",
      link: "/checkout",
    },
    {
      title: "Offline Downloads",
      desc: "Download books and read without internet connection.",
      extra: "Perfect for travel and offline study.",
      icon: <FiDownload />,
      color: "from-[#14b8a6] to-[#e09e9f]",
      link: "/ebooks",
    },
    {
      title: "Membership Plans",
      desc: "Unlock premium reading experience with BookVerse membership.",
      extra: "Exclusive pricing and priority reservation structures.",
      icon: <FiAward />,
      color: "from-[#daa4bc] to-[#e09e9f]",
      link: "/membership",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0e0811] text-white relative overflow-hidden px-6 py-20 pb-32">
      
      {/* Decorative Blur Ambient Mesh Lights matching global theme colors */}
      <div className="absolute w-[800px] h-[800px] bg-[#daa4bc]/10 blur-[150px] -top-80 -left-60 pointer-events-none rounded-full"></div>
      <div className="absolute w-[700px] h-[700px] bg-[#e09e9f]/8 blur-[130px] bottom-0 right-0 pointer-events-none rounded-full"></div>

      {/* LUXURY HERO HEADER AREA */}
      <div className="relative border-b border-white/[0.05] bg-[#130d17]/40 backdrop-blur-xl rounded-3xl p-8 md:p-16 max-w-6xl mx-auto mb-16 overflow-hidden text-center flex flex-col items-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none opacity-70"></div>
        
        {/* Micro Pill Layout Header */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#e09e9f]/30 bg-[#e09e9f]/5 text-[#e09e9f] text-xs font-bold tracking-widest uppercase mb-6 shadow-sm">
          <FiLayers className="text-xs text-[#daa4bc]" /> Platform Ecosystem Capabilities
        </div>

        <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-4">
          OUR{" "}
          <span className="bg-gradient-to-r from-[#daa4bc] via-[#e09e9f] to-[#ecd1dc] bg-clip-text text-transparent bg-[length:200%_auto]">
            SERVICES
          </span>
        </h1>
        
        <p className="text-white/60 text-base md:text-lg font-light max-w-2xl leading-relaxed tracking-wide px-4">
          Everything you need for a complete operational digital archive experience—reading, sourcing, and tracking database catalogs in a unified terminal space.
        </p>
      </div>

      {/* INTEGRATED SERVICE FUNCTIONAL GRID GRID */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 relative z-10">
        {services.map((service, index) => (
          <Link
            key={index}
            to={service.link}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/5 bg-gradient-to-b from-white/[0.07] to-white/[0.01] p-6 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-[#e09e9f]/40 hover:shadow-[0_20px_50px_rgba(224,158,159,0.15)]"
          >
            {/* Ambient Background Gradient Hover Light Overlay */}
            <div
              className={`absolute inset-0 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 bg-gradient-to-br ${service.color}`}
            />

            <div>
              {/* Icon Container Node Frame */}
              <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-xl text-[#e09e9f] mb-5 transition-all duration-500 group-hover:scale-110 group-hover:border-[#e09e9f]/40 group-hover:bg-gradient-to-br group-hover:from-white/[0.08] group-hover:to-transparent">
                {service.icon}
              </div>

              {/* Core Context Content Stack */}
              <h2 className="text-xl font-bold text-white group-hover:text-[#e09e9f] transition-colors duration-300">
                {service.title}
              </h2>

              <p className="text-white/60 text-sm mt-3 leading-relaxed font-light">
                {service.desc}
              </p>
            </div>

            {/* Bottom Meta & Call-To-Action Element Row */}
            <div className="mt-6 pt-4 border-t border-white/[0.03]">
              <p className="text-white/30 text-xs font-mono tracking-wide">
                {service.extra}
              </p>

              <div className="mt-4 flex items-center gap-1 text-xs font-bold text-[#daa4bc] opacity-60 group-hover:opacity-100 group-hover:text-[#e09e9f] transition-all duration-300 transform translate-x-0 group-hover:translate-x-1">
                Explore Matrix Module <FiArrowRight className="text-[10px]" />
              </div>
            </div>

          </Link>
        ))}
      </div>

    </div>
  );
}

export default Services;