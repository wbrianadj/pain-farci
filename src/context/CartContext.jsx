import { createContext, useContext, useEffect, useReducer } from 'react';

const CartContext = createContext(null);

// Modèle d'article du panier
// {
//   id: string (unique par produit + garnitures),
//   produitId: string,
//   nom: string,
//   prix: number,
//   image: string,
//   quantite: number,
//   garnitures: [{ id, nom, supplement }]
// }

const STORAGE_KEY = 'painfarci225_cart';

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingIndex = state.findIndex(
        (item) => item.id === action.payload.id
      );
      if (existingIndex >= 0) {
        return state.map((item, index) =>
          index === existingIndex
            ? { ...item, quantite: item.quantite + action.payload.quantite }
            : item
        );
      }
      return [...state, action.payload];
    }
    case 'REMOVE_ITEM':
      return state.filter((item) => item.id !== action.payload.id);
    case 'UPDATE_QUANTITY':
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, quantite: Math.max(1, action.payload.quantite) }
          : item
      );
    case 'CLEAR':
      return [];
    default:
      return state;
  }
}

function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, undefined, loadCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const addItem = (item) => dispatch({ type: 'ADD_ITEM', payload: item });
  const removeItem = (id) => dispatch({ type: 'REMOVE_ITEM', payload: { id } });
  const updateQuantity = (id, quantite) =>
    dispatch({ type: 'UPDATE_QUANTITY', payload: { id, quantite } });
  const clearCart = () => dispatch({ type: 'CLEAR' });

  const totalItems = cart.reduce((sum, item) => sum + item.quantite, 0);

  const totalPrice = cart.reduce((sum, item) => {
    const garnituresPrice = item.garnitures.reduce(
      (gSum, g) => gSum + g.supplement,
      0
    );
    return sum + (item.prix + garnituresPrice) * item.quantite;
  }, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart doit être utilisé dans un CartProvider');
  }
  return context;
}