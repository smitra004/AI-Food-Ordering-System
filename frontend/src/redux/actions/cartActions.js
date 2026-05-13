import api from '../../utils/api';
import {
    cartRequest,
    cartSuccess,
    cartFail,
    updateCartSuccess,
    removeCartSuccess,
} from '../slices/cartSlice';

// fetch cart items
export const fetchCartItems = () => async (dispatch) => {
  try {
    dispatch(cartRequest());

    const { data } = await api.get("/v1/eats/cart/get-cart");

    dispatch(cartSuccess({
    cartItems: data.cart.items,
    restaurant: data.cart.restaurant
    }));
    console.log("CART API", data.data);
  } catch (error) {
    dispatch(cartFail(error.response?.data?.message));
  }
};

// add cart items
export const addItemToCart = (foodItemId, restaurantId, quantity) => async (dispatch, getState) => {
  try {
    dispatch(cartRequest());

    const { user } = getState().user;

    const { data } = await api.post("/v1/eats/cart/add-to-cart", {
      userId: user._id,
      foodItemId,
      restaurantId,
      quantity,
    });

    dispatch(cartSuccess({
    cartItems: data.cart.items,
    restaurant: data.cart.restaurant
    }));
  } catch (error) {
    dispatch(cartFail(error.response?.data?.message));
  }
};

export const updateCartQuantity = (foodItemId, quantity) => async (dispatch, getState) => {
  try {
    const { user } = getState().user;

    const { data } = await api.post("/v1/eats/cart/update-cart-item", {
      userId: user._id,
      foodItemId,
      quantity,
    });

    dispatch(cartSuccess({
    cartItems: data.cart.items,
    restaurant: data.cart.restaurant
    }));
  } catch (error) {
    dispatch(cartFail(error.response?.data?.message));
  }
};

export const removeItemFromCart = (foodItemId) => async (dispatch, getState) => {
  try {
    const { user } = getState().user;

    const { data } = await api.delete("/v1/eats/cart/delete-cart-item", {
      data: {
        userId: user._id,
        foodItemId,
      },
    });

    dispatch(removeCartSuccess(data));
  } catch (error) {
    dispatch(cartFail(error.response?.data?.message));
  }
};

