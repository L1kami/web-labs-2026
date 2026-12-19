export const ADD_ITEM = 'cart/addItem';
export const CHANGE_QUANTITY = 'cart/changeQuantity';
export const REMOVE_ITEM = 'cart/removeItem';

export function addItem(sensor) {
  return {
    type: ADD_ITEM,
    payload: {
      id: sensor.id,
      name: sensor.name,
      brand: sensor.brand,
      finish: sensor.finish,
      photo: sensor.photo,
      unitPriceCents: Math.round(sensor.price * 100),
    },
  };
}

export function changeItemQuantity(id, amount) {
  return { type: CHANGE_QUANTITY, payload: { id, amount } };
}

export function removeItem(id) {
  return { type: REMOVE_ITEM, payload: id };
}
