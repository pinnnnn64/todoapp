console.log("===== Debug Start =====");

try {
  const express = require('express');
  console.log("Express loaded ✅");

  const mongoose = require('mongoose');
  console.log("Mongoose loaded ✅");

  const cors = require('cors');
  console.log("CORS loaded ✅");

  const authRoutes = require('./routes/authRoutes');
  console.log("Auth routes loaded ✅");

  const todoRoutes = require('./routes/todoRoutes');
  console.log("Todo routes loaded ✅");

  require('dotenv').config({ path: __dirname + '/.env' });
  console.log(".env loaded ✅");

  const app = express();
  app.use(cors());
  app.use(express.json());

  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB connected"))
    .catch(err => console.error("❌ MongoDB connection error:", err));

  app.use('/api/auth', authRoutes);
  app.use('/api/todos', todoRoutes);

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
} catch (err) {
  console.error("❌ ERROR DITEMUKAN:", err);
}

console.log("===== Debug End =====");
