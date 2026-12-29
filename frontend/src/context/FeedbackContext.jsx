import { createContext, useState, useEffect } from "react";

export const FeedbackContext = createContext();

export function FeedbackProvider({ children }) {
  const [feedbacks, setFeedbacks] = useState({});

  useEffect(() => {
    const stored = localStorage.getItem("feedbacks");
    if (stored) setFeedbacks(JSON.parse(stored));
  }, []);

  const addFeedback = (bookId, feedback) => {
    const updated = {
      ...feedbacks,
      [bookId]: feedbacks[bookId]
        ? [...feedbacks[bookId], feedback]
        : [feedback],
    };

    setFeedbacks(updated);
    localStorage.setItem("feedbacks", JSON.stringify(updated));
  };

  return (
    <FeedbackContext.Provider value={{ feedbacks, addFeedback }}>
      {children}
    </FeedbackContext.Provider>
  );
}