import {useReducer ,createContext} from "react";
import { StoreReducer } from "../Reducers/StoreReducer";
export const CartContext = createContext();

const initState = {
    cart: {
      cartItems: localStorage.getItem("cartItems") ? JSON.parse(localStorage.getItem("cartItems")) : [],
      shippingAddress: localStorage.getItem("shippingAddress") ? JSON.parse(localStorage.getItem("shippingAddress")) : {},
      paymentMethod: localStorage.getItem("paymentMethod") ? localStorage.getItem("paymentMethod") : "Credit Card",
      shippingMethod: localStorage.getItem("shippingMethod")
      ? localStorage.getItem("shippingMethod")
      : "home_free",
    
    },
    userInfo: localStorage.getItem("userInfo") ? JSON.parse(localStorage.getItem("userInfo")) : null,
  };
  export function StoreProvider(props) {
    const [state, dispatch] = useReducer(StoreReducer, initState);
    const body = {
      state,
      dispatch,
    };
    return <CartContext.Provider value={body}>{props.children}</CartContext.Provider>;
  }