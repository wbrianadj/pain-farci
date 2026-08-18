import { createContext, useContext, useEffect, useReducer } from 'react';

const OrderContext = createContext(null);

const STORAGE_KEY = 'painfarci225_orders';

function orderReducer(state, action) {
  switch (action.type) {
    case 'ADD_ORDER':
      return [action.payload, ...state];
    case 'UPDATE_STATUS':
      return state.map((order) =>
        order.id === action.payload.id
          ? { ...order, statutCommande: action.payload.statut }
          : order
      );
    case 'UPDATE_PAYMENT':
      return state.map((order) =>
        order.id === action.payload.id
          ? { ...order, statutPaiement: action.payload.statut }
          : order
      );
    default:
      return state;
  }
}

function loadOrders() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function OrderProvider({ children }) {
  const [orders, dispatch] = useReducer(orderReducer, undefined, loadOrders);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  }, [orders]);

  const addOrder = (order) => dispatch({ type: 'ADD_ORDER', payload: order });
  const updateStatus = (id, statut) =>
    dispatch({ type: 'UPDATE_STATUS', payload: { id, statut } });
  const updatePayment = (id, statut) =>
    dispatch({ type: 'UPDATE_PAYMENT', payload: { id, statut } });

  return (
    <OrderContext.Provider
      value={{ orders, addOrder, updateStatus, updatePayment }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders doit être utilisé dans un OrderProvider');
  }
  return context;
}