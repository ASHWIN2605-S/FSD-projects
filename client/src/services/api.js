// Axios setup for API calls 
import axios from 'axios';
const API_BASE = "http://localhost:5000/api";

export const register = (data) => axios.post(`${API_BASE}/auth/register`, data);
export const login = (data) => axios.post(`${API_BASE}/auth/login`, data);

export const getPosts = (params, token) =>
  axios.get(`${API_BASE}/posts`, { params, headers: { Authorization: `Bearer ${token}` } });

export const createPost = (data, token) =>
  axios.post(`${API_BASE}/posts`, data, { headers: { Authorization: `Bearer ${token}` } });

export const likePost = (id, token) =>
  axios.post(`${API_BASE}/posts/${id}/like`, {}, { headers: { Authorization: `Bearer ${token}` } });

export const commentPost = (id, text, token) =>
  axios.post(`${API_BASE}/posts/${id}/comment`, { text }, { headers: { Authorization: `Bearer ${token}` } });
