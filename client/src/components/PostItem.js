// Post item display 
import React from "react";
import { useAuth } from "../context/AuthContext";
import { likePost } from "../services/api";
import CommentList from "./CommentList";

export default function PostItem({ post, onLike, onComment }) {
  const { user, token } = useAuth();
  const isLiked = post.likes.includes(user?.id);

  return (
    <div className="post">
      <h3>{post.subject}</h3>
      <div>{post.content}</div>
      {post.link && <div><a href={post.link} target="_blank" rel="noopener noreferrer">Resource Link</a></div>}
      <div>
        <span className="tag">{post.department}</span>
        <span className="tag">{post.semester}</span>
      </div>
      <div style={{marginTop:6}}>
        <button onClick={() => onLike(post._id)}>
          {isLiked ? "Unlike" : "Like"} ({post.likes.length})
        </button>
      </div>
      <CommentList post={post} onComment={onComment} />
    </div>
  );
}
