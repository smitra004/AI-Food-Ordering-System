import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    cartItems: [],
    restaurant: {},
    loading: false,
    error: null,
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        cartRequest: (state) => {
            state.loading = true;
        },
        cartSuccess: (state, action) => {
            state.loading = false;
            state.cartItems = action.payload.cartItems;
            state.restaurant = action.payload.restaurant;
        },
        cartFail: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        updateCartSuccess: (state, action) => {
            state.cartItems = action.payload.cartItems;
        },
        removeCartSuccess: (state, action) => {
            state.cartItems = action.payload?.cart?.items || [];
        },
        clearCart: (state) => {
            state.cartItems = [];
        },
        clearError: (state) => {
            state.error = null;
        },
        saveDeliveryInfo: (state, action) => {
            state.deliveryInfo = action.payload;
        }
    },
});

export const {
    cartRequest,
    cartSuccess,
    cartFail,
    updateCartSuccess,
    removeCartSuccess,
    clearCart,
    clearError
} = cartSlice.actions;

export default cartSlice.reducer