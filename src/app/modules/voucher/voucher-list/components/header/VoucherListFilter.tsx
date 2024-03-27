import { useEffect, useState } from 'react'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { initialFilter } from '../../../core/_models'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon } from '@/_metronic/helpers'
import { initialFilterVoucherCategory } from '@/app/modules/voucher-category/core/_models'
import { getVoucherCategorys } from '@/app/modules/voucher-category/core/_requests'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { FilterDropdownOutlet } from './FilterDropdownOutlet'

const optionsRedeemStatus = [
  { value: true, label: 'Published' },
  { value: false, label: 'Draft' },
]

const optionsRuleType = [
  { value: 'Transaction', label: 'Transaction' },
  { value: 'Redeem voucher', label: 'Redeem Voucher' },
]

const optionsRedeemType = [
  { value: 'Nominal', label: 'Nominal' },
  { value: 'Percentage', label: 'Percentage' },
]

const VoucherListFilter = () => {
  const { updateState } = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)

  const [selectedStatus, setSelectedStatus] = useState<boolean>()
  const [selectedVoucherCategory, setSelectedVoucherCategory] = useState<any>([])
  const [selectedOutlet, setSelectedOutlet] = useState<any>(null)

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const onChangeSelected = (name: string) => (value) => {
    if (name === 'voucher_category') {
      setSelectedVoucherCategory(value)

      let voucherCategoryList: string[] = []
      if (value) {
        value.forEach((element) => {
          voucherCategoryList.push(element.value)
        })
      }

      setFilterValue({
        ...filterValue,
        set_voucher_category_guid: Boolean(voucherCategoryList.length > 0),
        voucher_category_guid: voucherCategoryList,
      })
    }
  }

  const loadVoucherCategory = async (inputValue: any) => {
    try {
      const requestBody = initialFilterVoucherCategory
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name = inputValue
      const data = await getVoucherCategorys(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const resetData = () => {
    setFilterValue(initialFilter.filter)
    updateState({ filter: initialFilter.filter, page: 1 })
  }

  const filterData = () => {
    updateState({
      filter: {...filterValue, outlet_id: filterValue?.outlet_id?.map((item: { value: any }) => item.value)},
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
              <label className='form-label fs-6 fw-bold'>Voucher Category:</label>
              <DropdownAsyncSelect
                loadOptions={loadVoucherCategory}
                isMulti
                value={selectedVoucherCategory}
                onChange={onChangeSelected('voucher_category')}
                placeholder='All Voucher Category'
              />
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Name:</label>
              <input
                type='text'
                data-kt-user-table-filter='search'
                className='form-control form-control-solid'
                placeholder='Name'
                value={filterValue?.name}
                onChange={(e: any) =>
                  setFilterValue({
                    ...filterValue,
                    name: e.target.value,
                    set_name: e.target.value !== null,
                  })
                }
              />
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Code Voucher:</label>
              <input
                type='text'
                data-kt-user-table-filter='search'
                className='form-control form-control-solid'
                placeholder='Code Voucher'
                value={filterValue?.code_voucher}
                onChange={(e: any) =>
                  setFilterValue({
                    ...filterValue,
                    code_voucher: e.target.value,
                    set_code_voucher: e.target.value !== null,
                  })
                }
              />
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Outlet:</label>
              <FilterDropdownOutlet
                placeholder='All Outlet'
                currentValue={selectedOutlet}
                onValueChange={(newValue) => {
                  setSelectedOutlet(newValue)
                  setFilterValue({
                    ...filterValue,
                    outlet_id: newValue,
                    set_outlet_id: Boolean(newValue),
                  })
                }}
                isDisabled={false}
              />
            </div>
            <div className='mb-10'>
              <label className='form-label'>Status</label>
              <DropdownSelect
                options={optionsRedeemStatus}
                placeholder='Status'
                value={selectedStatus != null ? { label: filterValue?.status ? 'Published' : 'Draft', value: filterValue?.status } : null}
                onChange={(e: any) => {
                  setSelectedStatus(e?.value)
                  setFilterValue({ ...filterValue, status: e?.value, set_status: e?.value != null })
                }
                }
                isClearable
              />
            </div>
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

export { VoucherListFilter }

