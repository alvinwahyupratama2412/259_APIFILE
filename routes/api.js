const express = require('express');
const router = express.Router();

const penulisController = require('../controller/penulisController');
const komikController = require('../controller/komikController');
const genreController = require('../controller/genreController');

const authMiddleware = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// Autentikasi: tidak membutuhkan token
router.post('/register', penulisController.register);
router.post('/login', penulisController.login);

// Genre: membutuhkan token
router.get('/genre', authMiddleware, genreController.getAll);
router.post('/genre', authMiddleware, genreController.create);
router.put('/genre/:id', authMiddleware, genreController.update);
router.delete('/genre/:id', authMiddleware, genreController.remove);

// Komik: membutuhkan token
router.get('/komik', authMiddleware, komikController.getAll);
router.post(
  '/komik',
  authMiddleware,
  upload.single('gambar'),
  komikController.create
);
router.put(
  '/komik/:id',
  authMiddleware,
  upload.single('gambar'),
  komikController.update
);
router.delete('/komik/:id', authMiddleware, komikController.remove);

module.exports = router;
