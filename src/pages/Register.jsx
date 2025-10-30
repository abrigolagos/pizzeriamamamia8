// src/pages/Register.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext.jsx";

const Register = () => {
  const [form, setForm] = useState({ email: "", password: "", confirm: "" });
  const [msg, setMsg] = useState({ type: "", text: "" });
  const { register, loading } = useUser();
  const navigate = useNavigate();

  const onChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password, confirm } = form;

    if (!email || !password || !confirm)
      return setMsg({
        type: "danger",
        text: "Todos los campos son obligatorios.",
      });
    if (password.length < 6)
      return setMsg({
        type: "warning",
        text: "La contraseña debe tener al menos 6 caracteres.",
      });
    if (password !== confirm)
      return setMsg({ type: "danger", text: "Las contraseñas no coinciden." });

    try {
      await register(email, password);
      setMsg({ type: "success", text: "Cuenta creada con éxito 🍕" });
      setTimeout(() => navigate("/"), 1000);
    } catch (err) {
      setMsg({
        type: "danger",
        text: err.message || "Error al registrar. Intenta nuevamente.",
      });
    }
  };

  return (
    <section className="container my-4">
      <div className="hero mb-4" style={{ minHeight: 160 }}>
        <div className="hero__center">
          <div className="hero__card">
            <h2 className="mb-1">Crear cuenta</h2>
            <p className="mb-0">Regístrate para guardar tus pedidos 🍕</p>
          </div>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card shadow-sm border-0 rounded-3">
            <div className="card-body p-4">
              <h5 className="card-title mb-3">Formulario de registro</h5>

              {msg.text && (
                <div className={`alert alert-${msg.type} mb-3`}>{msg.text}</div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <div className="input-group">
                    <span className="input-group-text">📧</span>
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="ejemplo@correo.com"
                      value={form.email}
                      onChange={onChange}
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Contraseña</label>
                  <div className="input-group">
                    <span className="input-group-text">🔒</span>
                    <input
                      type="password"
                      name="password"
                      className="form-control"
                      placeholder="Mínimo 6 caracteres"
                      value={form.password}
                      onChange={onChange}
                      required
                      minLength={6}
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label">Confirmar contraseña</label>
                  <div className="input-group">
                    <span className="input-group-text">✅</span>
                    <input
                      type="password"
                      name="confirm"
                      className="form-control"
                      placeholder="Repite tu contraseña"
                      value={form.confirm}
                      onChange={onChange}
                      required
                      minLength={6}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary w-100"
                  disabled={loading}
                >
                  {loading ? "Registrando..." : "Registrarse"}
                </button>
              </form>
            </div>
          </div>

          <p className="text-center text-muted small mt-3">
            ¿Ya tienes cuenta? Inicia sesión desde el menú.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Register;
