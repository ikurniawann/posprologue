import { ReactNode, createContext, useContext, useState } from 'react';
import { PaymentRequest, initialPayment } from '../payment/core/_models';

type PaymentContextType = {
    set_payment: (request: PaymentRequest) => void;
    payment: PaymentRequest;
};

const PaymentContext = createContext<PaymentContextType | undefined>(undefined);

export function usePaymentContext() {
    const context = useContext(PaymentContext);
    if (!context) {
        throw new Error('usePaymentContext must be used within a PaymentProvider');
    }
    return context;
}

type PaymentProviderProps = {
    children: ReactNode;
};

export function PaymentProvider({ children }: PaymentProviderProps) {
    const [payment, setPaymentEdit] = useState<PaymentRequest>(initialPayment);

    const set_payment = (request: PaymentRequest) => {
      setPaymentEdit(request);
    }

    return (
        <PaymentContext.Provider 
            value={{ payment, set_payment }}>
            {children}
        </PaymentContext.Provider>
    );
}
