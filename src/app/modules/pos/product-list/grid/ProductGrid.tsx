// import { useMemo } from 'react'
// import { useTable,  } from 'react-table'
// import { usersColumns } from '../../../user-management/users-list/table/columns/_columns'
import {KTCardBody} from '../../../../../_metronic/helpers'
import {CustomRow} from '../../category-list/row/CustomRow'
import {TabProduct} from '../../tab/TabProduct'
import {useMemo} from 'react'
import {useQueryResponseData} from '../../category-list/core/CategoryProductQueryResponseProvider'
import {useQueryRequest} from '../core/QueryRequestProvider'
import { allCategory } from '../../category-list/core/_models'

const ProductGrid = () => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const productCategories = [allCategory, ...useQueryResponseData()]
  const {state} = useQueryRequest()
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
          {/* <div className='tab-content'> */}
          <TabProduct />
          {/* </div> */}
        </div>
      </div>
    </KTCardBody>
  )
}

export {ProductGrid}
