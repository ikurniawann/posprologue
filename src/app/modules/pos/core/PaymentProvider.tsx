import { ReactNode, createContext, useContext, useState } from 'react';
import { PaymentRequest, initialPayment } from '../payment/core/_models';
import { Outlet } from '../../outlet/core/_models';

type PaymentContextType = {
    transaction: any;
    payment: PaymentRequest;
    outletSelected: Outlet;
    headerSelected: string;
    set_transaction: (request: any) => void;
    set_payment: (request: PaymentRequest) => void;
    setOutletSelected: (request: Outlet) => void;
    setHeaderSelected: (request: String) => void;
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
    const [transaction, setTransactionEdit] = useState<any>();
    const [outletSelected, setOutletSelected] = useState<any>();
    const [headerSelected, setHeaderSelected] = useState<any>();
    
    const set_payment = (request: PaymentRequest) => {
      setPaymentEdit(request);
    }

    const set_transaction = (request: any) => {
        setTransactionEdit(request);
    }

    return (
        <PaymentContext.Provider 
            value={{ payment, set_payment, transaction, set_transaction, outletSelected, setOutletSelected, headerSelected, setHeaderSelected }}>
            {children}
        </PaymentContext.Provider>
    );
}
