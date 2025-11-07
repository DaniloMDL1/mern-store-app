import type { CartItemType } from "@/types/cart"
import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react"

type CartContextType = {
    cartItems: CartItemType[],
    setCartItems: Dispatch<SetStateAction<CartItemType[]>>
}

const initialContext: CartContextType = {
    cartItems: [],
    setCartItems: () => {}
}

const CartContext = createContext<CartContextType>(initialContext)

export const useCartContext = () => useContext(CartContext)

type Props = {
    children: ReactNode
}

const CartProvider = ({ children }: Props) => {
    const [cartItems, setCartItems] = useState<CartItemType[]>(() => {
        const storedCartItems = sessionStorage.getItem("cartItems")
        return storedCartItems ? JSON.parse(storedCartItems) : []
    })

    useEffect(() => {
        sessionStorage.setItem("cartItems", JSON.stringify(cartItems))
    }, [cartItems])

    return (
        <CartContext.Provider value={{ cartItems, setCartItems }}>
            {children}
        </CartContext.Provider>
    )
}

export default CartProvider