import { ReactNode, createContext, useContext, useState } from 'react';
import { CalculateCart, Cart, initialCalculateCart } from './_models';

type CartContextType = {
    method_cart_data: (cart: Cart) => void;
    cart_data: Cart[];
    calculate: CalculateCart;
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
    const [cart_data, setCartData] = useState<Cart[]>([]);
    const [calculate, setCalculate] = useState<CalculateCart>(initialCalculateCart);
    const method_cart_data = (cart: Cart) => {
        const index = cart_data.findIndex((item) => item.product_id === cart.product_id);
        let updatedItemsCart = cart_data;
        if (index !== -1) {
            const qty_current = updatedItemsCart.filter((item) => {
                return item.product_id!.includes(cart.product_id!);
            }).reduce((accumulator, currentValue) => accumulator + currentValue.qty!, 0);
            const updatedItems = [...cart_data];
            cart.qty = cart.qty! + qty_current;
            updatedItems[index] = cart;
            updatedItemsCart = updatedItems;
            setCartData(updatedItemsCart);
        } else {
            updatedItemsCart = [...cart_data, cart];
            setCartData([...cart_data, cart]);
        }
        const total_qty = updatedItemsCart.reduce((accumulator, currentValue) => accumulator + currentValue.qty!, 0);
        const subtotal = updatedItemsCart.reduce((accumulator, currentValue) => accumulator + (currentValue.product_price! * currentValue.qty!)!, 0);
        setCalculate({
            ...calculate, subtotal, total_qty
        })
    };

    return (
        <CartContext.Provider value={{ cart_data, method_cart_data, calculate }}>
            {children}
        </CartContext.Provider>
    );
}
