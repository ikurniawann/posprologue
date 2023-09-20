import { ReactNode, createContext, useContext, useState } from 'react';
import { Cart } from './_models';

type CartContextType = {
    methodCartData: (cart: Cart) => void;
    cartData: Cart[];
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function useCartContext() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error('useCartContext must be used within a CartProvider');
    }
    return context;
}

type CartProviderProps = {
    children: ReactNode;
};

export function CartProvider({ children }: CartProviderProps) {
    const [cartData, setCartData] = useState<Cart[]>([]);
    const methodCartData = (cart: Cart) => {
        // Define the method's logic here
        setCartData([...cartData, cart]);
    };

    return (
        <CartContext.Provider value={{ cartData, methodCartData }}>
            {children}
        </CartContext.Provider>
    );
}
