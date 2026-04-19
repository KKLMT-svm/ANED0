import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from "react-router-dom";

const Home = () => {

  const navigate = useNavigate();
  const userD = JSON.parse(localStorage.getItem('user')) || [];

  const userPFP = "http://192.168.1.8:8000"+userD.profilePic
  console.log(userPFP)
  const courses = [
    {
      id: 1,
      title: "React do Zero ao Avançado",
      author: "João Silva",
      description: "Aprenda React completo com projetos reais.",
      image: "https://source.unsplash.com/600x400/?react"
    },
    {
      id: 2,
      title: "Node.js Completo",
      author: "Maria Souza",
      description: "Construa APIs profissionais com Node.",
      image: "https://source.unsplash.com/600x400/?node"
    },
    {
      id: 3,
      title: "JavaScript Moderno",
      author: "Carlos Dev",
      description: "Domine JS moderno do básico ao avançado.",
      image: "https://source.unsplash.com/600x400/?javascript"
    },
    {
      id: 4,
      title: "UI/UX Design",
      author: "Ana Design",
      description: "Crie interfaces bonitas e funcionais.",
      image: "https://source.unsplash.com/600x400/?design"
    },
    {
      id: 5,
      title: "MongoDB na prática",
      author: "Backend Master",
      description: "Banco de dados na prática com projetos.",
      image: "https://source.unsplash.com/600x400/?database"
    }
  ];

  return (
    <div style={styles.container}>

      {/* HEADER */}
      <div style={styles.header}>

        <div style={styles.topBar}>
          <img
            src="/ANED_logo1.png"
            alt="logo"
            style={styles.logo}
          />

          <button
            onClick={() => navigate("/profile")}
            style={styles.userButton}
          >
            <img
              src={userPFP}
              alt="user"
              style={styles.userImage}
            />
          </button>
        </div>

        <div>
          <h2 style={styles.welcome}>Olá {userD.name}</h2>
          <p style={styles.subtitle}>Explore nossos novos cursos  ☾</p>
        </div>

        <div style={styles.searchWrapper}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            placeholder="Buscar cursos..."
            style={styles.search}
          />
        </div>

      </div>

      {/* LISTA RESPONSIVA */}
      <div style={styles.list}>
        {courses.map((course) => (
          <div
            key={course.id}
            style={styles.card}
          >

            <div style={styles.imageWrapper}>
              <img
                src={course.image}
                alt={course.title}
                style={styles.image}
              />
              <div style={styles.overlay} />

              <div style={styles.imageText}>
                <h3 style={styles.imageTitle}>{course.title}</h3>
              </div>
            </div>

            <div style={styles.cardContent}>
              <p style={styles.description}>{course.description}</p>

              <div style={styles.footer}>
                <span style={styles.author}>{course.author}</span>

                <button style={styles.button}>
                  Ver →
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f8fafc",
    padding: "16px",
    fontFamily: "system-ui, -apple-system, sans-serif",
    overflowX: "hidden",
    boxSizing: "border-box"
  },

  header: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    marginBottom: "28px"
  },

  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  logo: {
    width: "110px"
  },

  welcome: {
    margin: 0,
    fontSize: "20px",
    fontWeight: "700"
  },

  subtitle: {
    margin: 0,
    fontSize: "14px",
    color: "#6b7280"
  },

  userButton: {
  width: "72px",
  height: "72px",
  borderRadius: "50%",
  border: "none",
  overflow: "hidden",
  cursor: "pointer",
  boxShadow: "0 0 0 2px #fff, 0 0 0 3px #6366f1",

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  padding: 0 // 👈 ESSENCIAL
  },

  userImage: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: "50%",
    display: "block" // 👈 remove espaçamento estranho inline
  },

  searchWrapper: {
    position: "relative",
    width: "100%"
  },

  searchIcon: {
    position: "absolute",
    left: "14px",
    top: "50%",
    transform: "translateY(-50%)",
    color: "#9ca3af"
  },

  search: {
    width: "100%",
    padding: "14px 14px 14px 40px",
    borderRadius: "12px",
    border: "1px solid #e5e7eb",
    background: "#fff",
    fontSize: "14px",
    outline: "none",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)"
  },

  // 🔥 GRID RESPONSIVO AUTOMÁTICO
  list: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "20px"
  },

  card: {
    borderRadius: "16px",
    overflow: "hidden",
    background: "#fff",
    boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
    cursor: "pointer",
    transition: "transform 0.2s ease, box-shadow 0.2s ease"
  },

  imageWrapper: {
    position: "relative",
    height: "170px"
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover"
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(to top, rgba(0,0,0,0.65), transparent)"
  },

  imageText: {
    position: "absolute",
    bottom: "12px",
    left: "14px",
    right: "14px"
  },

  imageTitle: {
    color: "#fff",
    fontSize: "16px",
    fontWeight: "600",
    margin: 0
  },

  cardContent: {
    padding: "14px",
    display: "flex",
    flexDirection: "column",
    gap: "10px"
  },

  description: {
    fontSize: "13px",
    color: "#4b5563",
    margin: 0,
    lineHeight: "1.4"
  },

  footer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  author: {
    fontSize: "12px",
    color: "#9ca3af"
  },

  button: {
    padding: "6px 12px",
    borderRadius: "999px",
    border: "none",
    background: "linear-gradient(135deg, #6366f1, #4f46e5)",
    color: "#fff",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer"
  }
};

export default Home;