import {QUERIES, WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useEffect, useState} from 'react'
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
  const {outlet, date} = useBookOrder()
  const [request, setRequest] = useState({
    ...initialFilter,
    filter: {
      ...initialFilter.filter,
      // set_status_booking: true,
      // status_booking: 'assigned',
      set_outlet_guid: Boolean(outlet),
      outlet_guid: outlet?.outlet_guid,
      set_booking_date: Boolean(date),
      booking_date: date,
      set_status_booking_multiple: true,
      status_booking_multiple: [
        'assigned',
        'confirmed',
        'order expired',
        'in treatment',
        'awaiting payment',
      ], //unassign, assigned, need confirm,
      // confirmed, order expired, in treatment, awaiting payment, complete, canceled
    },
  })

  useEffect(() => {
    setRequest({
      ...request,
      filter: {...request.filter, set_booking_date: Boolean(date), booking_date: date},
    })
  }, [date])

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

  useEffect(() => {
    if ((data?.response?.total_data || 0) > (request.limit || 10)) {
      setRequest({...request, limit: data?.response?.total_data})
    }
  }, [data])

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
