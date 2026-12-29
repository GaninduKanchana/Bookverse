import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"; 
import axios from "axios"; 
import { 
  FiTruck, 
  FiCheckCircle, 
  FiLoader, 
  FiPackage, 
  FiTerminal, 
  FiFileText,
  FiActivity,
  FiArrowLeft
} from "react-icons/fi";

import bookverseLogo from "../assets/logo.png";

const API_BASE_URL = "http://localhost:5000"; 

function OrderTracking() {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isUsingFallback, setIsUsingFallback] = useState(false);

  const structuralSteps = [
    { statusKey: "Order Received", title: "Order Received", desc: "Order received", delayDays: 0 },
    { statusKey: "Seller to Pack", title: "Seller to Pack", desc: "Seller is preparing your order", delayDays: 0 },
    { statusKey: "Packed", title: "Packed", desc: "Order packed", delayDays: 1 },
    { statusKey: "Ready To Ship", title: "Ready To Ship", desc: "Order will be handed over to [LK-DEX] soon", delayDays: 1 },
    { statusKey: "In Transit Logistics", title: "In Transit", desc: "Package is now picked up and heading to the logistics facility.[Kandy]", delayDays: 1 },
    { statusKey: "Picked Up", title: "Picked Up", desc: "Your order is on the way to Daraz Distribution Center[Kandy]", delayDays: 1 },
    { statusKey: "In Transit Facility", title: "In Transit", desc: "Order is near your Delivery Facility[Colombo - Greater]", delayDays: 3 },
    { statusKey: "Out For Delivery", title: "Out For Delivery", desc: "[LK-DEX] will attempt to deliver your package today.[Colombo - Greater]", delayDays: 16 },
    { statusKey: "Delivered", title: "Delivered", desc: "Package delivered![Colombo - Greater]", delayDays: 16 }
  ];

  const generateLogTimestamp = (baseDateStr, delayDays) => {
    if (!baseDateStr) return "...";
    try {
      const formattedStr = baseDateStr.includes(" ") ? baseDateStr.replace(" ", "T") : baseDateStr;
      const date = new Date(formattedStr);
      if (isNaN(date.getTime())) return baseDateStr; 
      date.setDate(date.getDate() + delayDays);
      return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) + " " + 
             date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false });
    } catch (e) {
      return baseDateStr;
    }
  };

  const fetchLiveDatabaseMetrics = async () => {
    const orderId = id || 1;
    try {
      const response = await axios.get(`${API_BASE_URL}/api/orders/${orderId}`); 
      if (response.data) {
        setOrder(response.data);
        setIsUsingFallback(false);
      }
    } catch (error) {
      const screenshotFallback = {
        id: orderId,
        user_id: 1,
        username: "hasindu",
        total_price: "2700.00",
        delivery_cost: "200.00",
        subtotal: "2500.00",
        status: "Delivered", 
        created_at: "2026-07-04T18:27:40.000Z", 
        items: [{ book_title: "Standard Package Shipment Content Order Manifest", quantity: 1, price: 2500.00 }]
      };
      setOrder(screenshotFallback);
      setIsUsingFallback(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLiveDatabaseMetrics();
    const syncInterval = setInterval(fetchLiveDatabaseMetrics, 7000); 
    return () => clearInterval(syncInterval);
  }, [id]);

  const getActiveStatusIndex = () => {
    if (!order || !order.status) return 0;
    const currentStatus = order.status.toLowerCase().trim();
    const index = structuralSteps.findIndex(s => s.statusKey.toLowerCase() === currentStatus || s.title.toLowerCase() === currentStatus);
    if (index !== -1) return index;
    if (currentStatus.includes("deliver")) return 8; 
    if (currentStatus.includes("out")) return 7;
    if (currentStatus.includes("transit")) return 6;
    if (currentStatus.includes("pick")) return 5;
    if (currentStatus.includes("ready")) return 3;
    if (currentStatus.includes("pack")) return 2;
    return 0;
  };

  const activeIndex = getActiveStatusIndex();

  const downloadInvoice = async () => {
    if (!order) return alert("No order data loaded.");

    const toBase64 = async (url) => {
      try {
        const data = await fetch(url);
        const blob = await data.blob();
        return new Promise((resolve) => {
          const reader = new FileReader();
          reader.readAsDataURL(blob);
          reader.onloadend = () => resolve(reader.result);
        });
      } catch (e) {
        return "";
      }
    };

    const logoBase64 = await toBase64(bookverseLogo);
    const txHash = `TXN-${Math.random().toString(36).substring(2, 11).toUpperCase()}-${order.id}`;
    
    const rawDate = new Date(order.created_at);
    const formattedDate = rawDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' }) + 
                          " at " + 
                          rawDate.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false });

    const itemsMarkup = order.items && order.items.length > 0 
      ? order.items.map(item => `
          <tr>
            <td style="padding: 24px 0; font-size: 15px; color: #ffffff; font-weight: 600; text-align: left; line-height: 1.5;">${item.book_title}</td>
            <td style="padding: 24px 0; font-size: 14px; font-family: 'Courier New', monospace; text-align: center; color: #ffffff; font-weight: bold;">${item.quantity || 1}</td>
            <td style="padding: 24px 0; font-size: 14px; font-family: 'Courier New', monospace; text-align: right; color: rgba(255,255,255,0.7);">Rs. ${Number(item.price || 0).toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
            <td style="padding: 24px 0; font-size: 16px; font-family: sans-serif; font-weight: 900; text-align: right; color: #e19e9e;">Rs. ${(Number(item.price || 0) * (item.quantity || 1)).toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
          </tr>`).join('')
      : `<tr>
          <td style="padding: 24px 0; font-size: 15px; color: #ffffff; font-weight: 600; text-align: left; line-height: 1.5;">Standard Package Shipment Content Order Manifest</td>
          <td style="padding: 24px 0; font-size: 14px; font-family: 'Courier New', monospace; text-align: center; color: #ffffff; font-weight: bold;">1</td>
          <td style="padding: 24px 0; font-size: 14px; font-family: 'Courier New', monospace; text-align: right; color: rgba(255,255,255,0.7);">Rs. ${Number(order.subtotal).toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
          <td style="padding: 24px 0; font-size: 16px; font-family: sans-serif; font-weight: 900; text-align: right; color: #e19e9e;">Rs. ${Number(order.subtotal).toLocaleString(undefined, {minimumFractionDigits: 2})}</td>
        </tr>`;

    const invoiceContent = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Receipt Manifest - #${order.id}</title>
        <style>
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body { background-color: #0d0813; color: #e8e8e8; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 40px 20px; display: flex; justify-content: center; }
          .receipt-card { width: 100%; max-width: 850px; padding: 55px; background: linear-gradient(180deg, #130c18 0%, #0d0711 100%); border-radius: 24px; border: 1px solid rgba(219, 165, 190, 0.15); box-shadow: 0 30px 70px rgba(0,0,0,0.8); position: relative; }
          .receipt-card::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 4px; background: linear-gradient(90deg, #dba5be, #e19e9e, #dba5be); border-top-left-radius: 24px; border-top-right-radius: 24px; }
          
          .brand-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 45px; }
          .logo-area { display: flex; align-items: center; gap: 16px; }
          .logo-img { height: 46px; width: auto; object-fit: contain; border-radius: 6px; }
          .brand-title { font-size: 28px; font-weight: 900; color: #ffffff; letter-spacing: 0.5px; line-height: 1.1; }
          .brand-subtitle { font-size: 10px; font-family: 'Courier New', monospace; color: #dba5be; letter-spacing: 2px; font-weight: bold; margin-top: 4px; }
          
          .meta-ledger { text-align: right; }
          .invoice-id { font-family: 'Courier New', monospace; font-size: 16px; font-weight: bold; color: #e19e9e; margin-bottom: 6px; letter-spacing: 0.5px; }
          .invoice-date { font-size: 13px; color: rgba(255,255,255,0.5); }

          .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 50px; }
          .info-block { background: rgba(255, 255, 255, 0.02); padding: 22px 26px; border-radius: 16px; border: 1px solid rgba(255, 255, 255, 0.04); }
          .block-title { font-size: 11px; font-family: 'Courier New', monospace; font-weight: bold; text-transform: uppercase; color: #dba5be; letter-spacing: 1.5px; margin-bottom: 16px; }
          .block-text { font-size: 14px; color: rgba(255,255,255,0.8); line-height: 1.7; }
          .block-text strong { color: rgba(255,255,255,0.9); font-weight: 600; }

          .items-table { width: 100%; border-collapse: collapse; margin-bottom: 40px; }
          .items-table th { padding-bottom: 14px; font-size: 11px; font-family: 'Courier New', monospace; color: rgba(255,255,255,0.4); text-transform: uppercase; letter-spacing: 1.5px; border-b: none; font-weight: bold; }
          .items-table td { border-top: 1px solid rgba(255,255,255,0.06); }
          
          .summary-wrapper { display: flex; justify-content: space-between; align-items: flex-start; border-top: 1px dashed rgba(255,255,255,0.15); padding-top: 35px; margin-bottom: 40px; }
          .security-seal { max-width: 380px; font-family: sans-serif; font-size: 12px; color: rgba(255,255,255,0.35); line-height: 1.6; }
          .seal-title { font-family: 'Courier New', monospace; font-size: 11px; color: rgba(255,255,255,0.5); font-weight: bold; letter-spacing: 1px; display: block; margin-bottom: 6px; }
          .seal-hash { font-family: 'Courier New', monospace; color: #dba5be; font-weight: bold; word-break: break-all; }
          
          .financial-totals { width: 340px; }
          .total-row { display: flex; justify-content: space-between; padding: 8px 0; font-size: 14px; color: rgba(255,255,255,0.6); }
          .grand-total-row { display: flex; justify-content: space-between; align-items: center; margin-top: 24px; padding-top: 16px; }
          .grand-label { font-size: 22px; font-weight: 900; color: #ffffff; }
          .grand-val { font-size: 22px; font-weight: 900; color: #e19e9e; }

          .receipt-footer { text-align: center; margin-top: 60px; }
          .thank-you { font-size: 16px; font-weight: bold; color: #ffffff; letter-spacing: 0.2px; margin-bottom: 10px; }
          .system-node-log { font-family: 'Courier New', monospace; font-size: 9px; color: rgba(255,255,255,0.25); text-transform: uppercase; letter-spacing: 2px; }
        </style>
      </head>
      <body>
        <div class="receipt-card">
          
          <div class="brand-header">
            <div class="logo-area">
              ${logoBase64 ? `<img src="${logoBase64}" class="logo-img" />` : `<div style="width:40px;height:40px;background:#dba5be;border-radius:6px;"></div>`}
              <div>
                <div class="brand-title">BOOKVERSE</div>
                <div class="brand-subtitle">OFFICIAL TRANSACTION MANIFEST</div>
              </div>
            </div>
            <div class="meta-ledger">
              <div class="invoice-id">REC-${order.id.toString().padStart(6, '0')}</div>
              <div class="invoice-date">${formattedDate}</div>
            </div>
          </div>

          <div class="info-grid">
            <div class="info-block">
              <div class="block-title">Customer Allocation Profile</div>
              <div class="block-text">
                <strong>Account Identifier:</strong> ${order.username}<br />
                <strong>Database Token ID:</strong> USR-${(order.user_id || 1).toString().padStart(4, '0')}<br />
                <strong>Fulfillment Node:</strong> Verified Local Delivery Destination
              </div>
            </div>
            <div class="info-block">
              <div class="block-title">Payment Settlement Gateway</div>
              <div class="block-text">
                <strong>Settlement Route:</strong> Secure API Digital Clearing<br />
                <strong>Transaction Status:</strong> <span style="color:#4ade80; font-weight:bold;">COMPLETED</span><br />
                <strong>Log Core State:</strong> ${order.status}
              </div>
            </div>
          </div>

          <table class="items-table">
            <thead>
              <tr>
                <th style="width: 55%; text-align: left;">Item Component Descriptor</th>
                <th style="width: 10%; text-align: center;">Qty</th>
                <th style="width: 15%; text-align: right;">Unit Val</th>
                <th style="width: 20%; text-align: right;">Net Total</th>
              </tr>
            </thead>
            <tbody>
              ${itemsMarkup}
            </tbody>
          </table>

          <div class="summary-wrapper">
            <div class="security-seal">
              <span class="seal-title">DIGITAL CRYPTO STAMP SECURE</span>
              Hash Vector Authorization Node:<br />
              <span class="seal-hash">${txHash}</span><br />
              <div style="margin-top: 10px; font-size:11px; opacity:0.7;">All acquisition taxes are computed and secured via automated system protocols.</div>
            </div>
            
            <div class="financial-totals">
              <div class="total-row">
                <span>Subtotal Aggregate:</span>
                <span style="font-family:sans-serif; color:#ffffff;">Rs. ${Number(order.subtotal).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
              </div>
              <div class="total-row">
                <span>Logistic Allocation Cost:</span>
                <span style="font-family:sans-serif; color:#ffffff;">Rs. ${Number(order.delivery_cost).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
              </div>
              <div class="grand-total-row">
                <span class="grand-label">Total Settled:</span>
                <span class="grand-val">Rs. ${Number(order.total_price).toLocaleString(undefined, {minimumFractionDigits: 2})}</span>
              </div>
            </div>
          </div>

          <div class="receipt-footer">
            <div class="thank-you">Thank you for your acquisition inside the BookVerse ecosystem.</div>
            <div class="system-node-log">SYSTEM SECURE LEDGER BLOCK VERIFIED ENTRY • REFRESHMENT OK</div>
          </div>

        </div>
      </body>
      </html>
    `;

    const blob = new Blob([invoiceContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `BookVerse-Receipt-Order-${order.id}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0e0811] flex items-center justify-center font-mono text-[#e19e9e] text-xs uppercase tracking-widest gap-2">
        <FiLoader className="animate-spin text-sm" /> Synchronizing...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0e0811] text-[#e8e8e8] relative px-4 sm:px-8 py-12 font-sans antialiased">
      {isUsingFallback && (
        <div className="max-w-6xl mx-auto mb-6 bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 text-center text-xs font-mono text-amber-400">
          ⚠️ Running on Screenshot Fallback Mode (API Endpoint at <code className="bg-black/40 px-1 py-0.5 rounded text-white">{API_BASE_URL}</code> could not be reached). UI is fully interactive for testing!
        </div>
      )}

      <div className="max-w-6xl mx-auto mb-6">
        <button onClick={() => navigate("/orders")} className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-[#e19e9e] hover:text-white transition-colors">
          <FiArrowLeft /> Back to Management Core
        </button>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 relative">
        <div className="lg:col-span-4 space-y-6">
          <div className="border border-white/[0.05] bg-[#140d18]/80 p-6 rounded-2xl flex flex-col items-start gap-4">
            <div className="flex justify-between items-center w-full">
              <div className="flex items-center gap-2 px-2.5 py-1 rounded border border-[#dba5be]/20 bg-[#dba5be]/5 text-[#dba5be] text-[10px] font-mono tracking-widest uppercase">
                <FiTerminal /> ORDER DATABASE TRACKER
              </div>
              <img src={bookverseLogo} alt="BookVerse Logo" className="h-7 object-contain opacity-80" />
            </div>
            <h1 className="text-3xl font-black uppercase text-white tracking-tight leading-none mt-2">LIVE SYSTEM<br /><span className="bg-gradient-to-r from-[#dba5be] to-[#e19e9e] bg-clip-text text-transparent">STATUS</span></h1>
          </div>

          {order && (
            <div className="border border-white/[0.05] bg-white/[0.02] p-6 rounded-2xl space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-white/[0.05]">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-[#e19e9e]"><FiPackage /></div>
                <div>
                  <p className="text-[10px] font-mono text-white/40 uppercase">ORDER ID IDENTITY</p>
                  <p className="font-mono font-bold text-white">#{order.id}</p>
                </div>
              </div>
              <div className="space-y-2.5 font-mono text-xs text-white/60">
                <div className="flex justify-between"><span>USERNAME:</span><span className="text-white font-bold">{order.username}</span></div>
                <div className="flex justify-between"><span>SUBTOTAL:</span><span className="text-white">Rs. {Number(order.subtotal).toFixed(2)}</span></div>
                <div className="flex justify-between"><span>DELIVERY COST:</span><span className="text-white">Rs. {Number(order.delivery_cost).toFixed(2)}</span></div>
                <div className="flex justify-between border-t border-white/5 pt-2 text-sm font-bold"><span>TOTAL PAID:</span><span className="text-[#e19e9e]">Rs. {Number(order.total_price).toFixed(2)}</span></div>
              </div>
            </div>
          )}

          <div className="border border-white/[0.05] bg-gradient-to-b from-[#1c1224] to-[#100916] p-5 rounded-2xl space-y-3 text-center">
            <span className="text-[10px] font-mono text-white/40 tracking-wider uppercase block">DOCUMENT EXPORT PANEL</span>
            <button onClick={downloadInvoice} className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#dba5be] to-[#e19e9e] text-black font-mono font-bold text-xs uppercase tracking-widest hover:opacity-90 active:scale-[0.99] transition-all cursor-pointer">
              <FiFileText /> DOWNLOAD RECEIPT
            </button>
          </div>
        </div>

        <div className="lg:col-span-8 border border-white/[0.05] bg-white/[0.02] rounded-2xl p-6 sm:p-8">
           <div className="flex items-center justify-between pb-4 border-b border-white/[0.05] mb-6">
            <h2 className="text-sm font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2"><FiActivity className="text-[#e19e9e]" /> PIPELINE DISPATCH MILESTONES</h2>
          </div>
          <div className="relative pl-2 sm:pl-6 space-y-6">
            <div className="absolute top-3 bottom-3 left-[23px] sm:left-[39px] w-[1px] bg-white/10 z-0"></div>
            {[...structuralSteps].reverse().map((block, revIndex) => {
              const originalIdx = (structuralSteps.length - 1) - revIndex;
              const isActive = originalIdx === activeIndex;
              const isCompleted = originalIdx < activeIndex;
              const isPending = originalIdx > activeIndex;
              return (
                <div key={originalIdx} className={`transition-opacity duration-300 ${isPending ? "opacity-30" : "opacity-100"}`}>
                  <div className="flex gap-4 sm:gap-6 items-center relative z-10">
                    <div>
                      {isActive ? (
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#dba5be] to-[#e19e9e] flex items-center justify-center text-black shadow-lg shadow-[#e19e9e]/20"><FiTruck className="text-sm sm:text-base animate-bounce" /></div>
                      ) : isCompleted ? (
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/5 border border-white/20 flex items-center justify-center text-[#e19e9e]"><FiCheckCircle className="text-sm sm:text-base" /></div>
                      ) : (
                        <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#0e0811] border border-white/10 flex items-center justify-center text-white/20 font-mono text-xs">0{originalIdx + 1}</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <h3 className={`text-sm font-mono font-bold uppercase tracking-wide ${isActive ? "text-white" : "text-white/60"}`}>{block.title}</h3>
                        <span className="text-white/40 font-mono text-[10px] whitespace-nowrap">{generateLogTimestamp(order?.created_at, block.delayDays)}</span>
                      </div>
                      <p className="text-xs text-white/40 mt-0.5">{block.desc}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderTracking;