import {initialFilterProductByVariant} from '@/app/modules/product-price/core/_models'
import {MenuComponent} from '@/_metronic/assets/ts/components'
import {KTIcon} from '@/_metronic/helpers'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import {useEffect, useState} from 'react'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {useQueryResponse} from '../../../core/QueryResponseProvider'
import {FilterDropdownCategory} from './FilterDropdownCategory'

const ProductPriceListFilter = () => {
  const {updateState, filterValue, setFilterValue} = useQueryRequest()
  const {isLoading} = useQueryResponse()
  const [category, setCategory] = useState<any>(undefined)
  const [keyword, setKeyword] = useState<string>('')

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    // updateState({filter: undefined, ...initialQueryState})
    setFilterValue(initialFilterProductByVariant.filter!)
    setCategory(undefined)
  }

  const filterData = () => {
    // updateState({
    //   filter: {role, last_login: lastLogin},
    //   ...initialQueryState,
    // })
    setFilterValue({
      ...filterValue,
      category_id: category?.value,
      set_category_id: Boolean(category?.value),
      name: keyword,
      set_name: Boolean(keyword),
    })
  }

  return (
    <>
      {/* begin::Filter Button */}
      <button
        disabled={isLoading}
        type='button'
        className='btn btn-light-primary me-3'
        data-kt-menu-trigger='click'
        data-kt-menu-placement='bottom-end'
      >
        <KTIcon iconName='filter' className='fs-2' />
        Filter
      </button>
      {/* end::Filter Button */}
      {/* begin::SubMenu */}
      <div className='menu menu-sub menu-sub-dropdown w-300px w-md-325px' data-kt-menu='true'>
        {/* begin::Header */}
        <div className='px-7 py-5'>
          <div className='fs-5 text-dark fw-bolder'>Filter Options</div>
        </div>
        {/* end::Header */}

        {/* begin::Separator */}
        <div className='separator border-gray-200'></div>
        {/* end::Separator */}

        {/* begin::Content */}
        <div className='px-7 py-5' data-kt-user-table-filter='form'>
          <PropagateWrapper>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Category:</label>
              <FilterDropdownCategory
                currentValue={category}
                onValueChange={(newValue) => {
                  setCategory(newValue)
                }}
              />
            </div>

            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Product:</label>
              {/* <FilterDropdownProduct onValueChange={() => {}} /> */}
              <input
                className='form-control form-control-solid'
                value={keyword}
                onChange={(e) => {
                  setKeyword(e.target.value)
                }}
              />
            </div>
          </PropagateWrapper>

          {/* begin::Actions */}
          <div className='d-flex justify-content-end'>
            <button
              type='button'
              disabled={isLoading}
              onClick={resetData}
              className='btn btn-light btn-active-light-primary fw-bold me-2 px-6'
              data-kt-menu-dismiss='true'
              data-kt-user-table-filter='reset'
            >
              Reset
            </button>
            <button
              disabled={isLoading}
              type='button'
              onClick={filterData}
              className='btn btn-primary fw-bold px-6'
              data-kt-menu-dismiss='true'
              data-kt-user-table-filter='filter'
            >
              Apply
            </button>
          </div>
          {/* end::Actions */}
        </div>
        {/* end::Content */}
      </div>
      {/* end::SubMenu */}
    </>
  )
}

export {ProductPriceListFilter}
