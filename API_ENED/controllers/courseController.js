const fs = require("fs-extra");
const path = require("path");

const User = require("../models/User");
const Course = require("../models/Course");

/* =========================
   🔐 CHECK PERMISSION
========================= */
const canManageCourse = (user) => {
  return user && (user.role === "owner" || user.role === "mester");
};

/* =========================
   🎓 CREATE COURSE
========================= */
exports.createCourse = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!canManageCourse(user)) {
      return res.status(403).json({ error: "Sem permissão" });
    }

    const { titulo, descricao, categoria } = req.body;

    if (!titulo) {
      return res.status(400).json({ error: "Título é obrigatório" });
    }

    const thumbnail = req.file
      ? `/uploads/thumbnails/thumbnails_courses/${req.file.filename}`
      : null;

    const course = new Course({
      titulo,
      descricao,
      categoria,
      thumbnail,
      professor: user._id
    });

    await course.save();

    res.status(201).json({
      message: "Curso criado com sucesso",
      course
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao criar curso" });
  }
};

/* =========================
   🗑 DELETE COURSE
========================= */
exports.deleteCourse = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!canManageCourse(user)) {
      return res.status(403).json({ error: "Sem permissão" });
    }

    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ error: "Curso não encontrado" });
    }

    // 🔥 VERIFICA SE É DONO DO CURSO
    if (course.professor.toString() !== user._id.toString()) {
      return res.status(403).json({ error: "Você não é dono deste curso" });
    }

    // 🔥 DELETA THUMBNAIL
    if (course.thumbnail) {
      const filePath = path.join(__dirname, "..", course.thumbnail);

      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await course.deleteOne();

    res.json({ message: "Curso deletado com sucesso" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao deletar curso" });
  }
};

exports.getMyCourses = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ error: "Usuário não encontrado" });
    }

    // 🔥 só owner ou mester pode acessar
    if (user.role !== "owner" && user.role !== "mester") {
      return res.status(403).json({ error: "Sem permissão" });
    }

    const courses = await Course.find({
      professor: user._id
    }).sort({ createdAt: -1 });

    res.json(courses);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao buscar cursos" });
  }
};

exports.getCourse = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ error: "Usuário não encontrado" });
    }

    const course = await Course.findById(req.params.id)
      .populate("videos");

    if (!course) {
      return res.status(404).json({ error: "Curso não encontrado" });
    }

    // 🔥 só pode acessar se for dono OU admin
    if (
      course.professor.toString() !== user._id.toString() &&
      user.role !== "owner"
    ) {
      return res.status(403).json({ error: "Sem permissão" });
    }

    res.json(course);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Erro ao buscar curso" });
  }
};