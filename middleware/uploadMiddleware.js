const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDirectory = path.join(__dirname, '..', 'uploads');

if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDirectory);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname).toLowerCase()}`;
    cb(null, uniqueName);
  }
});

const allowedExtensions = ['.jpg', '.jpeg', '.png'];
const allowedMimeTypes = ['image/jpeg', 'image/png'];

function fileFilter(req, file, cb) {
  const extension = path.extname(file.originalname).toLowerCase();
  const valid = allowedExtensions.includes(extension) &&
    allowedMimeTypes.includes(file.mimetype);

  if (valid) {
    return cb(null, true);
  }

  return cb(new Error('Hanya file JPG, JPEG, dan PNG yang diperbolehkan.'));
}

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024
  }
});

module.exports = upload;
