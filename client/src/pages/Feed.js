// Feed page 
import React, { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getPosts, likePost, commentPost } from "../services/api";
import PostForm from "../components/PostForm";
import PostItem from "../components/PostItem";

export default function Feed() {
  const { user, token } = useAuth();
  const [posts, setPosts] = useState([]);
  const [filterDept, setFilterDept] = useState("");
  const [filterSem, setFilterSem] = useState("");

  const fetchPosts = async () => {
    const params = {};
    if (filterDept) params.department = filterDept;
    if (filterSem) params.semester = filterSem;
    const res = await getPosts(params, token);
    setPosts(res.data);
  };

  useEffect(() => { fetchPosts(); }, [filterDept, filterSem, token]);

  const handleLike = async (id) => {
    await likePost(id, token);
    fetchPosts();
  };

  const handleComment = async (id, text) => {
    await commentPost(id, text, token);
    fetchPosts();
  };

  return (
    <div style={{margin: '1rem auto', maxWidth: 700}}>
      {user && <PostForm onNewPost={fetchPosts} />}
      <div>
        <input
          style={{width: 150}}
          value={filterDept}
          onChange={e => setFilterDept(e.target.value)}
          placeholder="Filter by Dept"
        />{" "}
        <input
          style={{width: 150}}
          value={filterSem}
          onChange={e => setFilterSem(e.target.value)}
          placeholder="Filter by Semester"
        />
      </div>
      {posts.map(post => (
        <PostItem key={post._id} post={post} onLike={handleLike} onComment={handleComment} />
      ))}
    </div>
  );
}
