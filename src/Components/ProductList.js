import React, { useState } from "react";
import Products from "./Products.json";
import Categories from "./Categories.json";
import { Link } from "react-router-dom";
import { useCart } from "./CartContext"; // <- important

export default function ProductList() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);

  const { state, dispatch } = useCart(); // <- on récupère state et dispatch ici

  // Filtrage selon catégorie et recherche
  const filteredProducts = Products.filter((p) => {
    const matchCategory = selectedCategory ? p.categoryId === selectedCategory : true;
    const matchSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  const addToCart = (product) => {
    dispatch({ type: "ADD_TO_CART", payload: product });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Produits</h2>

      {/* Barre de recherche */}
      <input
        type="text"
        placeholder="Rechercher un produit..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ padding: "10px", width: "300px", marginBottom: "20px", borderRadius: "5px", border: "1px solid #ccc" }}
      />

      {/* Boutons catégories */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        {Categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            style={{
              padding: "10px 15px",
              cursor: "pointer",
              border: selectedCategory === cat.id ? "2px solid #007bff" : "1px solid #ccc",
              borderRadius: "5px",
              backgroundColor: selectedCategory === cat.id ? "#e0f0ff" : "#f5f5f5"
            }}
          >
            {cat.name}
          </button>
        ))}
        <button
          onClick={() => setSelectedCategory(null)}
          style={{
            padding: "10px 15px",
            cursor: "pointer",
            border: selectedCategory === null ? "2px solid #007bff" : "1px solid #ccc",
            borderRadius: "5px",
            backgroundColor: selectedCategory === null ? "#e0f0ff" : "#eee"
          }}
        >
          Tous
        </button>
      </div>

      {/* Liste des produits */}
      <div style={{ display: "flex", gap: "20px", overflowX: "auto" }}>
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              width: "200px",
              textAlign: "center",
              borderRadius: "5px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}
          >
            <Link to={`/product/${product.id}`} style={{ textDecoration: "none", color: "black" }}>
              <img src={product.image} alt={product.name} width="150" />
              <h3>{product.name}</h3>
            </Link>
            <p>{product.price} DH</p>

            {/* Boutons alignés */}
            <div style={{ display: "flex", gap: "5px", justifyContent: "center" }}>
              <Link to={`/product/${product.id}`}>
                <button style={{ padding: "8px 12px", backgroundColor: "#ff6700", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
                  Voir détails
                </button>
              </Link>
              <button
                onClick={() => addToCart(product)} // <- ici
                style={{ padding: "8px 12px", backgroundColor: "#57564aff", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}
              >
                Ajouter au panier
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
