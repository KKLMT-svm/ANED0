const express = require("express");
const router = express.Router();

const {
  createCourse,
  deleteCourse,
  getMyCourses,
  getCourse
} = require("../controllers/courseController");

const protect = require("../middleware/protect");
const {
  uploadCourseThumb,
  optimizeImage
} = require("../middleware/upload");

/* =========================
   🎓 CREATE COURSE
========================= */
router.post(
  "/course",
  protect,
  uploadCourseThumb.single("thumbnail"),
  optimizeImage,
  createCourse
);

/* =========================
   🗑 DELETE COURSE
========================= */
router.delete(
  "/course/:id",
  protect,
  deleteCourse
);

/* =========================
   📚 GET MY COURSES
========================= */
router.get(
  "/course/my",
  protect,
  getMyCourses
);

/* =========================
   📄 GET SINGLE COURSE
========================= */
router.get(
  "/course/:id",
  protect,
  getCourse
);

module.exports = router;