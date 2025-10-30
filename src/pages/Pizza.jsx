import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { clp } from "../utils/format";
import { useCart } from "../context/CartContext.jsx";


const Pizza = () => {
  const { id } = useParams();
  const [pizza, setPizza] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();


  useEffect(() => {
    const fetchPizza = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/pizzas/${id}`);
        if (!res.ok) throw new Error("Error al obtener la pizza");
        const data = await res.json();
        setPizza(data);
      } catch (err) {
        console.error(err);
        setPizza(null);
      } finally {
        setLoading(false);
      }
    };
    fetchPizza();
  }, [id]);

  if (loading)
    return (
      <section className="container my-5 text-center">
        <p>Cargando pizza...</p>
      </section>
    );

  if (!pizza)
    return (
      <section className="container my-5 text-center">
        <h3>No encontramos esa pizza 😢</h3>
        <Link to="/" className="btn btn-primary mt-3">
          Volver al inicio
        </Link>
      </section>
    );

  return (
    <section className="container my-5 d-flex justify-content-center">
      <div className="card shadow-sm" style={{ maxWidth: "500px", width: "100%" }}>
        <img
          src={pizza.img}
          alt={pizza.name}
          className="card-img-top"
          style={{ objectFit: "cover", height: "300px" }}
        />
        <div className="card-body text-center">
          <h2 className="card-title mb-3">{pizza.name}</h2>
          <p className="text-muted">{pizza.desc}</p>
          <ul className="list-unstyled mb-3">
            {pizza.ingredients.map((ing, i) => (
              <li key={i}>🍕 {ing}</li>
            ))}
          </ul>
          <h4 className="fw-bold mb-3">${clp(pizza.price)}</h4>
          <div className="d-flex justify-content-center gap-2">
            <button
              className="btn btn-primary"
              onClick={() =>
                addToCart({
                  id: pizza.id,
                  name: pizza.name,
                  price: pizza.price,
                  img: pizza.img,
                  desc: pizza.desc,
                  ingredients: pizza.ingredients,
                })
              }
            >
              Añadir al carrito
            </button>

            <Link to="/" className="btn btn-outline-secondary">
              Volver
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pizza;
