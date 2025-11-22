// src/cartReducer.js

export const cartInitialState = {
  items: [],
  totalQuantity: 0
};

export function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_TO_CART": {
      const p = action.payload;
      const exist = state.items.find((i) => i.id === p.id);

      let updatedItems;

      if (exist) {
        updatedItems = state.items.map((i) =>
          i.id === p.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        updatedItems = [...state.items, { ...p, quantity: 1 }];
      }

      return {
        items: updatedItems,
        totalQuantity: state.totalQuantity + 1
      };
    }

    case "INCREMENT":
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload ? { ...i, quantity: i.quantity + 1 } : i
        ),
        totalQuantity: state.totalQuantity + 1
      };

    case "DECREMENT":
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload
            ? { ...i, quantity: Math.max(i.quantity - 1, 1) }
            : i
        ),
        totalQuantity: state.totalQuantity - 1
      };

    case "REMOVE_FROM_CART": {
      const removed = state.items.find(i => i.id === action.payload);

      return {
        items: state.items.filter(i => i.id !== action.payload),
        totalQuantity: state.totalQuantity - removed.quantity
      };
    }

    case "CLEAR":
      return cartInitialState;

    default:
      return state;
  }
}
