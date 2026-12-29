const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config(); 

const app = express();

app.use(cors());
app.use(express.json());

// JWT SECRET KEY
const JWT_SECRET = process.env.JWT_SECRET || "your_super_secret_key_123_456";

// ==========================================
// [DATABASE] INITIALIZE MYSQL PROMISE POOL
// ==========================================
const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "admin123",
  database: process.env.DB_DATABASE || "bookstore",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  multipleStatements: true
});

const db = pool.promise();

// Verification & Table Initialization
(async () => {
  try {
    const connection = await db.getConnection();
    console.log("[SUCCESS] MySQL Connection Pool Connected");
    connection.release();

    // Users table initialization setup
    await db.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        role VARCHAR(50) DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // User stats table setup
    await db.query(`
      CREATE TABLE IF NOT EXISTS user_stats (
        user_id INT PRIMARY KEY,
        total_orders INT DEFAULT 0,
        total_spent DECIMAL(10, 2) DEFAULT 0.00,
        total_units INT DEFAULT 0,
        last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    // Contact messages table setup 
    await db.query(`
      CREATE TABLE IF NOT EXISTS contact_messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(255) NOT NULL, 
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        message TEXT NOT NULL,
        reply TEXT DEFAULT NULL, 
        status VARCHAR(50) DEFAULT 'unread',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Reviews table setup
    await db.query(`
      CREATE TABLE IF NOT EXISTS reviews (
        id INT AUTO_INCREMENT PRIMARY KEY,
        book_name VARCHAR(255) NOT NULL,
        user_name VARCHAR(255) NOT NULL,
        rating INT DEFAULT 5,
        comment TEXT NOT NULL,
        status VARCHAR(50) DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Orders table initialization setup
    await db.query(`
      CREATE TABLE IF NOT EXISTS orders (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        username VARCHAR(255) NOT NULL,
        total_price DECIMAL(10, 2) NOT NULL,
        delivery_cost DECIMAL(10, 2) DEFAULT 0.00,
        subtotal DECIMAL(10, 2) NOT NULL,
        status VARCHAR(50) DEFAULT 'Processing',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Order items table initialization setup
    await db.query(`
      CREATE TABLE IF NOT EXISTS order_items (
        id INT AUTO_INCREMENT PRIMARY KEY,
        order_id INT NOT NULL,
        username VARCHAR(255) NOT NULL,
        book_id INT NOT NULL,
        book_title VARCHAR(255) NOT NULL,
        price DECIMAL(10, 2) NOT NULL,
        quantity INT DEFAULT 1
      )
    `);

    // ==========================================
    // [LIVE MIGRATION] FORCE STRUCTURAL SYNC
    // ==========================================
    const [columns] = await db.query("SHOW COLUMNS FROM contact_messages");
    const columnNames = columns.map(c => c.Field);

    if (!columnNames.includes("username")) {
      await db.query("ALTER TABLE contact_messages ADD COLUMN username VARCHAR(255) NOT NULL AFTER id");
      console.log("[MIGRATION] Added missing 'username' field to contact_messages table.");
    }
    if (!columnNames.includes("reply")) {
      await db.query("ALTER TABLE contact_messages ADD COLUMN reply TEXT DEFAULT NULL AFTER message");
      console.log("[MIGRATION] Added missing 'reply' field to contact_messages table.");
    }
    if (columnNames.includes("reply_message")) {
      await db.query("ALTER TABLE contact_messages DROP COLUMN reply_message");
      console.log("[MIGRATION] Purged legacy 'reply_message' schema artifacts.");
    }

    console.log("[INITIALIZED] Database core table metrics checked/verified.");

  } catch (err) {
    console.error("[CRITICAL] Database table initialization workflows failed:", err.message);
  }
})();

// ==========================================
// [SECURITY] MIDDLEWARE TO ROUTE USER CONTEXT
// ==========================================
const verifyToken = (req, res, next) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1]; 

  if (!token) {
    return res.status(403).json({ message: "Access token missing from verification gateway." });
  }

  jwt.verify(token, JWT_SECRET, (err, decodedPayload) => {
    if (err) {
      return res.status(401).json({ message: "Invalid or expired user access token signature." });
    }
    req.user = decodedPayload; 
    next();
  });
};

// Memory Cache to track rapid duplicate transactions
const antiDuplicateLock = new Map();


// ==========================================
// [SYSTEM] REVIEWS API SUB-SYSTEM
// ==========================================

// Fetch live reviews specific to a single book component instance
app.get("/api/feedback/book/:id", async (req, res) => {
  try {
    const bookIdentifier = String(req.params.id).trim();

    const [result] = await db.query(
      `SELECT * FROM reviews 
       WHERE status = 'posted' 
       AND (id = ? OR LOWER(book_name) = LOWER(?)) 
       ORDER BY created_at DESC`,
      [bookIdentifier, bookIdentifier]
    );

    return res.json(result);
  } catch (err) {
    console.error("[SQL ERROR] Single book review collection failed:", err);
    return res.status(500).json({ 
      message: "Failed extracting repository sync feeds for this specific item context.", 
      details: err.message 
    });
  }
});

// Public route to pull records down into the UI template stream - Filtered via 'posted'
app.get("/api/reviews", async (req, res) => {
  try {
    const [result] = await db.query(
      "SELECT * FROM reviews WHERE status = 'posted' ORDER BY created_at DESC"
    );
    return res.json(result);
  } catch (err) {
    console.error("[SQL ERROR] Public stream extraction failed:", err);
    return res.status(500).json({ message: "Failed extracting repository sync feeds.", details: err.message });
  }
});

// Submit a new product review safely
app.post("/api/reviews", verifyToken, async (req, res) => {
  try {
    const targetBook = req.body.book_name || req.body.book || req.body.bookName || "Unknown Volume";
    const operatorName = req.body.user_name || req.body.name || req.body.userName || req.user.username || "Anonymous";
    const logComment = req.body.comment || req.body.message || req.body.feedback || "No comment content logged.";
    
    let numericalRating = 5;
    if (req.body.rating !== undefined && req.body.rating !== null) {
      const parsedRating = parseInt(req.body.rating, 10);
      if (!isNaN(parsedRating)) {
        numericalRating = Math.max(1, Math.min(5, parsedRating));
      }
    }

    const sql = `INSERT INTO reviews (book_name, user_name, rating, comment, status) VALUES (?, ?, ?, ?, 'pending')`;
    
    await db.query(sql, [
      String(targetBook).trim(), 
      String(operatorName).trim(), 
      numericalRating, 
      String(logComment).trim()
    ]);
    
    return res.json({ 
      success: true, 
      message: "Review log submitted successfully and is awaiting moderation clearance." 
    });

  } catch (err) {
    console.error("====== CRITICAL MYSQL REJECTION TELEMETRY ======");
    console.error("Message:", err.message);
    console.error("================================================");

    return res.status(500).json({ 
      message: "Transmission packet rejected by database host.", 
      error_code: err.code,
      details: err.message 
    });
  }
});

// ADMIN ONLY: Fetch ALL database review entries
app.get("/api/admin/reviews", verifyToken, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admin authorization level required." });
  }

  try {
    const [result] = await db.query("SELECT * FROM reviews ORDER BY created_at DESC");
    res.json(result);
  } catch (err) {
    console.error("[SQL ERROR] Admin review dump retrieval failed:", err);
    res.status(500).json({ message: "Failed extracting reviews table data assets.", details: err.message });
  }
});

// ADMIN ONLY: Mutate status parameters (Approve / Post to Live)
app.put("/api/admin/reviews/:id/status", verifyToken, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admin authorization level required." });
  }

  const { id } = req.params;
  const { status } = req.body; 

  try {
    const [result] = await db.query("UPDATE reviews SET status = ? WHERE id = ?", [status, id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Target review matching identifier index missing." });
    }
    res.json({ success: true, message: `Review status successfully switched to ${status} in the core database matrix.` });
  } catch (err) {
    console.error("[SQL ERROR] Review entry modification sequence aborted:", err);
    res.status(500).json({ message: "Database cell modification error.", details: err.message });
  }
});

// ADMIN ONLY: Hard delete review entries
app.delete("/api/admin/reviews/:id", verifyToken, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admin privileges required." });
  }

  const { id } = req.params;

  try {
    const [result] = await db.query("DELETE FROM reviews WHERE id = ?", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Target review record target missing from database metrics." });
    }
    res.json({ success: true, message: "Review track successfully wiped from relational tables." });
  } catch (err) {
    console.error("[SQL ERROR] Deleting track operation failed:", err);
    return res.status(500).json({ message: "Database transaction execution breakdown.", details: err.message });
  }
});


// ==========================================
// [SYSTEM] INTERNAL USER-SUPPORT COMMUNICATIONS
// ==========================================

// POST: User submits a question
app.post("/api/contact", verifyToken, async (req, res) => {
  const { name, email, message } = req.body;
  const username = req.user.username; 

  if (!name || !email || !message) {
    return res.status(400).json({ message: "All message payload metrics are required." });
  }

  try {
    const sql = "INSERT INTO contact_messages (username, name, email, message) VALUES (?, ?, ?, ?)";
    await db.query(sql, [username, name.trim(), email.trim(), message.trim()]);

    res.json({ success: true, message: "Your message has been dispatched to the Admin dashboard!" });
  } catch (err) {
    console.error("[SQL ERROR] Direct incoming message registration failed:", err);
    return res.status(500).json({ message: "System failed to store message payload data.", details: err.message });
  }
});

// POST: Admin replies to a specific message ID
app.post("/api/contact/reply/:id", verifyToken, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admin privileges required." });
  }

  const { id } = req.params;
  const { replyMessage } = req.body;

  if (!replyMessage || replyMessage.trim() === "") {
    return res.status(400).json({ message: "Reply message body cannot be empty." });
  }

  try {
    const sql = "UPDATE contact_messages SET reply = ?, status = 'replied' WHERE id = ?";
    const [result] = await db.query(sql, [replyMessage.trim(), id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Target message query index not found." });
    }

    res.json({ success: true, message: "Reply updated successfully in database framework." });
  } catch (err) {
    console.error("[SQL ERROR] Admin reply routing operation failed:", err);
    return res.status(500).json({ message: "Database update error.", details: err.message });
  }
});

// GET: Fetch messages asked by the currently logged-in user
app.get("/api/user/messages", verifyToken, async (req, res) => {
  const username = req.user.username;

  try {
    const [result] = await db.query("SELECT id, username, name, email, message, reply, status, created_at FROM contact_messages WHERE username = ? ORDER BY created_at DESC", [username]);
    res.json(result); 
  } catch (err) {
    console.error("[SQL ERROR] Fetching user-specific communications logs failed:", err);
    return res.status(500).json({ message: "Database query route broken.", details: err.message });
  }
});

// GET: Admin fetches all messages in the platform
app.get("/api/contact-messages", verifyToken, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admin privileges required." });
  }

  try {
    const [result] = await db.query("SELECT id, username, name, email, message, reply, status, created_at FROM contact_messages ORDER BY created_at DESC");
    res.json(result);
  } catch (err) {
    console.error("[SQL ERROR] Fetching complete contact records failed:", err);
    return res.status(500).json({ message: "Database read operation failed.", details: err.message });
  }
});

// DELETE: Secure endpoint to purge message logs
app.delete("/api/contact-messages/:id", verifyToken, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admin privileges required." });
  }

  const { id } = req.params;
  const sql = "DELETE FROM contact_messages WHERE id = ?";

  try {
    const [result] = await db.query(sql, [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Target message ID absent from registry metrics." });
    }
    res.json({ success: true, message: "Message record successfully purged." });
  } catch (err) {
    console.error("[SQL ERROR] Purging contact record failed:", err);
    return res.status(500).json({ message: "Database deletion mutation execution failed.", details: err.message });
  }
});


// ==========================================
// [SYSTEM] BOOKS MANAGEMENT SYSTEM ENDPOINTS
// ==========================================

// GET ALL BOOKS
app.get("/api/books", async (req, res) => {
  try {
    const [result] = await db.query("SELECT *, IFNULL(discount, 0) AS discount FROM books");
    res.json(result);
  } catch (err) {
    console.error("[SQL ERROR] Fetching books failed:", err);
    return res.status(500).json({ message: "Database query failed", details: err.message });
  }
});

// ADD NEW BOOK
app.post("/api/books", async (req, res) => {
  const { 
    title, price, image, genre, tags, isbn, author, discount,
    featured, best_seller, popular, new_arrival, top_pick, editors_pick, editors_choice, editorsPick 
  } = req.body;

  const sql = `
    INSERT INTO books (
      title, price, image, genre, tags, isbn, author, discount,
      featured, best_seller, popular, new_arrival, top_pick, editors_pick
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  const parseBool = (val) => (val === true || val === 1 || val === "true" || val === "1") ? 1 : 0;

  const isbnValue = isbn && isbn.trim() !== "" ? isbn.trim() : "N/A";
  const authorValue = author && author.trim() !== "" ? author.trim() : "Unknown Author";
  const safeTags = Array.isArray(tags) ? JSON.stringify(tags) : JSON.stringify([]);
  const safePrice = price ? Number(price) : 0.00;
  const safeDiscount = discount !== undefined && discount !== null ? Number(discount) : 0.00;
  const safeImage = image && image.trim() !== "" ? image.trim() : "";

  const finalEditorsPick = editors_pick !== undefined ? editors_pick : (editors_choice !== undefined ? editors_choice : editorsPick);

  try {
    const [result] = await db.query(sql, [
      title, safePrice, safeImage, genre, safeTags, isbnValue, authorValue, safeDiscount,
      parseBool(featured), parseBool(best_seller), parseBool(popular), 
      parseBool(new_arrival), parseBool(top_pick), parseBool(finalEditorsPick)
    ]);
    res.json({ message: "Book successfully added to database", id: result.insertId });
  } catch (err) {
    console.error("[SQL ERROR] Adding book failed:", err);
    return res.status(500).json({ message: "Failed to create book record", details: err.message });
  }
});

// UPDATE AN EXISTING BOOK
app.put("/api/books/:id", async (req, res) => {
  const { id } = req.params;
  const { 
    title, price, image, genre, tags, isbn, author, discount,
    featured, best_seller, popular, new_arrival, top_pick,
    editors_pick, editors_choice, editorsPick, trending, trending_now
  } = req.body;
  
  const finalTitle = title && title.trim() !== "" ? title.trim() : null;
  const finalPrice = price !== undefined && price !== null ? Number(price) : null; 
  const finalDiscount = discount !== undefined && discount !== null ? Number(discount) : null;
  const finalImage = image && image.trim() !== "" ? image.trim() : null;
  const finalGenre = genre && genre.trim() !== "" ? genre.trim() : null;
  const finalIsbn = isbn && isbn.trim() !== "" ? isbn.trim() : null;
  const finalAuthor = author && author.trim() !== "" ? author.trim() : null;
  
  let finalTags = null;
  if (tags) {
    if (Array.isArray(tags)) {
      finalTags = JSON.stringify(tags);
    } else if (typeof tags === "string" && tags.trim() !== "") {
      finalTags = tags.startsWith("[") ? tags : JSON.stringify(tags.split(",").map(t => t.trim()));
    }
  }

  const parseBoolUpdate = (val) => {
    if (val === undefined || val === null || val === "") return null;
    return (val === true || val === 1 || val === "true" || val === "1") ? 1 : 0;
  };

  const finalFeatured = featured;
  const finalBestSeller = best_seller;
  const finalPopular = popular;
  const finalNewArrival = new_arrival;
  const finalTopPick = top_pick !== undefined ? top_pick : (trending !== undefined ? trending : trending_now);
  const finalEditorsPick = editors_pick !== undefined ? editors_pick : (editors_choice !== undefined ? editors_choice : editorsPick);
  
  const sql = `
    UPDATE books 
    SET title = COALESCE(?, title), 
        price = COALESCE(?, price), 
        image = COALESCE(?, image), 
        genre = COALESCE(?, genre), 
        tags = COALESCE(?, tags), 
        isbn = COALESCE(?, isbn), 
        author = COALESCE(?, author), 
        discount = COALESCE(?, discount),
        featured = COALESCE(?, featured), 
        best_seller = COALESCE(?, best_seller), 
        popular = COALESCE(?, popular), 
        new_arrival = COALESCE(?, new_arrival), 
        top_pick = COALESCE(?, top_pick), 
        editors_pick = COALESCE(?, editors_pick)
    WHERE id = ?
  `;

  try {
    const [result] = await db.query(sql, [
      finalTitle, finalPrice, finalImage, finalGenre, finalTags, finalIsbn, finalAuthor, finalDiscount,
      parseBoolUpdate(finalFeatured), parseBoolUpdate(finalBestSeller), parseBoolUpdate(finalPopular), 
      parseBoolUpdate(finalNewArrival), parseBoolUpdate(finalTopPick), parseBoolUpdate(finalEditorsPick),
      Number(id)
    ]);
    
    if (result && result.affectedRows === 0) {
      return res.status(404).json({ message: "Book ID not found in database registry maps." });
    }
    res.json({ message: "Book updated successfully in database" });
  } catch (err) {
    console.error("[SQL ERROR] Updating book failed:", err);
    return res.status(500).json({ message: "Failed to update book record in database architecture.", details: err.message });
  }
});

// DELETE A BOOK RECORD
app.delete("/api/books/:id", async (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM books WHERE id = ?";

  try {
    const [result] = await db.query(sql, [id]);
    if (result && result.affectedRows === 0) {
      return res.status(404).json({ message: "Target ID context index absent from core system records." });
    }
    res.json({ message: "Book entry purged successfully" });
  } catch (err) {
    console.error("[SQL ERROR] Deleting book failed:", err);
    return res.status(500).json({ message: "Failed to delete target inventory entry.", details: err.message });
  }
});


// ==========================================
// [SYSTEM] COMPARTMENTALIZED ORDERS ACTIONS
// ==========================================

// 👑 ADMIN ONLY: GET ALL PLACED ORDERS (Includes User Placement Metadata)
app.get("/api/orders/all", verifyToken, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admin privileges required." });
  }

  try {
    const [orders] = await db.query("SELECT * FROM orders ORDER BY created_at DESC");
    if (orders.length === 0) return res.json([]);

    const orderIds = orders.map(o => o.id);
    const [items] = await db.query("SELECT * FROM order_items WHERE order_id IN (?)", [orderIds]);

    const structuralPayload = orders.map(order => ({
      id: order.id, 
      order_id: order.id, 
      user_id: order.user_id, 
      username: order.username, // Holds the name/email of who placed the order
      total_price: Number(order.total_price), 
      delivery_cost: Number(order.delivery_cost), 
      subtotal: Number(order.subtotal),
      status: order.status, 
      created_at: order.created_at,
      userEmail: order.username, // Safety alias interface variable matching dashboard configuration
      items: items.filter(item => item.order_id === order.id).map(item => ({
        item_id: item.id, 
        book_id: item.book_id, 
        book_title: item.book_title, 
        price: Number(item.price), 
        quantity: item.quantity
      }))
    }));
    
    res.json(structuralPayload);
  } catch (err) {
    console.error("[SQL ERROR] Admin gathering global orders failed:", err);
    res.status(500).json({ message: "Global orders ledger channel extraction breakdown.", details: err.message });
  }
});

// USER RETRIEVAL: GET OWN ORDERS
app.get("/api/orders", verifyToken, async (req, res) => {
  const userId = req.user.id;
  try {
    const [orders] = await db.query("SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC", [userId]);
    if (orders.length === 0) return res.json([]);

    const orderIds = orders.map(o => o.id);
    const [items] = await db.query("SELECT * FROM order_items WHERE order_id IN (?)", [orderIds]);

    const structuralPayload = orders.map(order => ({
      id: order.id, order_id: order.id, user_id: order.user_id, username: order.username,
      total_price: Number(order.total_price), delivery_cost: Number(order.delivery_cost), subtotal: Number(order.subtotal),
      status: order.status, created_at: order.created_at,
      items: items.filter(item => item.order_id === order.id).map(item => ({
          item_id: item.id, book_id: item.book_id, book_title: item.book_title, price: Number(item.price), quantity: item.quantity
      }))
    }));
    res.json(structuralPayload);
  } catch (err) {
    res.status(500).json({ message: "Data extraction channel exception.", details: err.message });
  }
});

// 🔍 GET SINGLE ORDER BY ID (For Order Tracking UI) - Placed safely at the bottom of static routes
app.get("/api/orders/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const [orders] = await db.query("SELECT * FROM orders WHERE id = ?", [id]);
    
    if (orders.length === 0) {
      return res.status(404).json({ message: "Target order tracking index context absent." });
    }

    // Return the specific order object the tracking page needs
    res.json(orders[0]);
  } catch (err) {
    console.error("[SQL ERROR] Single order extraction failed:", err);
    return res.status(500).json({ 
      message: "Database single query channel exception.", 
      details: err.message 
    });
  }
});

// 👑 ADMIN ONLY: UPDATE ORDER STATUS PROGRESSION (e.g. Shipped, Delivered)
app.put("/api/orders/:id/status", verifyToken, async (req, res) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admin privileges required." });
  }

  const { id } = req.params;
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ message: "Missing status modification string payload value." });
  }

  try {
    const [result] = await db.query("UPDATE orders SET status = ? WHERE id = ?", [status, id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Target system order tracking index context absent." });
    }
    res.json({ success: true, message: `Pipeline status successfully advanced to ${status}.` });
  } catch (err) {
    console.error("[SQL ERROR] Modifying administrative routing status value failure:", err);
    res.status(500).json({ message: "Database update state machine breakdown.", details: err.message });
  }
});

// USER SUBMISSION: PLACE AN ORDER
app.post("/api/orders", verifyToken, async (req, res) => {
  const { items, total_price, deliveryCost, subtotal } = req.body;
  const userId = req.user.id; 
  const username = req.user.username; 

  if (!items || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: "Order items matrix layout empty or corrupt." });
  }

  const calculatedTotal = total_price || items.reduce((sum, item) => sum + (item.price * (item.quantity || 1)), 0);
  const safeDeliveryCost = deliveryCost || 0.00;
  const safeSubtotal = subtotal || (calculatedTotal - safeDeliveryCost);
  const totalUnitsCalculated = items.reduce((sum, item) => sum + (item.quantity || item.qty || 1), 0);

  const lockKey = `${userId}-${calculatedTotal}`;
  const lastOrderTimestamp = antiDuplicateLock.get(lockKey);
  const now = Date.now();

  if (lastOrderTimestamp && (now - lastOrderTimestamp < 30000)) {
    return res.status(429).json({ success: false, message: "Duplicate order pipeline processing blocked safely." });
  }

  antiDuplicateLock.set(lockKey, now);
  setTimeout(() => antiDuplicateLock.delete(lockKey), 30000);

  let connection;

  try {
    connection = await db.getConnection();
    await connection.beginTransaction();

    const [orderResult] = await connection.query(
      "INSERT INTO orders (user_id, username, total_price, delivery_cost, subtotal, status) VALUES (?, ?, ?, ?, ?, 'Processing')",
      [userId, username, calculatedTotal, safeDeliveryCost, safeSubtotal]
    );

    const newOrderId = orderResult.insertId;
    const bulkItemValues = items.map((item) => [
      newOrderId, username, item.id || item.book_id,
      item.book_title || item.title || "Volume Log Entry", item.price, item.quantity || item.qty || 1
    ]);

    await connection.query("INSERT INTO order_items (order_id, username, book_id, book_title, price, quantity) VALUES ?", [bulkItemValues]);

    const upsertStatsSql = `
      INSERT INTO user_stats (user_id, total_orders, total_spent, total_units)
      VALUES (?, 1, ?, ?) ON DUPLICATE KEY UPDATE
        total_orders = total_orders + 1, total_spent = total_spent + ?, total_units = total_units + ?
    `;
    await connection.query(upsertStatsSql, [userId, calculatedTotal, totalUnitsCalculated, calculatedTotal, totalUnitsCalculated]);

    await connection.commit();
    res.status(201).json({ success: true, message: "Order synchronized permanently with backend ledger assets.", orderId: newOrderId });
  } catch (error) {
    if (connection) await connection.rollback();
    antiDuplicateLock.delete(lockKey); 
    res.status(500).json({ message: "Database transactional write mutation error.", details: error.message });
  } finally {
    if (connection) connection.release();
  }
});

app.get("/api/orders/user/:userId", verifyToken, async (req, res) => {
  const { userId } = req.params;
  if (Number(userId) !== Number(req.user.id)) return res.status(430).json({ message: "Identity mismatch authorization rejection pattern." });

  try {
    const [orders] = await db.query("SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC", [userId]);
    if (orders.length === 0) return res.json([]);

    const orderIds = orders.map(o => o.id);
    const [items] = await db.query("SELECT * FROM order_items WHERE order_id IN (?)", [orderIds]);

    const structuralPayload = orders.map(order => ({
      id: order.id, order_id: order.id, total_price: Number(order.total_price), delivery_cost: Number(order.delivery_cost),
      subtotal: Number(order.subtotal), status: order.status, created_at: order.created_at,
      items: items.filter(item => item.order_id === order.id).map(item => ({
          item_id: item.id, book_id: item.book_id, book_title: item.book_title, price: Number(item.price), quantity: item.quantity
      }))
    }));
    res.json(structuralPayload);
  } catch (err) {
    res.status(500).json({ message: "Failed compiling profile parameters.", details: err.message });
  }
});

app.put("/api/orders/:id/cancel", verifyToken, async (req, res) => {
  try {
    await db.query("UPDATE orders SET status = 'Cancelled' WHERE id = ?", [req.params.id]);
    res.json({ message: "Order matrix updated to state: Cancelled." });
  } catch (err) {
    return res.status(500).json({ message: "Database update channel failure." });
  }
});

app.get("/api/profile/stats", verifyToken, async (req, res) => {
  try {
    const [rows] = await db.query("SELECT total_orders, total_spent, total_units FROM user_stats WHERE user_id = ?", [req.user.id]);
    if (rows.length === 0) return res.json({ total_orders: 0, total_spent: 0, total_units: 0 });
    res.json({ total_orders: Number(rows[0].total_orders), total_spent: Number(rows[0].total_spent), total_units: Number(rows[0].total_units) });
  } catch (err) {
    res.status(500).json({ message: "Profile stats channel communication breakdown.", details: err.message });
  }
});

// ==========================================
// [SECURITY] ACCESS GATEWAY MANAGEMENT
// ==========================================

app.post("/api/users/register", async (req, res) => {
  const { username, password } = req.body;
  try {
    const [result] = await db.query("SELECT * FROM users WHERE username = ?", [username]);
    if (result.length > 0) return res.status(400).json({ message: "Username is already taken" });

    const hashedPassword = await bcrypt.hash(password, 10);
    await db.query("INSERT INTO users (username, password_hash, role) VALUES (?, ?, 'user')", [username, hashedPassword]);
    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error during registration processing" });
  }
});

app.post("/api/users/login", async (req, res) => {
  const { username, password } = req.body;
  try {
    const [result] = await db.query("SELECT * FROM users WHERE username = ?", [username]);
    if (result.length === 0) return res.status(401).json({ message: "Invalid username or password" });

    const user = result[0];
    const isPasswordValid = await bcrypt.compare(password, user.password_hash || user.password);
    if (!isPasswordValid) return res.status(401).json({ message: "Invalid username or password" });

    const userRole = user.role || 'user';
    const token = jwt.sign({ id: user.id, username: user.username, role: userRole }, JWT_SECRET, { expiresIn: "24h" });

    return res.json({
      message: "Authentication handshake verified successfully", token,
      user: { id: user.id, username: user.username, role: userRole }
    });
  } catch (error) {
    return res.status(500).json({ message: "Server authentication error channel failure." });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`[ONLINE] BookVerse backend server running on port ${PORT}`);
});