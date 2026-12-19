import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cart/reducer';

export function createAppStore() {
  return configureStore({ reducer: { cart: cartReducer } });
}
