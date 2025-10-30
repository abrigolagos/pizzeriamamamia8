// src/pages/Profile.jsx
import { useEffect, useState } from "react";
import { useUser } from "../context/UserContext.jsx";

const Profile = () => {
  const { user, getProfile, logout, token } = useUser();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        if (!token) throw new Error("No hay sesión activa");
        const data = await getProfile();
        setProfile(data);
      } catch (err) {
        setError(err.message || "Error al cargar el perfil");
      } finally {
        setLoading(false);
      }
    };
    loadProfile();
  }, [token]);

  if (loading)
    return (
      <section className="container text-center my-5">
        <p>Cargando perfil...</p>
      </section>
    );

  if (error)
    return (
      <section className="container text-center my-5">
        <div className="alert alert-danger">{error}</div>
      </section>
    );

  return (
    <section className="container my-5">
      <div className="card shadow-sm p-4 text-center">
        <h2>Perfil de Usuario</h2>
        <p className="mb-1">Email: {profile?.email || user?.email}</p>
        <p className="text-muted small">ID: {profile?.id || "No disponible"}</p>

        <button className="btn btn-danger mt-3" onClick={logout}>
          Cerrar sesión
        </button>
      </div>
    </section>
  );
};

export default Profile;
