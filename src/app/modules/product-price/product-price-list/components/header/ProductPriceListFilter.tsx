import {useEffect, useState} from 'react'
import {MenuComponent} from '@/_metronic/assets/ts/components'
import {initialQueryState, KTIcon} from '@/_metronic/helpers'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {useQueryResponse} from '../../../core/QueryResponseProvider'
import Select, {components} from 'react-select'
import clsx from 'clsx'
import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {FilterDropdownCategory} from './FilterDropdownCategory'
import {useLocation} from 'react-router-dom'
import {initialFilter, initialFilterProductByVariant} from '../../../core/_models'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'

const ProductPriceListFilter = () => {
  const location = useLocation()
  const {updateState} = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilterProductByVariant.filter)
  const {isLoading} = useQueryResponse()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [location.pathname])

  const resetData = () => {
    setFilterValue(initialFilterProductByVariant.filter)
    updateState({filter: initialFilterProductByVariant.filter})
  }

  const filterData = () => {
    updateState({
      filter: filterValue,
      ...updateState,
    })
  }

  return (
    <>
      <button
        disabled={isLoading}
        type='button'
        className='btn btn-light-primary'
        data-kt-menu-trigger='click'
        data-kt-menu-placement='bottom-end'
      >
        <KTIcon iconName='filter' className='fs-2' />
        Filter
      </button>
      <div className='menu menu-sub menu-sub-dropdown w-300px w-md-325px' data-kt-menu='true'>
        <div className='px-7 py-5'>
          <div className='fs-5 text-dark fw-bolder'>Filter Options</div>
        </div>

        <div className='separator border-gray-200'></div>

        <div className='px-7 py-5' data-kt-user-table-filter='form'>
          <PropagateWrapper>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Category:</label>
              <FilterDropdownCategory
                onValueChange={(newValue) => {
                  // setFilterValue({...filterValue, cate})
                }}
              />
            </div>

            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Product:</label>
              <input type='text' className='form-control form-control-solid' />
            </div>
          </PropagateWrapper>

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
        </div>
      </div>
    </>
  )
}

export {ProductPriceListFilter}
