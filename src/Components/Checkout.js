import { useCart } from "./CartContext";

export default function Checkout() {
  const { state, dispatch } = useCart();

  const removeFromCart = (id) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: id });
  };

  return (
    <div>
      <h2>Checkout</h2>
      {state.items.map((item) => (
        <div key={item.id}>
          <img src={item.image} width="50" />
          <p>{item.title}</p>
          <p>{item.price} DH x {item.quantity}</p>
          <button onClick={() => dispatch({ type: "INCREMENT", payload: item.id })}>+</button>
          <button onClick={() => dispatch({ type: "DECREMENT", payload: item.id })}>-</button>
          <button onClick={() => removeFromCart(item.id)}>Remove</button>
        </div>
      ))}
      <h3>Total: {state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)} DH</h3>
    </div>
  );
}
