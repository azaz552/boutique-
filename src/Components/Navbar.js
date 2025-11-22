import { Link } from "react-router-dom";
import { useCart } from "./CartContext";
import { FaShoppingCart } from "react-icons/fa";



export default function Navbar() {
  const { state } = useCart();

  return (
    <nav style={{ 
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 20px",
      backgroundColor: "#ff6700"
    }}>
      
     
      <Link 
        to="/" 
        style={{ 
          fontWeight: "bold", 
          color: "white", 
          textDecoration: "none",
          fontSize: "1.5rem"
        }}
      >
         🛍️MiniBoutique
      </Link>

      {/* Liens navigation */}
      <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
        <Link 
          to="/" 
          style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}
        >
        
          🏡Accueil
        </Link>
        <Link 
          to="/products" 
          style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}
        >
          📦Produits
        </Link>
        <Link 
          to="/cart" 
          style={{ 
            color: "white", 
            textDecoration: "none", 
            display: "flex", 
            alignItems: "center",
            fontWeight: "bold"
          }}
        >
          <FaShoppingCart style={{ marginRight: "5px" }} />
          {state.totalQuantity}
        </Link>
      </div>

    </nav>
  );
}
