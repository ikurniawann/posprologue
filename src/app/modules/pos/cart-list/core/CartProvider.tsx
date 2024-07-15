import { ReactNode, createContext, useContext, useState } from 'react';
import { CalculateCart, Cart, initialCalculateCart } from './_models';
import { Customer, initialCustomer } from '@/app/modules/sales-marketing/customer/core/_models';
import { usePaymentContext } from '../../core/PaymentProvider';

type CartContextType = {
    method_cart_data: (cart: Cart) => void;
    remove_data: (cart?: Cart) => void;
    set_cart: (cart: Cart) => void;
    set_carts: (cart: Cart[]) => void;
    set_discount_total: (discount: number, discount_type: string) => void;
    set_customer: (customer: Customer) => void;
    set_variant_selected: (variant: any) => void;
    clear_transaction: () => void;
    cart?: Cart;
    cart_data: Cart[];
    calculate: CalculateCart;
    customer: Customer;
    set_remarks: (remarks: string) => void;
    remarks: any;
    variant_selected: any;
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
    const [cart, setCartEdit] = useState<Cart>();
    const [calculate, setCalculate] = useState<CalculateCart>(initialCalculateCart);
    const [customer, setCustomerData] = useState<Customer>(initialCustomer);
    const [remarks, setRemarksEdit] = useState<any>();
    const [variant_selected, set_variant_selected] = useState<any>();

    const method_cart_data = (cart: Cart) => {
        const index = cart_data.findIndex((item) => item.id === cart.id);
        let updatedItemsCart = cart_data;
        if (index !== -1) {
            const qty_current = updatedItemsCart.filter((item) => {
                return item.id! === cart?.id!
            }).reduce((accumulator, currentValue) => accumulator + currentValue.qty!, 0)
            const updatedItems = [...cart_data]
            // cart.qty = cart.qty!
            // cart.qty = cart.qty! + qty_current;
            updatedItems[index] = cart
            updatedItemsCart = updatedItems
            setCartData(updatedItemsCart)
        } else {
            updatedItemsCart = [...cart_data, cart];
            setCartData(updatedItemsCart);
        }
        calculate_data(updatedItemsCart);

    };

    const remove_data = (cart?: Cart) => {
        let updatedItems = cart_data;
        if (cart == null) {
            updatedItems = [];
        } else {
            updatedItems = cart_data.filter((item) => item.id !== cart!.id);
        }

        setCartData(updatedItems);
        calculate_data(updatedItems);
    }

    const calculate_data = (updatedItemsCart: Cart[]) => {
        if (updatedItemsCart.length === 0) {
            localStorage.setItem('discount_total', null!)
            setCalculate({
                ...calculate, total_discount_perc: 0
            })
        }
        const discount_total = JSON.parse(localStorage?.getItem('discount_total')!)
        const total_qty = updatedItemsCart.reduce((accumulator, currentValue) => accumulator + currentValue.qty!, 0);
        const subtotal = updatedItemsCart.reduce((accumulator, currentValue) => {
            const discountAmount = ((currentValue?.product_price! * currentValue.qty!) * currentValue?.discount!) / 100;
            const discountedPercentPrice = discountAmount ?? 0;
            const price_discount = currentValue?.discount! > 0 ? currentValue.discount_type === 'percent' ? discountedPercentPrice : currentValue.discount! : 0

            return accumulator + ((currentValue.product_price! - price_discount) * currentValue.qty!)!
        }, 0);
        const total_discount = discount_total ? discount_total?.discount_type === 'percentage' ? (subtotal * discount_total?.discount) / 100 : discount_total?.discount : 0;
        const total_discount_perc = discount_total ? discount_total?.discount_type === 'percentage' ? discount_total?.discount : 0 : 0;
        const discountedPrice = subtotal - total_discount;
        const grand_total = discountedPrice;
        setCalculate({
            ...calculate, subtotal, total_qty, grand_total, total_discount, total_discount_perc
        })
        const data = JSON.stringify(updatedItemsCart)
        localStorage.setItem('cart', data)
    }

    const set_discount_total = (discount: number, discount_type: string) => {

        setCalculate({
            ...calculate, total_discount: discount
        })

        const discount_total = {
            discount: discount,
            discount_type: discount_type,
        }

        const data = JSON.stringify(discount_total)
        localStorage.setItem('discount_total', data)
        calculate_data(cart_data)
    }

    const set_cart = (cart: Cart) => {
        setCartEdit(cart);
    }

    const set_carts = (cart: Cart[]) => {
        setCartData(cart);
        calculate_data(cart);
    }

    const set_customer = (customer: Customer) => {
        setCustomerData(customer);
        const dataCustomer = JSON.stringify(customer)
        localStorage.setItem('customer', dataCustomer!)
    }
    
    const set_remarks = (request: string) => {
        setRemarksEdit(request);
        localStorage.setItem('remarks', request!)
    }
    
    const clear_transaction = () => {
        set_carts([])
        set_customer(initialCustomer)
        set_remarks('')
    }
    

    return (
        <CartContext.Provider
            value={{ cart_data, method_cart_data, cart, set_cart, set_carts, clear_transaction,calculate, remove_data, set_discount_total, set_customer, customer, remarks, set_remarks, variant_selected, set_variant_selected }}>
            {children}
        </CartContext.Provider>
    );
}
