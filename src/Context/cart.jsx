'use client'
import { createContext, useReducer } from "react"
import cartReducer from "@/Reducers/Cart"
const CartContext = createContext()
function CartProvider({ children }) {
   const [state,dispatch]=useReducer(cartReducer,[])
    return (
        <CartContext.Provider value={{ state,dispatch }}>
        {children}
        </CartContext.Provider>
    )
}

export { CartContext, CartProvider }