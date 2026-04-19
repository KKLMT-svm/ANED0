const express = require("express");
const fs = require('fs');
const path = require('path');
const { uploadProfile } = require("../middleware/upload.js");
const router = express.Router();

const protect = require("../middleware/protect.js");

const {
  register,
  login,
  editUser,
  editUserWP,
  deleteUser,
  logout,
  getUserlevel
} = require("../controllers/authController");

router.post("/createNewUser", uploadProfile.single('profilePic'), register);
router.post("/login", login);

router.post("/editUser", protect, editUser);
router.post("/editUserWP", protect, uploadProfile.single('profilePic'), editUserWP);

router.delete("/deleteUser", protect, deleteUser);

router.post("/logout", protect, logout);

router.get("/getUserlevel", protect, getUserlevel)

router.get("/me", protect, (req, res) => {
  res.status(200).json({
    success: true,
    userId: req.user.id
  });
});

module.exports = router;