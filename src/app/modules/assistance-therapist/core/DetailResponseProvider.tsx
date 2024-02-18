import {isNotEmpty, QUERIES, WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext} from 'react'
import {useQuery} from 'react-query'
import {useAuth} from '../../auth'
import {initialFilterMappingOutletPic, OutletData} from './_models'
import {getMappingOutletPic} from './_requests'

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
  const {currentUser, token} = useAuth()
  const enabledQuery: boolean = isNotEmpty(currentUser?.detail_data?.guid)

  const {
    isFetching,
    refetch,
    data: response,
  } = useQuery(
    `${QUERIES.MAPPING_OUTLET_PIC_LIST}-guid-${currentUser?.detail_data?.guid}`,
    () => {
      // const body = initialFilterMappingOutletPic
      // body!.filter!.set_employee_guid = Boolean(currentUser?.detail_data?.guid)
      // body!.filter!.employee_guid = currentUser?.detail_data?.guid
      return getMappingOutletPic({
        ...initialFilterMappingOutletPic,
        filter: {
          ...initialFilterMappingOutletPic.filter,
          // set_employee_guid: Boolean(
          //   currentUser?.detail_data?.job?.job_id === 'b59e8f98-c046-4d69-8afc-8dc3d8cbb265'
          // ),
          // employee_guid:
          //   currentUser?.detail_data?.job?.job_id === 'b59e8f98-c046-4d69-8afc-8dc3d8cbb265'
          //     ? currentUser?.detail_data?.guid
          //       ? currentUser?.detail_data?.guid
          //       : ''
          //     : '',
          set_employee_guid: true,
          employee_guid: currentUser?.detail_data?.guid
          ? currentUser?.detail_data?.guid
          : '',
        },
      })
    },
    {
      cacheTime: 0,
      enabled: true,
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

export {DetailResponseProvider, useDetailResponse}
