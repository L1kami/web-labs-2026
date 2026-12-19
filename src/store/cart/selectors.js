export const selectCartItems = state => state.cart;

export const selectCartItemCount = state =>
  selectCartItems(state).reduce((count, item) => count + item.quantity, 0);

export const selectCartTotalCents = state =>
  selectCartItems(state).reduce((total, item) => total + item.quantity * item.unitPriceCents, 0);

export const selectCartQuantity = (state, id) =>
  selectCartItems(state).find(item => item.id === id)?.quantity ?? 0;
