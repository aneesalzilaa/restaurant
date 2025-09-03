import React, { useState } from "react";
import "../assets/css/ProductComments.css";

const ProductComments = () => {
  const [comments, setComments] = useState([
    { id: 1, user: "John", text: "Delicious! Highly recommended." },
    { id: 2, user: "Emily", text: "Tasty burger and fast delivery." },
  ]);
  const [input, setInput] = useState("");

  const handleAddComment = () => {
    if (input.trim() === "") return;
    setComments([...comments, { id: Date.now(), user: "Guest", text: input }]);
    setInput("");
  };

  return (
    <div className="comments-section">
      <div className="comments-list">
        {comments.map(c => (
          <div key={c.id} className="comment-card">
            <strong>{c.user}</strong>
            <p>{c.text}</p>
          </div>
        ))}
      </div>
      <div className="add-comment">
        <input
          type="text"
          placeholder="Write a comment..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={handleAddComment}>Add</button>
      </div>
    </div>
  );
};

export default ProductComments;
