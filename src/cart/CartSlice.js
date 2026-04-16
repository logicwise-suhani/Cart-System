import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
    totalQuantity: 0,
    totalAmount: 0,
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart(state, action) {
            const item = action.payload;
            const existing = state.items.find(i => i.id === item.id);

            state.totalQuantity++; 

            if (existing) {
                existing.qty++;
                existing.totalPrice += item.price;
            } else {
                state.items.push({
                    ...item,
                    qty: 1,
                    totalPrice: item.price,
                });
            }

            state.totalAmount += item.price;
        },

        removeFromCart(state, action) {
            const id = action.payload;
            const existing = state.items.find(i => i.id === id);

            if (!existing) return;

            state.totalQuantity--;
            state.totalAmount -= existing.price;

            if (existing.qty === 1) {
                state.items = state.items.filter(i => i.id !== id);
            } else {
                existing.qty--;
                existing.totalPrice -= existing.price;
            }
        },

        clearCart(state) {
            state.items = [];
            state.totalQuantity = 0;
            state.totalAmount = 0;
        },
    },
});

export const { addToCart, removeFromCart, clearCart } = cartSlice.actions;
export default cartSlice.reducer;