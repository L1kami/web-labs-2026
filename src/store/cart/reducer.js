import { ADD_ITEM, CHANGE_QUANTITY, REMOVE_ITEM } from './actions';

const initialState = [];

function updateQuantity(state, item, amount) {
  const quantity = item.quantity + amount;
  if (quantity <= 0) return state.filter(row => row.id !== item.id);
  return state.map(row => (row.id === item.id ? { ...row, quantity } : row));
}

export default function cartReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_ITEM: {
      const item = action.payload;
      const existing = state.find(row => row.id === item.id);
      if (existing) return updateQuantity(state, existing, 1);
      return [...state, { ...item, quantity: 1 }];
    }
    case CHANGE_QUANTITY: {
      const { id, amount } = action.payload;
      const item = state.find(row => row.id === id);
      return item ? updateQuantity(state, item, amount) : state;
    }
    case REMOVE_ITEM:
      return state.filter(row => row.id !== action.payload);
    default:
      return state;
  }
}
