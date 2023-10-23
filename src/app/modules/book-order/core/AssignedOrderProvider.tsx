import {QUERIES, WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'
import {useQuery} from 'react-query'
import {getBookingOrders} from '../../order-list/core/_requests'
import {useBookOrder} from './BookOrderProvider'
import {initialFilter} from '../../order-list/core/_models'

type AssignedOrderContextProps = {
  data: any
  isLoading: boolean
  refetch: () => void
}

const AssignedOrderContext = createContext<AssignedOrderContextProps>({
  data: null,
  isLoading: false,
  refetch: () => {},
})

const AssignedOrderProvider: FC<WithChildren> = ({children}) => {
  const {outlet} = useBookOrder()
  const [request, setRequest] = useState({
    ...initialFilter,
    filter: {
      ...initialFilter.filter,
      set_status_booking: true,
      status_booking: 'assigned',
      set_outlet_guid: Boolean(outlet),
      outlet_guid: outlet?.guid,
    },
  })

  const {data, refetch, isLoading} = useQuery(
    `${QUERIES.ORDER_LIST}-${JSON.stringify(request)}`,
    () => {
      return getBookingOrders(request)
    },
    {
      cacheTime: 0,
      keepPreviousData: false,
      refetchOnWindowFocus: false,
    }
  )
  return (
    <AssignedOrderContext.Provider
      value={{
        data,
        isLoading,
        refetch,
      }}
    >
      {children}
    </AssignedOrderContext.Provider>
  )
}

const useAssignedOrder = () => useContext(AssignedOrderContext)

export {AssignedOrderProvider, useAssignedOrder}
