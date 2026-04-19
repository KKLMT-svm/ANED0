import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authService } from "../services/api";

const CreateCourse = () => {
  const navigate = useNavigate();
  const userD = JSON.parse(localStorage.getItem("user")) || {};

  const [preview, setPreview] = useState(null);

  const [formData, setFormData] = useState({
    titulo: "",
    descricao: "",
    categoria: "",
    thumbnail: null
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // 🔥 FUNÇÃO QUE FORÇA THUMB 16:9



const createThumbnail = (file) => {
  return new Promise((resolve) => {
    const img = new Image();
    const reader = new FileReader();

    reader.onload = () => {
      img.src = reader.result;
    };

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");

      const targetWidth = 1280;
      const targetHeight = 720;

      canvas.width = targetWidth;
      canvas.height = targetHeight;

      // 🔥 1. FUNDO COM A PRÓPRIA IMAGEM (ZOOM + BLUR)
      const bgScale = Math.max(
        targetWidth / img.width,
        targetHeight / img.height
      );

      const bgWidth = img.width * bgScale;
      const bgHeight = img.height * bgScale;

      const bgX = (targetWidth - bgWidth) / 2;
      const bgY = (targetHeight - bgHeight) / 2;

      ctx.filter = "blur(30px) brightness(0.6)";
      ctx.drawImage(img, bgX, bgY, bgWidth, bgHeight);

      // 🔥 RESET FILTER
      ctx.filter = "none";

      // 🔥 2. IMAGEM PRINCIPAL (SEM CORTAR)
      const scale = Math.min(
        targetWidth / img.width,
        targetHeight / img.height
      );

      const newWidth = img.width * scale;
      const newHeight = img.height * scale;

      const dx = (targetWidth - newWidth) / 2;
      const dy = (targetHeight - newHeight) / 2;

      ctx.drawImage(img, dx, dy, newWidth, newHeight);

      canvas.toBlob(
        (blob) => {
          const newFile = new File([blob], file.name, {
            type: "image/jpeg"
          });
          resolve(newFile);
        },
        "image/jpeg",
        0.92
      );
    };

    reader.readAsDataURL(file);
  });
};




  // 🔥 USANDO A FUNÇÃO NO UPLOAD
  const handleThumbnail = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const thumb = await createThumbnail(file);

    setFormData(prev => ({
      ...prev,
      thumbnail: thumb
    }));

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };

    reader.readAsDataURL(thumb);
  };

  const handleSubmit = async () => {
    if (!formData.titulo) {
      alert("Título é obrigatório");
      return;
    }

    const data = new FormData();

    data.append("titulo", formData.titulo);
    data.append("descricao", formData.descricao);
    data.append("categoria", formData.categoria);
    data.append("professor", userD.id);

    if (formData.thumbnail) {
      data.append("thumbnail", formData.thumbnail);
    }

    try {
      await authService.createCourse(data);
      navigate("/admin/profile");
    } catch (err) {
      alert("Erro ao criar curso");
    }
  };

  return (
    <div style={styles.container}>

      <div style={styles.header}>
        <button onClick={() => navigate(-1)} style={styles.backBtn}>
          ← Voltar
        </button>

        <h2 style={styles.title}>Criar Novo Curso</h2>
        <p style={styles.subtitle}>Preencha as informações abaixo</p>
      </div>

      <div style={styles.card}>

        <div style={styles.thumbWrapper}>
          <label htmlFor="thumbInput" style={styles.thumbLabel}>
            <img
              src={preview || "https://picsum.photos/300/200"}
              alt="thumb"
              style={styles.thumb}
            />
          </label>

          <input
            id="thumbInput"
            type="file"
            accept="image/*"
            onChange={handleThumbnail}
            style={{ display: "none" }}
          />
        </div>

        <div style={styles.form}>

          <input
            name="titulo"
            placeholder="Título do curso"
            value={formData.titulo}
            onChange={handleChange}
            style={styles.input}
          />

          <textarea
            name="descricao"
            placeholder="Descrição"
            value={formData.descricao}
            onChange={handleChange}
            style={styles.textarea}
          />

          <input
            name="categoria"
            placeholder="Categoria (ex: Programação)"
            value={formData.categoria}
            onChange={handleChange}
            style={styles.input}
          />

        </div>

        <button style={styles.createBtn} onClick={handleSubmit}>
          Criar Curso
        </button>

      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f8fafc",
    padding: "16px",
    fontFamily: "system-ui"
  },

  header: {
    maxWidth: "500px",
    margin: "0 auto 20px",
    display: "flex",
    flexDirection: "column",
    gap: "6px"
  },

  backBtn: {
    border: "none",
    background: "#fff",
    padding: "8px 12px",
    borderRadius: "10px",
    cursor: "pointer",
    width: "fit-content"
  },

  title: {
    margin: 0,
    fontSize: "22px",
    fontWeight: "700"
  },

  subtitle: {
    margin: 0,
    fontSize: "13px",
    color: "#6b7280"
  },

  card: {
    maxWidth: "500px",
    margin: "0 auto",
    background: "#fff",
    borderRadius: "20px",
    padding: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  },

  thumbWrapper: {
    display: "flex",
    justifyContent: "center"
  },

  thumbLabel: {
    cursor: "pointer"
  },

  thumb: {
    width: "100%",
    maxWidth: "300px",
    height: "180px",
    objectFit: "cover",
    borderRadius: "12px",
    border: "2px dashed #6366f1"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },

  input: {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #e5e7eb",
    fontSize: "14px"
  },

  textarea: {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #e5e7eb",
    fontSize: "14px",
    minHeight: "80px"
  },

  createBtn: {
    padding: "12px",
    borderRadius: "999px",
    border: "none",
    background: "linear-gradient(135deg, #6366f1, #4f46e5)",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer"
  }
};

export default CreateCourse;
