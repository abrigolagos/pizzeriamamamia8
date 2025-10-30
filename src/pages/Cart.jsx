// src/pages/Cart.jsx
import { useState } from "react";
import { useCart } from "../context/CartContext.jsx";
import { clp } from "../utils/format.js";
import { useUser } from "../context/UserContext.jsx";

const Cart = () => {
  const { cart, increment, decrement, total } = useCart();
  const { token } = useUser();
  const [msg, setMsg] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (!token)
      return setMsg({
        type: "danger",
        text: "Debes iniciar sesión para completar la compra.",
      });

    if (cart.length === 0)
      return setMsg({
        type: "warning",
        text: "Tu carrito está vacío 🍕",
      });

    setLoading(true);
    try {
      const res = await fetch("http://localhost:5000/api/checkouts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ cart }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Error en el checkout");

      setMsg({
        type: "success",
        text: "Compra realizada con éxito 🍕 Gracias por tu pedido.",
      });
    } catch (err) {
      setMsg({
        type: "danger",
        text: err.message || "Error al procesar la compra.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container my-5">
      <div className="p-4 bg-light rounded-3 shadow">
        <h4 className="mb-4">Detalles del pedido:</h4>

        {msg.text && (
          <div className={`alert alert-${msg.type} mb-3`}>{msg.text}</div>
        )}

        {cart.length === 0 ? (
          <p>Tu carrito está vacío 🍕</p>
        ) : (
          cart.map((item) => (
            <div
              key={item.id}
              className="d-flex justify-content-between align-items-center mb-3"
            >
              <div className="d-flex align-items-center">
                <img
                  src={item.img}
                  alt={item.name}
                  style={{ width: 50, marginRight: 10 }}
                />
                <p className="mb-0 text-capitalize">{item.name}</p>
              </div>
              <div className="d-flex align-items-center gap-2">
                <span className="fw-bold">${clp(item.price * item.count)}</span>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => decrement(item.id)}
                >
                  -
                </button>
                <span className="fw-bold">{item.count}</span>
                <button
                  className="btn btn-sm btn-primary"
                  onClick={() => increment(item.id)}
                >
                  +
                </button>
              </div>
            </div>
          ))
        )}

        <hr />
        <h5 className="fw-bold">Total: ${clp(total)}</h5>

        <button
          className="btn btn-success mt-3"
          disabled={loading || cart.length === 0}
          onClick={handleCheckout}
        >
          {loading ? "Procesando..." : "Ir a Pagar"}
        </button>
      </div>
    </section>
  );
};

export default Cart;
