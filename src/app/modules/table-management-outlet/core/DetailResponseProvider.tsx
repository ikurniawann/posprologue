import { isNotEmpty, QUERIES, WithChildren } from '@/_metronic/helpers'
import { createContext, FC, useContext } from 'react'
import { useQuery } from 'react-query'
import { useParams } from 'react-router-dom'
import { TableOutlet } from './_models'
import { getTableOutletById } from './_requests'

type DetailResponseContextProps = {
  data?: TableOutlet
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
    `${QUERIES.TABLE_OUTLET_LIST}-detail-${id}`,
    () => {
      return getTableOutletById(id)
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

export { DetailResponseProvider, useDetailResponse }

