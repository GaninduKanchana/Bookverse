const express = require("express");
const router = express.Router();

let books = [
];

// GET BOOKS
router.get("/", (req, res) => {
  res.json(books);
});

// ADD BOOK
router.post("/", (req, res) => {
  books.push(req.body);
  res.json({ message: "Book added" });
});

module.exports = router;