// import { useMemo } from 'react'
// import { useTable,  } from 'react-table'
// import { usersColumns } from '../../../user-management/users-list/table/columns/_columns'
import { KTCard, KTCardBody } from '../../../../../_metronic/helpers'
import { CustomRow } from '../../category-list/row/CustomRow'
import { TabProduct } from '../../tab/TabProduct'
import { useEffect, useMemo, useState } from 'react'
import { useQueryResponseData } from '../../category-list/core/CategoryProductQueryResponseProvider'
import { useQueryRequest } from '../core/QueryRequestProvider'
import { ProductCategory, allCategory } from '../../category-list/core/_models'
import { usePaymentContext } from '../../core/PaymentProvider'
import { useQueryRequest as useQueryProductRequest } from '../../product-list/core/QueryRequestProvider'
import { initialFilter } from '../../product-list/core/_models'
import { ProductListHeader } from '../components/header/ProductListHeader'

const ProductGrid = () => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const productCategories = [allCategory, ...useQueryResponseData()]
  const data = useMemo(() => productCategories, [productCategories])
  const { outletSelected } = usePaymentContext()
  const { updateState } = useQueryProductRequest()
  const [selectedCategory, setSelectedCategory] = useState<any>(null)

  function handleClickCategory(category: ProductCategory) {
    updateState({
      filter: {
        ...initialFilter.filter,
        set_category_id: Boolean(category?.id),
        category_id: category?.id,
        outlet_id: outletSelected?.guid ?? '',
        set_outlet_id: Boolean(outletSelected?.guid)
      },
      ...updateState,
    })
  }

  useEffect(() => {

    if (!selectedCategory || !outletSelected) {
      return
    }

    handleClickCategory(selectedCategory)

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory, outletSelected]);

  return (
    <>
      <KTCard>
        <ProductListHeader />
        <KTCardBody className='py-4'>
          <div className='card card-flush card-p-0 bg-transparent border-0'>
            <div className='card-body'>
              <ul className='nav nav-pills d-flex nav-pills-custom gap-3 mb-6'>
                {data.map((item, index) => (
                  <CustomRow
                    key={index}
                    row={item}
                    index={index}
                    handleClickCategory={() => setSelectedCategory(item)} />
                ))}
              </ul>
            </div>
          </div>
        </KTCardBody>
      </KTCard>
      <div className='mt-5'>
        <TabProduct />
      </div>
    </>
  )
}

export { ProductGrid }
