import { useEffect, useState } from "react";
import { Outlet, Navigate } from "react-router-dom";
import api from "../services/api";

const ProtectRoute = () => {
  const [isAuth, setIsAuth] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        await api.get("/user/me"); // ✅ rota correta
        setIsAuth(true);
      } catch {
        setIsAuth(false);
      }
    };

    checkAuth();
  }, []);

  if (isAuth === null) {
    return <div>Loading...</div>;
  }

  return isAuth ? <Outlet /> : <Navigate to="/login" />;
};

export default ProtectRoute;