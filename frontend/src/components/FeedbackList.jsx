import { useContext } from "react";
import { FeedbackContext } from "../context/FeedbackContext";
import { FiMessageSquare, FiUser } from "react-icons/fi";

function FeedbackList({ bookId }) {
  const { feedbacks } = useContext(FeedbackContext);

  // ✅ SAFETY FIX (THIS IS THE IMPORTANT PART)
  const safeFeedbacks = Array.isArray(feedbacks) ? feedbacks : [];

  const bookFeedbacks = safeFeedbacks.filter(
    (f) => String(f.bookId) === String(bookId)
  );

  return (
    <div className="mt-10 relative">

      <div className="flex items-center gap-2 mb-6">
        <FiMessageSquare className="text-[#2ee6c5]" />
        <h2 className="text-xl font-bold text-white">
          Reader Feedback
        </h2>
      </div>

      {bookFeedbacks.length === 0 ? (
        <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center text-white/50">
          No feedback yet — be the first to share your thoughts ✨
        </div>
      ) : (
        <div className="space-y-4">

          {bookFeedbacks.map((f, i) => (
            <div
              key={i}
              className="group relative bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-5
              transition duration-300 hover:scale-[1.02] hover:border-[#2ee6c5]/40"
            >

              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-full bg-[#2ee6c5]/20 flex items-center justify-center">
                  <FiUser className="text-[#2ee6c5]" />
                </div>

                <p className="font-semibold text-white">
                  {f.name || "Anonymous"}
                </p>
              </div>

              <p className="text-white/70 text-sm">
                {f.message}
              </p>

            </div>
          ))}

        </div>
      )}
    </div>
  );
}

export default FeedbackList;