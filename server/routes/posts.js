const express = require('express');
const Post = require('../models/post');
const User = require('../models/user');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res) => {
  const { department, semester } = req.query;
  let filter = {};
  if (department) filter.department = department;
  if (semester) filter.semester = semester;
  const posts = await Post.find(filter).populate('user', 'username department').sort({ createdAt: -1 });
  res.json(posts);
});

router.post('/', auth, async (req, res) => {
  const { subject, content, link, department, semester } = req.body;
  const post = new Post({
    subject, content, link,
    department, semester,
    user: req.user.id,
    likes: [],
    comments: []
  });
  await post.save();
  res.json(post);
});

router.post('/:id/like', auth, async (req, res) => {
  let post = await Post.findById(req.params.id);
  if (!post.likes.includes(req.user.id)) post.likes.push(req.user.id);
  else post.likes = post.likes.filter(uid => uid.toString() !== req.user.id);
  await post.save();
  res.json(post);
});

router.post('/:id/comment', auth, async (req, res) => {
  const { text } = req.body;
  let post = await Post.findById(req.params.id);
  post.comments.push({ user: req.user.id, text });
  await post.save();
  res.json(post);
});

module.exports = router;
