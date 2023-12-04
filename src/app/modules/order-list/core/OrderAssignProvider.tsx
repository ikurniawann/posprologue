import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useEffect, useState} from 'react'

type OrderAssignContextProps = {
  showAssignTherapist: boolean
  setShowAssignTherapist: (show: boolean) => void
  selectedOrder: any
  setSelectedOrder: (order: any) => void
  assignAndShow: (order: any) => void
}

const orderAssignInitialValue: OrderAssignContextProps = {
  showAssignTherapist: false,
  setShowAssignTherapist: () => {},
  selectedOrder: null,
  setSelectedOrder: () => {},
  assignAndShow: () => {},
}

const OrderAssignContext = createContext<OrderAssignContextProps>(orderAssignInitialValue)

const OrderAssignProvider: FC<WithChildren> = ({children}) => {
  const [showAssignTherapist, setShowAssignTherapist] = useState<boolean>(false)
  const [selectedOrder, setSelectedOrder] = useState<any>(null)

  const assignAndShow = (order: any) => {
    setSelectedOrder(order)
    setShowAssignTherapist(true)
  }

  useEffect(() => {
    if (!showAssignTherapist) {
      setSelectedOrder(null)
    }
  }, [showAssignTherapist])

  return (
    <OrderAssignContext.Provider
      value={{
        showAssignTherapist,
        setShowAssignTherapist,
        selectedOrder,
        setSelectedOrder,
        assignAndShow,
      }}
    >
      {children}
    </OrderAssignContext.Provider>
  )
}

const useOrderAssign = () => useContext(OrderAssignContext)

export {OrderAssignProvider, useOrderAssign}
