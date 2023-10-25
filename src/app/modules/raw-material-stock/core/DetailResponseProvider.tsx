import {isNotEmpty, QUERIES, WithChildren} from '@/_metronic/helpers'
import {FC, createContext, useContext} from 'react'
import {useQuery} from 'react-query'
import {useParams} from 'react-router-dom'
import {useProductPrice} from './PriceProvider'
import {Product} from './_models'
import {getProductById} from './_requests'

type DetailResponseContextProps = {
  data?: Product
  isFetching: boolean
  refetch: () => void
}

const DetailResponseContext = createContext<DetailResponseContextProps>({
  data: undefined,
  isFetching: false,
  refetch: () => {},
})

const DetailResponseProvider: FC<WithChildren> = ({children}) => {
  const {selectedProduct} = useProductPrice()
  const enabledQuery: boolean = isNotEmpty(selectedProduct?.id)

  const {
    isFetching,
    refetch,
    data: response,
  } = useQuery(
    `${QUERIES.PRODUCT_LIST}-product-${selectedProduct?.id}`,
    () => {
      return getProductById(selectedProduct?.id)
    },
    {
      cacheTime: 0,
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
