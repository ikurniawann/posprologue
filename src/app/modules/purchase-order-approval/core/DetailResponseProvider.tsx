import {isNotEmpty, QUERIES, WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext} from 'react'
import {useQuery} from 'react-query'
import {useParams} from 'react-router-dom'
import {PurchaseOrderApproval} from './_models'
import {getApprovalPurchaseOrderById} from './_requests'

type DetailResponseContextProps = {
  data?: PurchaseOrderApproval
  isFetching: boolean
  refetch: () => void
}

const DetailResponseContext = createContext<DetailResponseContextProps>({
  data: undefined,
  isFetching: false,
  refetch: () => {},
})

const DetailResponseProvider: FC<WithChildren> = ({children}) => {
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)

  const {
    isFetching,
    refetch,
    data: response,
  } = useQuery(
    `${QUERIES.PURCHASE_ORDER_APPROVAL_LIST}-purchase-order-${id}`,
    () => {
      return getApprovalPurchaseOrderById(id!)
    },
    {
      cacheTime: 0,
      keepPreviousData: false,
      enabled: enabledQuery,
      onError: (err) => {
        console.error(err)
      },
    }
  )

  return (
    <DetailResponseContext.Provider value={{data: response?.response?.data, isFetching, refetch}}>
      {children}
    </DetailResponseContext.Provider>
  )
}

const useDetailResponse = () => useContext(DetailResponseContext)

export {DetailResponseProvider, useDetailResponse}
