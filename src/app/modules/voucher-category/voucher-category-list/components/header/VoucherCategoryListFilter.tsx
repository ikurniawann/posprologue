import { useEffect, useState } from 'react'
import { MenuComponent } from '../../../../../../_metronic/assets/ts/components'
import { KTIcon } from '../../../../../../_metronic/helpers'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { initialFilterVoucherCategory } from '../../../core/_models'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'

const optionsMembershipStatus = [
  { value: 'Active', label: 'Active' },
  { value: 'Non Active', label: 'Non Active' },
]

const VoucherCategoryListFilter = () => {
  const { updateState } = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilterVoucherCategory.filter)

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setFilterValue(initialFilterVoucherCategory.filter)
    updateState({ filter: initialFilterVoucherCategory.filter, page: 1 })
  }

  const filterData = () => {
    updateState({
      filter: filterValue,
      page: 1,
      ...updateState,
    })
  }

  return (
    <>
      {/* begin::Filter Button */}
      <button
        // disabled={isLoading}
        type='button'
        className='btn btn-light-primary'
        data-kt-menu-trigger='click'
        data-kt-menu-placement='bottom-end'
      >
        <KTIcon iconName='filter' className='fs-2' />
        Filter
      </button>
      {/* end::Filter Button */}
      {/* begin::SubMenu */}
      <div
        className='menu menu-sub menu-sub-dropdown w-300px w-md-325px scroll h-500px'
        data-kt-menu='true'
      >
        {/* begin::Header */}
        <div className='px-7 py-5'>
          <div className='fs-5 text-dark fw-bolder'>Advanced Filter</div>
        </div>
        {/* end::Header */}

        {/* begin::Separator */}
        <div className='separator border-gray-200'></div>
        {/* end::Separator */}

        {/* begin::Content */}
        <div className='px-7 py-5' data-kt-user-table-filter='form'>
          {/* begin::Input group */}
          <PropagateWrapper>
            <div className='mb-10'>
              <label className='required form-label'>Status</label>
              <DropdownSelect
                options={optionsMembershipStatus}
                placeholder='Status'
              // value={values.membership_status ? { label: values.membership_status, value: values.membership_status } : null}
              // onChange={(e: any) => setValues({ ...values, membership_status: e.label })}
              />
            </div>
            {/* <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Name:</label>
              <input
                type='text'
                data-kt-user-table-filter='search'
                className='form-control form-control-solid'
                placeholder='Full Name'
                value={filterValue?.full_name}
                onChange={(e: any) =>
                  setFilterValue({
                    ...filterValue,
                    full_name: e.target.value,
                    set_full_name: e.target.value !== null,
                  })
                }
              />
            </div> */}
          </PropagateWrapper>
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

export { VoucherCategoryListFilter }

