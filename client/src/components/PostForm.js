// Post form 
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { createPost } from "../services/api";

export default function PostForm({ onNewPost }) {
  const [subject, setSubject] = useState("");
  const [content, setContent] = useState("");
  const [link, setLink] = useState("");
  const [department, setDepartment] = useState("");
  const [semester, setSemester] = useState("");
  const { token } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!subject || !content || !department || !semester) return;
    await createPost({ subject, content, link, department, semester }, token);
    setSubject(""); setContent(""); setLink(""); setDepartment(""); setSemester("");
    onNewPost();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={subject} onChange={e => setSubject(e.target.value)} placeholder="Subject" required />
      <textarea value={content} onChange={e => setContent(e.target.value)} placeholder="Note" required />
      <input value={link} onChange={e => setLink(e.target.value)} placeholder="Link (optional)" />
      <input value={department} onChange={e => setDepartment(e.target.value)} placeholder="Department" required />
      <input value={semester} onChange={e => setSemester(e.target.value)} placeholder="Semester" required />
      <button type="submit">Post</button>
    </form>
  );
}
