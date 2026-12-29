import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function AddBook() {
  const navigate = useNavigate();

  // Individual states cleaned up to match your active template layout logic
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState(""); // Added author state to make sure database records are complete
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [genre, setGenre] = useState("");
  const [tag, setTag] = useState("none");
  const [isbn, setIsbn] = useState(""); // Track the new ISBN field entry string

  const addBook = () => {
    // Included validation checks for author and isbn tracking pointers
    if (!title || !author || !price || !image || !genre || !isbn) {
      toast.error("Please fill all required validation fields");
      return;
    }

    const newBook = {
      id: Date.now(), // Generate localized numeric key tags
      title,
      author,
      price: Number(price),
      image,
      genre,
      tag,
      isbn: isbn.trim(), // Securely pack the standard database ISBN sequence property string
    };

    // Pull from active application memory banks
    const existing = JSON.parse(localStorage.getItem("books")) || [];

    // Push updated payload block arrays straight into localStorage memory
    localStorage.setItem("books", JSON.stringify([...existing, newBook]));

    toast.success("Book added successfully to BookVerse!");

    setTimeout(() => navigate("/admin"), 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#2b0a3d] relative overflow-hidden p-4">

      {/* glow background rings */}
      <div className="absolute w-[500px] h-[500px] bg-[#2ee6c5] blur-3xl opacity-10 -top-40 -left-40"></div>
      <div className="absolute w-[500px] h-[500px] bg-[#b79cff] blur-3xl opacity-10 bottom-0 right-0"></div>

      {/* central dashboard form card */}
      <div className="relative z-10 w-[420px] bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 text-white shadow-2xl my-8">

        <h2 className="text-3xl font-bold text-center text-[#2ee6c5] mb-2">
          ➕ Add New Book
        </h2>

        <p className="text-center text-white/60 text-sm mb-6">
          Add books to your BookVerse library
        </p>

        {/* BOOK TITLE */}
        <input
          className="w-full mb-3 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 outline-none focus:border-[#2ee6c5]"
          placeholder="Book Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* AUTHOR FIELD */}
        <input
          className="w-full mb-3 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 outline-none focus:border-[#2ee6c5]"
          placeholder="Author Name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        {/* PRICE AMOUNT */}
        <input
          className="w-full mb-3 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 outline-none focus:border-[#2ee6c5]"
          placeholder="Price"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        {/* --- NEWLY ADDED CRITICAL ISBN COMPONENT FIELD --- */}
        <input
          className="w-full mb-3 px-3 py-2 rounded-lg bg-white/10 border border-[#2ee6c5]/40 text-white placeholder-white/40 outline-none focus:border-[#2ee6c5] font-mono tracking-wide"
          placeholder="ISBN Number (e.g. 978-3-16-148410-0)"
          value={isbn}
          onChange={(e) => setIsbn(e.target.value)}
        />

        {/* DATA IMAGE COVER URL */}
        <input
          className="w-full mb-3 px-3 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 outline-none focus:border-[#2ee6c5]"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        {/* GENRE DROPDOWN SELECTION */}
        <select
          name="genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          className="w-full mb-3 p-2 rounded-lg bg-[#3a1b4d] text-white border border-white/20 outline-none focus:border-[#2ee6c5]"
        >
          <option value="" disabled>Select Genre</option>
          <option value="Fiction">Fiction</option>
          <option value="Non-Fiction">Non-Fiction</option>
          <option value="Fantasy">Fantasy</option>
          <option value="Sci-Fi">Sci-Fi</option>
          <option value="Romance">Romance</option>
          <option value="Mystery / Thriller">Mystery / Thriller</option>
          <option value="Horror">Horror</option>
          <option value="Biography">Biography</option>
          <option value="Self-Help">Self-Help</option>
          <option value="Education">Education</option>
          <option value="Comics / Manga">Comics / Manga</option>
        </select>

        {/* DESIGN PROMO TAG BADGES */}
        <select
          className="w-full mb-6 px-3 py-2 rounded-lg bg-[#3a1b4d] text-white border border-white/20 outline-none focus:border-[#2ee6c5]"
          value={tag}
          onChange={(e) => setTag(e.target.value)}
        >
          <option value="none">No Tag</option>
          <option value="featured">⭐ Featured</option>
          <option value="bestseller">🔥 Bestseller</option>
          <option value="preorder">⏳ Pre-order</option>
          <option value="new">🆕 New Arrival</option>
        </select>

        {/* ACTION BUTTON */}
        <button
          onClick={addBook}
          className="w-full bg-[#ff7a18] text-white font-semibold py-2 rounded-lg hover:scale-105 transition duration-200 shadow-md"
        >
          Add Book
        </button>

      </div>
    </div>
  );
}

export default AddBook;