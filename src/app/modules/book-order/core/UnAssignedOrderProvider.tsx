import {QUERIES, WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'
import {useInfiniteQuery, useQuery} from 'react-query'
import {getBookingOrders} from '../../order-list/core/_requests'
import {initialFilter} from '../../order-list/core/_models'
import {useBookOrder} from './BookOrderProvider'
import {forecaseTargetSalesColumns} from '../../forecast-target-sales/forecast-target-sales-list/table/columns/_columns'

type UnAssignedOrderContextProps = {
  data: any
  isLoading: boolean
  refetch: () => void
  fetchNextPage: () => void
  hasNextPage: boolean
  isFetchingNextPage: boolean
}

const UnAssignedOrderContext = createContext<UnAssignedOrderContextProps>({
  data: null,
  isLoading: false,
  refetch: () => {},
  fetchNextPage: () => {},
  hasNextPage: false,
  isFetchingNextPage: false,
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
    limit: 5,
  })

  const {data, refetch, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage} =
    useInfiniteQuery(
      `${QUERIES.ORDER_LIST}-${JSON.stringify({
        ...request,
        filter: {
          ...request.filter,
          outlet_guid: outlet?.outlet_guid,
          set_outlet_guid: Boolean(outlet),
        },
      })}`,
      ({
        pageParam = {
          ...request,
          filter: {
            ...request.filter,
            outlet_guid: outlet?.outlet_guid,
            set_outlet_guid: Boolean(outlet),
          },
        },
      }) => {
        return getBookingOrders({
          ...pageParam,
        })
      },
      {
        cacheTime: 0,
        enabled: Boolean(outlet),
        keepPreviousData: false,
        refetchOnWindowFocus: false,
        getNextPageParam: (nextPage) => {
          if ((nextPage.response?.total_page || 0) > (nextPage.response?.current_page || 0)) {
            return {
              ...request,
              filter: {
                ...request.filter,
                outlet_guid: outlet?.outlet_guid,
                set_outlet_guid: Boolean(outlet),
              },
              page: (nextPage.response?.current_page || 1) + 1,
            }
          }
          return undefined
        },
      }
    )
  return (
    <UnAssignedOrderContext.Provider
      value={{
        data,
        refetch,
        isLoading,
        fetchNextPage,
        hasNextPage: hasNextPage || false,
        isFetchingNextPage,
      }}
    >
      {children}
    </UnAssignedOrderContext.Provider>
  )
}

const useUnassignedOrder = () => useContext(UnAssignedOrderContext)

export {UnAssignedOrderProvider, useUnassignedOrder}
