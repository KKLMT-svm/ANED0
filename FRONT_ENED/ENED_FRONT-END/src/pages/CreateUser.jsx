// SimpleForm.jsx
import React, { useState } from 'react';
import { useAuth } from "../context/AuthContext.jsx";
import heic2any from "heic2any";
import { Link, redirect } from "react-router-dom";
import { useCookies } from 'react-cookie';
import { useNavigate } from 'react-router-dom';



const CreateUser = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    Confirmpassword: '',
    profilePic: null
  });

  const inputStyle = {
  padding: "12px",
  borderRadius: "8px",
  border: "1px solid #ddd",
  outline: "none",
  fontSize: "14px",
};

const dangerButton = {
  padding: "6px 12px",
  background: "#ef4444",
  color: "#fff",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
};

  const [previewUrl, setPreviewUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const { register, error } = useAuth();

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

const handleFileChange = async (e) => {
  let file = e.target.files[0];
  if (!file) return;

  const validTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/bmp",
    "image/svg+xml",
    "image/heic",
    "image/heif",
    "image/heic-sequence",
    "image/heif-sequence"
  ];

  try {
    // 🔥 CONVERSÃO HEIC (corrigido)
    if (
      file.type === "image/heic" ||
      file.type === "image/heif" ||
      file.name.toLowerCase().endsWith(".heic")
    ) {
      const convertedBlob = await heic2any({
        blob: file,
        toType: "image/jpeg",
        quality: 0.8,
      });

      file = new File(
        [convertedBlob],
        file.name.replace(/\.(heic|heif)$/i, ".jpg"),
        { type: "image/jpeg" }
      );
    }

    // ✅ valida tipo (depois da conversão)
    if (!validTypes.includes(file.type) && !file.type.startsWith("image/")) {
      setMessage("Please select a valid image file");
      return;
    }

    // ✅ valida tamanho
    if (file.size > 5 * 1024 * 1024) {
      setMessage("File size must be less than 5MB");
      return;
    }

    // ✅ salva arquivo final
    setFormData((prev) => ({
      ...prev,
      profilePic: file,
    }));

    // ✅ preview mais simples (melhor que FileReader)
    const preview = URL.createObjectURL(file);
    setPreviewUrl(preview);

    setMessage("");
  } catch (err) {
    console.error("HEIC conversion error:", err);
    setMessage("Error processing image");
  }
};

  const handleSubmit = async (e) => {
    if(formData.password !== formData.Confirmpassword){
      alert("A senha e sua confirmação devem ser iguais.")
    }else{

    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const data = new FormData();

      data.append('username', formData.username);
      data.append('email', formData.email);
      data.append('password', formData.password);

      if (formData.profilePic) {
        data.append('profilePic', formData.profilePic);
      }

      const response = await register(data);

      if (response.success) {
        console.log("Response:", response.data);

        setMessage("Form submitted successfully!");

        setFormData({
          username: '',
          email: '',
          password: '',
          Confirmpassword: '',
          profilePic: null
        });

        navigate("/");

        setPreviewUrl(null);
      } else {
        setMessage(response.error || "Registration failed");
      }

    } catch (error) {
      console.error("Error:", error);
      setMessage(error.response?.data?.message || "Error submitting form");
    }

    setLoading(false);
  }};

  const handleRemoveFile = () => {
    setFormData(prev => ({
      ...prev,
      profilePic: null
    }));

    setPreviewUrl(null);
    document.getElementById('profilePic').value = '';
  };

  return (
<div
  style={{
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start", // 👈 key change
    background: "#f5f7fb",
    padding: "20px 16px",
  }}
>
  <form
    onSubmit={handleSubmit}
    style={{
      width: "100%",
      maxWidth: "420px",
      display: "flex",
      flexDirection: "column",
      gap: "14px", // 👈 tighter spacing
      marginTop: "20px", // 👈 controlled top spacing
    }}
  >
    <img
      src="/ANED_logo1.png"
      alt="ANED"
      style={{
        width: "55%", // 👈 smaller for mobile
        margin: "0 auto",
        objectFit: "contain",
      }}
    />

    <h1
      style={{
        textAlign: "center",
        fontFamily: "serif",
        fontSize: "22px", // 👈 better mobile size
        marginBottom: "5px",
      }}
    >
      ANED - Criar usuario
    </h1>

    <input
      type="text"
      name="username"
      placeholder="Nome do perfil"
      value={formData.username}
      onChange={handleChange}
      required
      style={inputStyle}
    />

    <input
      type="email"
      name="email"
      placeholder="E-mail"
      value={formData.email}
      onChange={handleChange}
      required
      style={inputStyle}
    />

    <input
      type="password"
      name="password"
      placeholder="Senha"
      value={formData.password}
      onChange={handleChange}
      required
      style={inputStyle}
    />

    <input
      type="password"
      name="Confirmpassword"
      placeholder="Senha"
      value={formData.Confirmpassword}
      onChange={handleChange}
      required
      style={inputStyle}
    />




<div style={{ display: "flex", justifyContent: "center" }}>
  <label
    htmlFor="profilePic"
    style={{
      width: "110px",
      height: "110px",
      borderRadius: "50%",
      background: previewUrl ? "#f3f4f6" : "#e5e7eb", // fundo neutro quando tem imagem
      border: "2px dashed #ccc",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      overflow: "hidden",
      position: "relative",
      transition: "0.2s",
    }}
  >
    {previewUrl ? (
      <img
        src={previewUrl}
        alt="Profile"
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    ) : (
      <span style={{ fontSize: "28px", color: "#888" }}>+</span>
    )}

    {previewUrl && (
      <div
        style={{
          position: "absolute",
          bottom: "0",
          width: "100%",
          background: "rgba(0,0,0,0.5)",
          color: "#fff",
          fontSize: "11px",
          textAlign: "center",
          padding: "6px 0",
          backdropFilter: "blur(2px)",
          pointerEvents: "none",
        }}
      >
        Mudar
      </div>
    )}
  </label>

  <input
    id="profilePic"
    type="file"
    accept="image/*"
    onChange={handleFileChange}
    style={{ display: "none" }}
  />
</div>

    <Link to="/">Já possui uma conta? Faça login aqui</Link>

    <button
      type="submit"
      disabled={loading}
      style={{
        padding: "12px",
        background: loading ? "#ccc" : "#4f46e5",
        color: "#fff",
        border: "none",
        borderRadius: "8px",
        cursor: loading ? "not-allowed" : "pointer",
        fontWeight: "bold",
        marginTop: "6px",
      }}
    >
      {loading ? "Criando usuario..." : "criar usuario"}
    </button>

    {message && (
      <div
        style={{
          padding: "10px",
          borderRadius: "6px",
          background: message.includes("success")
            ? "#e6fffa"
            : "#ffe6e6",
          textAlign: "center",
          marginTop: "8px",
        }}
      >
        {message}
      </div>
    )}
  </form>
</div>
  );
};

export default CreateUser;