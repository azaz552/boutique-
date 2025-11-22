import { useParams } from "react-router-dom";
import products from "./Products.json";
import { useCart } from "./CartContext";
import "../App.css";

export default function ProductPage() {
  const { id } = useParams();
  const product = products.find((p) => p.id == id);

  const { dispatch } = useCart();

  const addToCart = (product) => {
    dispatch({ type: "ADD_TO_CART", payload: product });
  };

  return (
    <div className="product-container">
      <img src={product.image} width="300" />
      <h2>{product.name}</h2>
      <p>{product.price} DH</p>

      <button onClick={() => addToCart(product)} className="add-to-cart-btn">Add to cart</button>
    </div>
  );
}
