// Comment list 
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function CommentList({ post, onComment }) {
  const { user } = useAuth();
  const [text, setText] = useState("");
  const handleAdd = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onComment(post._id, text);
      setText("");
    }
  };
  return (
    <div className="comments">
      {post.comments.map((comment, idx) => (
        <div key={idx} className="comment">
          <b>{comment.user.username || "Anonymous"}:</b> {comment.text}
        </div>
      ))}
      {user && (
        <form onSubmit={handleAdd}>
          <input value={text} onChange={e => setText(e.target.value)} placeholder="Add comment" />
          <button type="submit">Comment</button>
        </form>
      )}
    </div>
  );
}
