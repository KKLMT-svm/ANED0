const express = require("express");
const bcrypt = require("bcrypt");
const fs = require('fs');
const path = require('path');
const { videosUpload } = require("../middleware/upload.js");
const User = require("../models/User.js")
const router = express.Router();



const {register} = require("../controllers/authController");
const {postArticle, postVideo, finishpostingvideo} = require("../controllers/postController.js")

router.post("/postArticle", postArticle);
router.post("/postVideo", videosUpload.single("file"), postVideo);
router.post("/finishpostingvideo", finishpostingvideo)

/*const deleteFile = (filePath) => {
  try {
    const fullPath = path.join(__dirname, '..', filePath);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
  } catch (error) {
    console.error('Error deleting file:', error);
  }
};*/

//router.post("/createArticle", upload.single('profilePic'), register);

module.exports = router;

