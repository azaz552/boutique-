import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">
      <h1>Bienvenue</h1>
      <p>Mini boutique  de Jumia.</p>
      <Link to="/products" className="btn" >Explorez les produits</Link>
    </div>
  );
}
