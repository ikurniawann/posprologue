import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon } from '@/_metronic/helpers'
import { useEffect, useState } from 'react'
// import {useQueryRequest} from '../../../core/QueryRequestProvider'
// import {useQueryResponse} from '../../../core/QueryResponseProvider'
// import {initialFilter} from '../../../core/_models'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { useQueryResponse } from '../../../core/QueryResponseProvider'
import { initialFilter } from '../../../core/_models'

const TransferListFilter = () => {
  const {updateState, state} = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)
  const {isLoading} = useQueryResponse()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setFilterValue(initialFilter.filter)
    updateState({filter: initialFilter.filter})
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
      className='btn btn-light-primary me-3'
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
        <div className='mb-10'>
          <label className='form-label fs-6 fw-bold'>Transfer Number:</label>
          <input
            type='text'
            id='supplier_name'
            className='form-control form-control-solid'
            placeholder='Transfer Number'
            value={filterValue?.transfer_number}
            onChange={(e) =>
              setFilterValue({
                ...filterValue,
                transfer_number: e.target.value,
                set_transfer_number: Boolean(e.target.value),
              })
            }
          />
        </div>

        <div className='mb-10'>
          <label className='form-label fs-6 fw-bold'>Outlet Request:</label>
          <input
            type='text'
            id='outlet_request'
            className='form-control form-control-solid'
            placeholder='Outlet Request'
            value={filterValue?.transfer_number}
            onChange={(e) =>
              setFilterValue({
                ...filterValue,
                transfer_number: e.target.value,
                set_transfer_number: Boolean(e.target.value),
              })
            }
          />
        </div>

        <div className='mb-10'>
          <label className='form-label fs-6 fw-bold'>Request Date:</label>
          <input
            type='text'
            id='request_date'
            className='form-control form-control-solid'
            placeholder='Request Date'
            value={filterValue?.transfer_number}
            onChange={(e) =>
              setFilterValue({
                ...filterValue,
                transfer_number: e.target.value,
                set_transfer_number: Boolean(e.target.value),
              })
            }
          />
        </div>

        <div className='mb-10'>
          <label className='form-label fs-6 fw-bold'>Outlet Source:</label>
          <input
            type='text'
            id='outlet_source'
            className='form-control form-control-solid'
            placeholder='Outlet Source'
            value={filterValue?.transfer_number}
            onChange={(e) =>
              setFilterValue({
                ...filterValue,
                transfer_number: e.target.value,
                set_transfer_number: Boolean(e.target.value),
              })
            }
          />
        </div>

        <div className='mb-10'>
          <label className='form-label fs-6 fw-bold'>Transfer Date:</label>
          <input
            type='text'
            id='transfer_date'
            className='form-control form-control-solid'
            placeholder='Transfer Date'
            value={filterValue?.transfer_number}
            onChange={(e) =>
              setFilterValue({
                ...filterValue,
                transfer_number: e.target.value,
                set_transfer_number: Boolean(e.target.value),
              })
            }
          />
        </div>

        <div className='mb-10'>
          <label className='form-label fs-6 fw-bold'>Status:</label>
          <input
            type='text'
            id='status'
            className='form-control form-control-solid'
            placeholder='Status'
            value={filterValue?.transfer_number}
            onChange={(e) =>
              setFilterValue({
                ...filterValue,
                transfer_number: e.target.value,
                set_transfer_number: Boolean(e.target.value),
              })
            }
          />
        </div>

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
      </div>
    </div>
  </>
  )
}

export { TransferListFilter }

