import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="container text-center mt-5">
      <h1>404</h1>
      <p>Pagina non trovata</p>
      <Link to="/">Torna alla home</Link>
    </div>
  );
}
