// import { useMemo } from 'react'
// import { useTable,  } from 'react-table'
// import { usersColumns } from '../../../user-management/users-list/table/columns/_columns'
import {KTCardBody} from '../../../../../_metronic/helpers'
import {dummyCategoryProduct} from '../_dummy'
import {CustomRow} from '../../category-list/row/CustomRow'
import {TabProduct} from '../../tab/TabProduct'
import { useMemo } from 'react'
import { useQueryResponseData } from '../../category-list/core/CategoryProductQueryResponseProvider'
import { useQueryRequest } from '../core/QueryRequestProvider'

const ProductGrid = () => {
  const productCategories = useQueryResponseData()
  const { state } = useQueryRequest()
  const data = useMemo(() => productCategories, [productCategories])
 
  return (
    <KTCardBody className='py-4'>
      <div className='card card-flush card-p-0 bg-transparent border-0'>
        <div className='card-body'>
          <ul className='nav nav-pills d-flex nav-pills-custom gap-3 mb-6'>
            {data.map((item, index) => (
              <CustomRow key={index} row={item} index={index} />
            ))}
          </ul>
          <div className='tab-content'>
            {data.map((item, index) => {

              if(item.id === state.filter?.category_id)
              return (
                <TabProduct key={index} row={item} index={index} />
              )

              return null
            })}
          </div>
        </div>
      </div>
    </KTCardBody>
  )
}

export {ProductGrid}
