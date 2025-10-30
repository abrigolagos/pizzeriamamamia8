// src/components/CardPizza.jsx
import { clp } from "../utils/format";
import { useCart } from "../context/CartContext.jsx";
import { Link } from "react-router-dom";

const CardPizza = ({ id, name, price, ingredients = [], img, desc }) => {
  const { addToCart } = useCart();

  return (
    <div className="card h-100 shadow-sm">
      <img src={img} className="card-img-top card-img-custom" alt={name} />

      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{name}</h5>

        <div className="mb-2">
          <strong>Ingredientes:</strong>
          <ul className="mb-0">
            {ingredients.map((ing, i) => (
              <li key={i}>{ing}</li>
            ))}
          </ul>
        </div>

        <div className="mt-auto d-flex justify-content-between align-items-center">
          <span className="fw-bold fs-5">${clp(price)}</span>
          <div className="d-flex gap-2">
            <Link to={`/pizza/${id}`} className="btn btn-outline-primary">
              Ver más
            </Link>

            <button
              className="btn btn-primary"
              onClick={() =>
                addToCart({ id, name, price, img, desc, ingredients })
              }
            >
              Añadir
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardPizza;
