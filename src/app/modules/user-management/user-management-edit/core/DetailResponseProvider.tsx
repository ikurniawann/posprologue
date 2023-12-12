import {isNotEmpty, QUERIES, WithChildren} from '@/_metronic/helpers'
import {OutletContractDetail} from '@/app/modules/partnership-contract/core/_models'
import {getOutletContractById} from '@/app/modules/partnership-contract/core/_requests'
import {createContext, FC, useContext} from 'react'
import {useQuery} from 'react-query'
import {useParams} from 'react-router-dom'
import {getIamAccess} from '../../user-management-list/core/_requests'
import {IamAccess} from '../../user-management-list/core/_models'

type DetailResponseContextProps = {
  data?: IamAccess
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
    `${QUERIES.IAM_LIST}-outlet-${id}`,
    () => {
      return getIamAccess(id || '')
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
