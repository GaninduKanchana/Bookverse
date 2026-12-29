import Navbar from "./Navbar";
import Footer from "./Footer";
import ChatAssistant from "./ChatAssistant";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Layout({ children }) {
  return (
    // Added bg-[#1c1b1c] and w-full to ensure the background fills the entire screen
    // Added overflow-x-hidden to stop horizontal scrolling issues
    <div className="flex flex-col min-h-screen w-full bg-[#1c1b1c] text-white overflow-x-hidden">

      {/* TOP NAVBAR */}
      <Navbar />

      {/* TOASTS (global notifications) */}
      <ToastContainer position="top-right" autoClose={2000} />

      {/* PAGE CONTENT 
        - Removed any internal padding here to let pages control their own width
        - flex-1 makes sure this area grows to fill the gap between header/footer
      */}
      <main className="flex-1 w-full">
        {children}
      </main>

      {/* GLOBAL CHAT ASSISTANT 🤖 */}
      <ChatAssistant />

      {/* FOOTER */}
      <Footer />

    </div>
  );
}

export default Layout;