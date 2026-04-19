// SimpleForm.jsx
import React, { useState } from 'react';
import { useAuth } from "../context/AuthContext.jsx";
import heic2any from "heic2any";
import { Link } from "react-router-dom";
import { authService } from '../services/api.js';
import { useNavigate } from 'react-router-dom';

const SimpleForm = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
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
  const { register, login , error } = useAuth();
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const data = new FormData();

      data.append('email', formData.email);
      data.append('password', formData.password);

      const response = await login(data);

      if (response.success) {
        console.log("Response:", response.data);

        setMessage("Form submitted successfully!");

        setFormData({
          email: '',
          password: '',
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
      ANED - Login
    </h1>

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

    <Link to="/createUser">Ainda não possui uma conta? Cadastre-se aqui</Link>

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
      {loading ? "logando..." : "Fazer login"}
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

export default SimpleForm;

 