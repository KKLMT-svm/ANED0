const multer = require('multer');
const path = require('path');
const sharp = require('sharp');
const fs = require('fs');

/* =========================
   📁 PATHS BASE
========================= */
const baseUpload = path.join(__dirname, '..', 'uploads');

const paths = {
  profiles: path.join(baseUpload, 'profiles'),
  videos: path.join(baseUpload, 'videos'),
  thumbnails: path.join(baseUpload, 'thumbnails'),
  courseThumbs: path.join(baseUpload, 'thumbnails', 'thumbnails_courses'),
  videoThumbs: path.join(baseUpload, 'thumbnails', 'thumbnails_videos')
};

/* =========================
   📁 CRIAR PASTAS SE NÃO EXISTIREM
========================= */
Object.values(paths).forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

/* =========================
   🖼️ IMAGE FILTER
========================= */
const imageFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|gif|webp/;
  const ext = allowed.test(path.extname(file.originalname).toLowerCase());
  const mime = allowed.test(file.mimetype);

  if (ext && mime) cb(null, true);
  else cb(new Error('Only image files are allowed!'));
};

/* =========================
   👤 PROFILE STORAGE
========================= */
const profileStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, paths.profiles),

  filename: (req, file, cb) => {
    const name = path.parse(file.originalname).name.slice(0, 28);
    const unique = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);

    cb(null, `profile-${name}-${unique}${ext}`);
  }
});

/* =========================
   🎓 COURSE THUMBNAIL STORAGE
========================= */
const courseThumbStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, paths.courseThumbs),

  filename: (req, file, cb) => {
    const name = path.parse(file.originalname).name.slice(0, 28);
    const unique = Date.now();
    cb(null, `course-thumb-${name}-${unique}.jpg`);
  }
});

/* =========================
   🎥 VIDEO THUMBNAIL STORAGE
========================= */
const videoThumbStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, paths.videoThumbs),

  filename: (req, file, cb) => {
    const name = path.parse(file.originalname).name.slice(0, 28);
    const unique = Date.now();
    cb(null, `video-thumb-${name}-${unique}.jpg`);
  }
});

/* =========================
   📹 VIDEO STORAGE
========================= */
const storageVideos = multer.diskStorage({
  destination: (req, file, cb) => {
    const name = path.parse(file.originalname).name.slice(0, 28);
    const folder = name.replace(/\s+/g, '-') + "-" + Math.floor(Math.random() * 90000 + 10000);

    const videoFolder = path.join(paths.videos, folder);
    req.videoFolder = videoFolder;

    if (!fs.existsSync(videoFolder)) {
      fs.mkdirSync(videoFolder, { recursive: true });
    }

    cb(null, videoFolder);
  },

  filename: (req, file, cb) => {
    const name = path.parse(file.originalname).name.slice(0, 28);
    const ext = path.extname(file.originalname);
    cb(null, name + ext);
  }
});

/* =========================
   🎥 VIDEO FILTER
========================= */
const videosFilter = (req, file, cb) => {
  const allowed = ['video/mp4', 'video/mpeg', 'video/quicktime', 'video/x-msvideo'];
  allowed.includes(file.mimetype)
    ? cb(null, true)
    : cb(new Error('Invalid video format'), false);
};

/* =========================
   ⚙️ UPLOAD INSTANCES
========================= */
const uploadProfile = multer({
  storage: profileStorage,
  fileFilter: imageFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});

const uploadCourseThumb = multer({
  storage: courseThumbStorage,
  fileFilter: imageFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});

const uploadVideoThumb = multer({
  storage: videoThumbStorage,
  fileFilter: imageFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});

const videosUpload = multer({
  storage: storageVideos,
  fileFilter: videosFilter,
  limits: { fileSize: 1000 * 1024 * 1024 }
});

/* =========================
   🧠 OTIMIZAÇÃO DE IMAGEM (PADRÃO THUMB)
========================= */
const optimizeImage = async (req, res, next) => {
  if (!req.file) return next();

  const filePath = req.file.path;
  const parsed = path.parse(filePath);
  const optimizedPath = path.join(parsed.dir, `${parsed.name}-optimized.jpg`);

  try {
    await sharp(filePath)
      .resize(1280, 720, {
        fit: 'contain',
        background: { r: 0, g: 0, b: 0 }
      })
      .jpeg({ quality: 85 })
      .toFile(optimizedPath);

    fs.unlinkSync(filePath);
    fs.renameSync(optimizedPath, filePath);

    next();
  } catch (err) {
    console.error('Image optimization error:', err);
    next();
  }
};

/* =========================
   EXPORTS
========================= */
module.exports = {
  uploadProfile,
  uploadCourseThumb,
  uploadVideoThumb,
  videosUpload,
  optimizeImage
};