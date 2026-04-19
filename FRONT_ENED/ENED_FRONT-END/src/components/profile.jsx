import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { authService } from "../services/api"

const Profile = () => {
  const navigate = useNavigate();
  const userD = JSON.parse(localStorage.getItem("user")) || {};

  const [editMode, setEditMode] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [profilePicChanged, setProfilePicChanged] = useState(false)

  const [formData, setFormData] = useState({
    name: userD.name || "",
    email: userD.email || "",
    role: userD.role || "",
    password: "",
    newPassword: "",
    profilePic: null
  });




useEffect(() => {
  const checkUserRole = async () => {
    try {
      const res = await authService.getUserlevel(); // sua API que retorna o usuário
      console.log(res)

      const role = res.data.role;

      if (role === "mester") {
        navigate("/admin/profile");
      }

    } catch (err) {
      console.error(err);
      navigate("/login"); // token inválido ou erro
    }
  };

  checkUserRole();
}, []);





  const baseImage = userD.profilePic
    ? "http://192.168.1.8:8000" + userD.profilePic
    : "https://i.pravatar.cc/300";

  const displayImage = previewUrl || baseImage;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setProfilePicChanged(true)

    const validTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];

    if (!validTypes.includes(file.type)) {
      alert("Formato inválido");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Máx 5MB");
      return;
    }



    setFormData(prev => ({
      ...prev,
      profilePic: file
    }));

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result);
    };

    reader.readAsDataURL(file);
  };

const handleSave = () => {

  let updatedUser;

  if (profilePicChanged) {
    // 🔥 usar FormData quando tem imagem
    const data = new FormData();

    data.append("id", userD.id);
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("password", formData.password);
    data.append("newPassword", formData.newPassword);

    if (formData.profilePic) {
      data.append("profilePic", formData.profilePic);
    }

    updatedUser = data;

    authService.editUserWp(updatedUser);

  } else {
    // 🔥 JSON normal sem imagem
    updatedUser = {
      id: userD.id,
      name: formData.name,
      email: formData.email,
      password: formData.password,
      newPassword: formData.newPassword
    };

    authService.editUser(updatedUser);
  }

  setEditMode(false);
};

  const handleLogout = () => {
    if (!window.confirm("Tem certeza que deseja deletar sua conta?")) return;

    localStorage.removeItem("user");
    authService.logout()

    navigate("/login");
  };

  const handleDelete = () => {
    if (!window.confirm("Tem certeza que deseja deletar sua conta?")) return;

    localStorage.removeItem("user");
    authService.deleteUser()

    navigate("/login");
  };


  return (
    <div style={styles.container}>

      {/* HEADER */}
      <div style={styles.header}>
        <div style={styles.topBar}>
          <img src="/ANED_logo1.png" alt="logo" style={styles.logo} />

          <button onClick={() => navigate("/")} style={styles.backBtn}>
            ←
          </button>
        </div>

        <h2 style={styles.title}>Seu Perfil</h2>
        <p style={styles.subtitle}>Gerencie suas informações</p>
      </div>

      {/* CARD */}
      <div style={styles.card}>

        {/* FOTO */}
        <div style={styles.avatarWrapper}>
          {editMode ? (
            <>
              <label htmlFor="fileInput" style={styles.avatarLabel}>
                <img src={displayImage} alt="user" style={styles.avatar} />
              </label>

              <input
                id="fileInput"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{ display: "none" }}
              />
            </>
          ) : (
            <img src={displayImage} alt="user" style={styles.avatar} />
          )}
        </div>

        {/* INFO */}
        <div style={styles.info}>

          {editMode ? (
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              style={styles.input}
              placeholder="nome"
            />
          ) : (
            <h3 style={styles.name}>{formData.name}</h3>
          )}

          {editMode ? (
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              style={styles.input}
              placeholder="email"
            />
          ) : (
            <p style={styles.text}>{formData.email}</p>
          )}

          {editMode ? (
            <input
              name="newPassword"
              value={formData.newPassword}
              onChange={handleChange}
              style={styles.input}
              type="password"
              placeholder="Nova senha (deixe vazio caso não pretenda alterar"

            />
          ) : null}

          {editMode ? (
            <input
              name="password"
              value={formData.password}
              onChange={handleChange}
              style={styles.input}
              type="password"
              placeholder="senha atual (campo obrigatorio)"
            />
          ) : null}


        <p style={styles.role}>{formData.role}</p>

        </div>

        {/* ACTIONS */}
        <div style={styles.actions}>
          {editMode ? (
            <>
              <button style={styles.saveBtn} onClick={handleSave}>
                Salvar
              </button>

              <button
                style={styles.cancelBtn}
                onClick={() => {setEditMode(false)
                  setFormData({
                    name: userD.name || "",
                    email: userD.email || "",
                    role: userD.role || "",
                    password: "",
                    newPassword: "",
                  })

                  setPreviewUrl(null)
                  setProfilePicChanged(false)
                }}
              >
                Cancelar
              </button>
            </>
          ) : (
            <>
              <button
                style={styles.editBtn}
                onClick={() => setEditMode(true)}
              >
                Editar
              </button>

              <button
                style={styles.logoutBtn}
                onClick={handleLogout}
              >
                Logout
              </button>

              <button
                style={styles.deleteBtn}
                onClick={handleDelete}
              >
                Deletar usuario
              </button>

            </>
          )}
        </div>

      </div>

    </div>
  );
};

const styles = {

  container: {
    minHeight: "100vh",
    background: "#f8fafc",
    padding: "16px",
    fontFamily: "system-ui, -apple-system, sans-serif"
  },

  header: {
    maxWidth: "500px",
    margin: "0 auto",
    marginBottom: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "8px"
  },

  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },

  logo: { width: "110px" },

  backBtn: {
    border: "none",
    background: "#fff",
    borderRadius: "10px",
    padding: "8px 12px",
    cursor: "pointer",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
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
    gap: "16px",
    alignItems: "center"
  },

  avatarWrapper: {
    position: "relative"
  },

  avatarLabel: {
    cursor: "pointer"
  },

  avatar: {
    width: "110px",
    height: "110px",
    borderRadius: "50%",
    objectFit: "cover",
    boxShadow: "0 0 0 3px #6366f1"
  },

  removeBtn: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    padding: "6px 12px",
    borderRadius: "999px",
    fontSize: "12px",
    cursor: "pointer"
  },

  info: {
    width: "100%",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    textAlign: "center"
  },

  name: {
    margin: 0,
    fontSize: "20px",
    fontWeight: "700"
  },

  text: {
    margin: 0,
    color: "#4b5563",
    fontSize: "14px"
  },

  role: {
    margin: 0,
    fontSize: "12px",
    color: "#6366f1",
    fontWeight: "600"
  },

  input: {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #e5e7eb",
    fontSize: "14px",
    outline: "none"
  },

  actions: {
    display: "flex",
    gap: "10px",
    flexWrap: "wrap",
    justifyContent: "center"
  },

  editBtn: {
    padding: "10px 18px",
    borderRadius: "999px",
    border: "none",
    background: "linear-gradient(135deg, #6366f1, #4f46e5)",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "600"
  },

  saveBtn: {
    padding: "10px 18px",
    borderRadius: "999px",
    border: "none",
    background: "#10b981",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "600"
  },

  cancelBtn: {
    padding: "10px 18px",
    borderRadius: "999px",
    border: "none",
    background: "#e5e7eb",
    cursor: "pointer"
  },

  deleteBtn: {
    padding: "10px 18px",
    borderRadius: "999px",
    border: "none",
    background: "#ef4444",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "600"
  },

  logoutBtn: {
    padding: "10px 18px",
    borderRadius: "999px",
    border: "none",
    background: "#fff346",
    color: "#fff",
    cursor: "pointer",
    fontWeight: "600"
  }

};

export default Profile;