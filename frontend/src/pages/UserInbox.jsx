import React, { useState, useEffect } from "react";

const UserInbox = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUserMessages = async () => {
      // Retrieve the authentication token safely from storage
      const token = localStorage.getItem("token");

      if (!token) {
        setError("You must be logged in to view your support inbox.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch("http://localhost:5000/api/user/messages", {
          method: "GET",
          headers: {
            "Authorization": `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        });

        if (!response.ok) {
          throw new Error("Failed to retrieve communications records from server.");
        }

        const data = await response.json();
        setMessages(data);
      } catch (err) {
        console.error("Inbox fetch error:", err);
        setError(err.message || "An unexpected error occurred while loading messages.");
      } finally {
        setLoading(false);
      }
    };

    fetchUserMessages();
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "40px" }}>
        <h3>Loading your inbox messages...</h3>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: "20px", color: "#dc3545", textAlign: "center" }}>
        <p><strong>Error:</strong> {error}</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      <h2 style={{ marginBottom: "24px", borderBottom: "2px solid #eee", paddingBottom: "10px" }}>
        Support & Message History
      </h2>

      {messages.length === 0 ? (
        <div style={{ textAlign: "center", padding: "30px", color: "#6c757d", background: "#f8f9fa", borderRadius: "8px" }}>
          <p>You haven't submitted any questions or contact requests yet.</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              style={{
                border: "1px solid #e0e0e0",
                borderRadius: "8px",
                padding: "20px",
                backgroundColor: "#fff",
                boxShadow: "0 2px 4px rgba(0,0,0,0.05)"
              }}
            >
              {/* Header Info */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <span style={{ fontSize: "0.85rem", color: "#6c757d" }}>
                  Submitted: {new Date(msg.created_at).toLocaleDateString()} at {new Date(msg.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </span>
                <span 
                  style={{
                    fontSize: "0.8rem",
                    fontWeight: "bold",
                    textTransform: "uppercase",
                    padding: "4px 8px",
                    borderRadius: "4px",
                    backgroundColor: msg.status === "replied" ? "#d4edda" : "#fff3cd",
                    color: msg.status === "replied" ? "#155724" : "#856404"
                  }}
                >
                  {msg.status}
                </span>
              </div>

              {/* User Question */}
              <div style={{ marginBottom: "16px" }}>
                <strong style={{ color: "#333", display: "block", marginBottom: "4px" }}>Your Inquiry:</strong>
                <p style={{ margin: 0, color: "#555", backgroundColor: "#fdfdfd", padding: "10px", borderRadius: "4px", borderLeft: "3px solid #007bff" }}>
                  {msg.message}
                </p>
              </div>

              {/* Admin Reply Block */}
              {msg.reply_message ? (
                <div style={{ backgroundColor: "#f8f9fa", padding: "15px", borderRadius: "6px", border: "1px dashed #ced4da" }}>
                  <strong style={{ color: "#28a745", display: "block", marginBottom: "6px" }}>
                    💡 Admin Team Response:
                  </strong>
                  <p style={{ margin: 0, color: "#333", lineHeight: "1.5" }}>
                    {msg.reply_message}
                  </p>
                </div>
              ) : (
                <div style={{ color: "#6c757d", fontStyle: "italic", fontSize: "0.9rem" }}>
                  Our administration team is reviewing your message. A reply will appear directly here.
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserInbox;