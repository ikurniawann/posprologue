import { isNotEmpty, QUERIES, WithChildren } from '@/_metronic/helpers'
import { createContext, FC, useContext } from 'react'
import { useQuery } from 'react-query'
import { useAuth } from '@/app/modules/auth'
import { initialFilterMappingOutletPic, OutletData } from '@/app/modules/assistance-therapist/core/_models'
import { getMappingOutletPic } from '@/app/modules/assistance-therapist/core/_requests'

type DetailResponseContextProps = {
  data?: OutletData[]
  isFetching: boolean
  refetch: () => void
}

const DetailResponseContext = createContext<DetailResponseContextProps>({
  data: undefined,
  isFetching: false,
  refetch: () => {},
})

const DetailResponseProvider: FC<WithChildren> = ({children}) => {
  const {currentUser} = useAuth()
  const enabledQuery: boolean = isNotEmpty(currentUser?.detail_data?.guid)

  const {
    isFetching,
    refetch,
    data: response,
  } = useQuery(
    `${QUERIES.MAPPING_OUTLET_PIC_LIST}-guid-${currentUser?.detail_data?.guid}`,
    () => {
      const body = initialFilterMappingOutletPic
      body!.filter!.set_employee_guid = Boolean(currentUser?.detail_data?.guid)
      body!.filter!.employee_guid = currentUser?.detail_data?.guid
      return getMappingOutletPic(body)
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
    <DetailResponseContext.Provider
      value={{
        data: response?.response?.data ? response?.response?.data[0].outlet_data : [],
        isFetching,
        refetch,
      }}
    >
      {children}
    </DetailResponseContext.Provider>
  )
}

const useDetailResponse = () => useContext(DetailResponseContext)

export { DetailResponseProvider, useDetailResponse }

