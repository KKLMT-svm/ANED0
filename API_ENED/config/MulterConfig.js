const multer = require('multer');
const path = require('path');
const { generateUniqueFilename } = require('../utils/fileUtils');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "../utils/fileUtils.js");
  },
  filename: (req, file, cb) => {
    const filename = generateUniqueFilename(file.originalname);
    cb(null, filename);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Only image files are allowed!'));
  }
};

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 //5mb
  },
  fileFilter: fileFilter
});

module.exports = upload;