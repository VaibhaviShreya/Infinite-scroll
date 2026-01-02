require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Atlas connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Atlas connected'))
  .catch((err) => console.error('MongoDB error:', err));


// Schema
const PostSchema = new mongoose.Schema({
  title: String,
  body: String,
  createdAt: { type: Date, default: Date.now },
});

const Post = mongoose.model('Post', PostSchema);
app.get('/seed', async (req, res) => {
  await Post.deleteMany({});

  const posts = Array.from({ length: 50 }, (_, i) => ({
    title: `Post ${i + 1}`,
    body: `This is a sample post content for item ${i + 1}. It demonstrates infinite scrolling with pagination.`,
    createdAt: new Date(),
  }));

  await Post.insertMany(posts);
  res.send('Sample posts inserted successfully');
});

// // Seed route (creates documents + _id)
// app.get('/seed', async (req, res) => {
//   await Post.deleteMany({});
//   const posts = Array.from({ length: 50 }, (_, i) => ({
//     title: `Post ${i + 1}`,
//     body: `This is post number ${i + 1}`,
//   }));
//   await Post.insertMany(posts);
//   res.send('Database seeded successfully');
// });

// Paginated API
app.get('/api/posts', async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  const posts = await Post.find()
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  res.json(posts);
});

// Start server
app.listen(5000, () => {
  console.log('Server running on http://localhost:5000');
});
