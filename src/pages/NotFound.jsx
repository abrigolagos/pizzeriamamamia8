import { Link } from "react-router-dom";

const NotFound = () => (
  <section className="container text-center my-5">
    <h1>404</h1>
    <p>Página no encontrada 😢</p>
    <Link to="/" className="btn btn-primary mt-3">
      Volver al inicio
    </Link>
  </section>
);

export default NotFound;
