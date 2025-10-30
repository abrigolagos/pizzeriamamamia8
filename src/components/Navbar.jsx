import { Link } from "react-router-dom";
import { clp } from "../utils/format";
import { useCart } from "../context/CartContext.jsx";
import { useUser } from "../context/UserContext.jsx";

const Navbar = () => {
  const { total } = useCart();
  const { token, logout } = useUser();

  return (
    <nav className="navbar navbar-expand-lg bg-dark navbar-dark px-3">
      <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
        🍕 <strong>Pizzería Mamma Mía</strong>
      </Link>

      <div className="ms-auto d-flex gap-2">
        <Link to="/" className="btn btn-outline-light">🍕 Home</Link>
        {token ? (
          <>
            <Link to="/profile" className="btn btn-outline-light">🔓 Profile</Link>
            <button className="btn btn-outline-light" onClick={logout}>🔒 Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-outline-light">🔐 Login</Link>
            <Link to="/register" className="btn btn-outline-light">📝 Register</Link>
          </>
        )}
        <Link to="/cart" className="btn btn-success">
          🛒 Total: ${clp(total)}
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
