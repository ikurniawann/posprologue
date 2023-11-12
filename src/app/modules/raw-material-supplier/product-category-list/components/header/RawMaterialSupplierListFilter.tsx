import {MenuComponent} from '@/_metronic/assets/ts/components'
import {KTIcon} from '@/_metronic/helpers'
import {useEffect, useState} from 'react'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {useQueryResponse} from '../../../core/QueryResponseProvider'
import {initialFilter} from '../../../core/_models'

const RawMaterialSupplierListFilter = () => {
  const {updateState} = useQueryRequest()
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

        <div className='px-7 py-5' data-kt-user-table-filter='form'>
          {/* begin::Input group */}
          <div className='mb-10'>
            <label className='form-label fs-6 fw-bold'>Supplier Name:</label>
            <input
              type='text'
              id='supplier_name'
              className='form-control form-control-solid'
              placeholder='Supplier name'
              value={filterValue?.code_category}
              onChange={(e) =>
                setFilterValue({
                  ...filterValue,
                  code_category: e.target.value,
                  set_code_category: Boolean(e.target.value),
                })
              }
            />
          </div>

          <div className='mb-10'>
            <label className='form-label fs-6 fw-bold'>Address:</label>
            <input
              type='text'
              id='address'
              className='form-control form-control-solid'
              placeholder='Address'
              value={filterValue?.address}
              onChange={(e) =>
                setFilterValue({
                  ...filterValue,
                  address: e.target.value,
                  // set_description: Boolean(e.target.value),
                })
              }
            />
          </div>

          <div className='mb-10'>
            <label className='form-label fs-6 fw-bold'>Email:</label>
            <input
              type='text'
              id='email'
              className='form-control form-control-solid'
              placeholder='Email'
              value={filterValue?.description}
              onChange={(e) =>
                setFilterValue({
                  ...filterValue,
                  description: e.target.value,
                  set_description: Boolean(e.target.value),
                })
              }
            />
          </div>

          <div className='mb-10'>
            <label className='form-label fs-6 fw-bold'>Phone Number:</label>
            <input
              type='text'
              id='phone_number'
              className='form-control form-control-solid'
              placeholder='Phone number'
              value={filterValue?.phone_number}
              onChange={(e) =>
                setFilterValue({
                  ...filterValue,
                  phone_number: e.target.value,
                  set_description: Boolean(e.target.value),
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

export {RawMaterialSupplierListFilter}
