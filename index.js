require('dotenv').config();

const express = require('express');
const path = require('path');
const connectDatabase = require('./config/db');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Agar gambar yang diunggah dapat diakses melalui URL /uploads/...
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Semua endpoint API diawali /api
app.use('/api', apiRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'REST API Perpustakaan berjalan.' });
});

app.use((err, req, res, next) => {
  if (err) {
    return res.status(400).json({ message: err.message });
  }
  return next();
});

async function startServer() {
  try {
    await connectDatabase();

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Server gagal dijalankan:', error.message);
    process.exit(1);
  }
}

startServer();
