import { FC, useEffect, useMemo } from 'react'
import { dummyProduct } from '../product-list/_dummy'
import { CustomGrid } from '../product-list/grid/columns/CustomGrid'
import { useQueryResponseData } from '../product-list/core/QueryResponseProvider'
import { useQueryRequest } from '../product-list/core/QueryRequestProvider'
import { useAuth } from '../../auth/core/Auth'

const TabProduct: FC = () => {
  const products = useQueryResponseData()
  const data = useMemo(() => products, [products])
  const { state, updateState } = useQueryRequest()
  const { currentUser } = useAuth()

  // useEffect(() => {
  //   updateState({
  //     filter: {
  //       ...state.filter,
  //       outlet_id: currentUser?.detail_data?.outlet?.outlet_id,
  //       set_outlet_id: true
  //     },
  //     ...updateState,
  //   })
  // }, [])

  return (
    <div className={`tab-pane fade show`}>
      <div className='row'>
        {data.map((item, index) => (
          <CustomGrid key={item.id} index={index} row={item} />
        ))}
      </div>
    </div>
  )
}

export { TabProduct }
