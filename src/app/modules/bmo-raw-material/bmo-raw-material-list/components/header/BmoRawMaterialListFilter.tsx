import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon } from '@/_metronic/helpers'
import { useEffect, useState } from 'react'
// import {useQueryRequest} from '../../../core/QueryRequestProvider'
// import {useQueryResponse} from '../../../core/QueryResponseProvider'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { initialFilter } from '../../../core/_models'
import moment, { Moment } from 'moment'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import clsx from 'clsx'
import { priorities, statuses } from '../../../core/_dummy'
import { useRawMaterialBomRequest } from '../../../core/_store'

const BmoRawMaterialListFilter = () => {
  const { state, updateState } = useRawMaterialBomRequest()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)
  // const {isLoading} = useQueryResponse()
  const [startDate, setStartDate] = useState<Moment | null>(moment().startOf('month'))
  const [endDate, setEndDate] = useState<Moment | null>(moment().endOf('month'))

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setFilterValue(initialFilter.filter)
    updateState({ ...state, filter: initialFilter.filter, page: 1 })
  }

  const filterData = () => {
    updateState({
      ...state,
      filter: filterValue,
      page: 1,
    })
  }

  return (
    <>
      {/* begin::Filter Button */}
      <button
        // disabled={isLoading}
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
      <div
        className='menu menu-sub menu-sub-dropdown w-300px w-md-325px w-lg-650px'
        data-kt-menu='true'
      >
        {/* begin::Header */}
        <div className='px-7 py-5'>
          <div className='fs-5 text-dark fw-bolder'>Filter Options</div>
        </div>
        {/* end::Header */}

        {/* begin::Separator */}
        <div className='separator border-gray-200'></div>
        {/* end::Separator */}

        {/* begin::Content */}
        <div className='px-7 py-5 row' data-kt-user-table-filter='form'>
          <div className='mb-10 col-12'>
            <label className='form-label fs-6 fw-bold'>SKU:</label>
            <input
              type='text'
              className='form-control form-control-solid'
              placeholder='SKU '
              value={filterValue?.raw_material_sku}
              onChange={(e) =>
                setFilterValue({
                  ...state,
                  raw_material_sku: e.target.value,
                  set_raw_material_sku: Boolean(e.target.value),
                })
              }
            />
          </div>

          {/* begin::Actions */}
          <div className='d-flex justify-content-end'>
            <button
              type='button'
              // disabled={isLoading}
              onClick={resetData}
              className='btn btn-light btn-active-light-primary fw-bold me-2 px-6'
              data-kt-menu-dismiss='true'
              data-kt-user-table-filter='reset'
            >
              Reset
            </button>
            <button
              // disabled={isLoading}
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

export { BmoRawMaterialListFilter }
