const express = require("express");
const router = express.Router();

let users = [];

// REGISTER
router.post("/register", (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Missing fields" });
  }

  users.push({ username, password });

  res.json({ message: "User registered successfully" });
});

// LOGIN
router.post("/login", (req, res) => {
  const user = users.find(
    u => u.username === req.body.username &&
         u.password === req.body.password
  );

  if (user) {
    res.json({ message: "Login success" });
  } else {
    res.status(401).json({ message: "Invalid credentials" });
  }
});

module.exports = router;