import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function ProdottiPage() {
  const [prodotti, setProdotti] = useState([]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get("https://fakestoreapi.com/products");
      setProdotti(response.data);
    } catch (error) {
      console.error("Errore nel caricamento:", error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <>
      <div className="py-5 container">
        <h1>Prodotti</h1>
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3">
          {prodotti.map(({ id, title, description, price, image }) => (
            <Link to={`./${id}`} key={id} className="card col">
              <img
                className="card-img-top"
                src={image}
                alt="Card image cap"
                style={{ height: "300px", objectFit: "cover" }}></img>
              <div className="card-body">
                <h5 className="card-title">{title}</h5>
                <p className="card-text">{description}</p>
                <p className="card-text">Prezzo: {price}$</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
