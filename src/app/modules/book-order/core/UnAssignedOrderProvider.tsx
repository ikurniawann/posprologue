import {QUERIES, WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'
import {useQuery} from 'react-query'
import {getBookingOrders} from '../../order-list/core/_requests'
import {initialFilter} from '../../order-list/core/_models'
import {useBookOrder} from './BookOrderProvider'
import {forecaseTargetSalesColumns} from '../../forecast-target-sales/forecast-target-sales-list/table/columns/_columns'

type UnAssignedOrderContextProps = {
  data: any
  isLoading: boolean
  refetch: () => void
}

const UnAssignedOrderContext = createContext<UnAssignedOrderContextProps>({
  data: null,
  isLoading: false,
  refetch: () => {},
})

const UnAssignedOrderProvider: FC<WithChildren> = ({children}) => {
  const {outlet} = useBookOrder()
  const [request, setRequest] = useState({
    ...initialFilter,
    filter: {
      ...initialFilter.filter,
      set_status_booking: true,
      status_booking: 'unassign',
      set_status_booking_multiple: false,
      status_booking_multipe: ['unassign'],
      set_outlet_guid: Boolean(outlet),
      outlet_guid: outlet?.outlet_guid,
    },
    limit: 100,
  })

  const {data, refetch, isLoading} = useQuery(
    `${QUERIES.ORDER_LIST}-${JSON.stringify({
      ...request,
      filter: {
        ...request.filter,
        outlet_guid: outlet?.outlet_guid,
        set_outlet_guid: Boolean(outlet),
      },
    })}`,
    () => {
      return getBookingOrders({
        ...request,
        filter: {
          ...request.filter,
          outlet_guid: outlet?.outlet_guid,
          set_outlet_guid: Boolean(outlet),
        },
      })
    },
    {
      cacheTime: 0,
      enabled: Boolean(outlet),
      keepPreviousData: false,
      refetchOnWindowFocus: false,
    }
  )
  return (
    <UnAssignedOrderContext.Provider value={{data, refetch, isLoading}}>
      {children}
    </UnAssignedOrderContext.Provider>
  )
}

const useUnassignedOrder = () => useContext(UnAssignedOrderContext)

export {UnAssignedOrderProvider, useUnassignedOrder}
