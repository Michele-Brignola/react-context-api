import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";

export default function InfoProdottoPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [prodotto, setProdotto] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (!data || !data.id) {
          navigate("/prodotti");
        } else {
          setProdotto(data);
        }
      });
  }, [id]);

  if (!prodotto) return <p>Caricamento...</p>;

  return (
    <div className="container mt-4">
      <img
        src={prodotto.image}
        alt={prodotto.title}
        style={{ height: "300px", objectFit: "contain" }}
      />
      <h2>{prodotto.title}</h2>
      <p>{prodotto.description}</p>
      <p>
        <strong>Prezzo:</strong> {prodotto.price}$
      </p>
    </div>
  );
}
