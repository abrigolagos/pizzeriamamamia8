// src/pages/Home.jsx
import { useEffect, useState } from "react";
import Header from "../components/Header.jsx";
import CardPizza from "../components/CardPizza.jsx";
import { pizzas as localData } from "../pizzas.js";

const Home = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchPizzas = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/pizzas");
        if (!res.ok) throw new Error("Backend no disponible");
        const data = await res.json();
        setPizzas(data);
      } catch (err) {
        console.warn("⚠️ Usando datos locales:", err.message);
        setPizzas(localData);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchPizzas();
  }, []);

  if (loading)
    return (
      <section className="container text-center my-5">
        <p>Cargando pizzas...</p>
      </section>
    );

  return (
    <>
      <Header />
      <main className="container-fluid my-5">
        {error && (
          <div className="alert alert-warning text-center" role="alert">
            El servidor no está disponible. Mostrando datos locales 🍕
          </div>
        )}
        <div className="row g-4">
          {pizzas.map((pizza) => (
            <div className="col-12 col-sm-6 col-lg-4" key={pizza.id}>
              <CardPizza {...pizza} />
            </div>
          ))}
        </div>
      </main>
    </>
  );
};

export default Home;
