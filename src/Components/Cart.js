import React, { useState } from "react";
import { useCart } from "./CartContext";

export default function Cart() {
  const { state, dispatch } = useCart();
  const [editingId, setEditingId] = useState(null);
  const [newQuantity, setNewQuantity] = useState(1);

  const handleEdit = (item) => {
    setEditingId(item.id);
    setNewQuantity(item.quantity);
  };

  const handleSave = (id) => {
    dispatch({ type: "INCREMENT", payload: id, quantity: newQuantity - state.items.find(item => item.id === id).quantity });
    setEditingId(null);
  };

  return (
    <div className="cart-container">
      <h2>Panier</h2>
      {state.items.length === 0 ? (
        <p>Votre panier est vide</p>
      ) : (
        <table className="cart-table">
          <thead>
            <tr>
              <th>Produit</th>
              <th>Prix</th>
              <th>Quantité</th>
              <th>Total</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {state.items.map(item => (
              <React.Fragment key={item.id}>
                <tr>
                  <td className="cart-product">
                    <img src={item.image} alt={item.name} />
                    <span>{item.name}</span>
                  </td>
                  <td>{item.price} DH</td>
                  <td>{item.quantity}</td>
                  <td>{item.price * item.quantity} DH</td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEdit(item)}>Modifier</button>
                    <button className="remove-btn" onClick={() => dispatch({ type: "REMOVE_FROM_CART", payload: item.id })}>
                      Supprimer
                    </button>
                  </td>
                </tr>
                {editingId === item.id && (
                  <tr>
                    <td colSpan="5">
                      <div className="edit-form">
                        <input
                          type="number"
                          min="1"
                          value={newQuantity}
                          onChange={(e) => setNewQuantity(Number(e.target.value))}
                        />
                        <button onClick={() => handleSave(item.id)}>Sauvegarder</button>
                        <button onClick={() => setEditingId(null)}>Annuler</button>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      )}
      {state.items.length > 0 && <h3>Total articles : {state.totalQuantity}</h3>}
    </div>
  );
}
