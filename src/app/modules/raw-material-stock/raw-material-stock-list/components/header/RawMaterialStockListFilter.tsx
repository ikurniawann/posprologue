import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon } from '@/_metronic/helpers'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { DropdownSelectAsyncPaginate } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import {
  FilterRawMaterialCategory,
  initialFilter as inititalFilterCategory,
} from '@/app/modules/raw-material-category/core/_models'
import { getRawMaterialCategories } from '@/app/modules/raw-material-category/core/_requests'
import { useEffect, useState } from 'react'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { initialFilter } from '../../../core/_models'

const optionsStockStatus = [
  {value: 'below minimal', label: 'Below Minimal'},
  {value: 'above minimal', label: 'Above Minimal'},
]

const RawMaterialStockListFilter = () => {
  const {updateState, state} = useQueryRequest()
  const [filterValue, setFilterValue] = useState(state.filter)

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    const parsedJsonObject = JSON.parse(localStorage!.getItem('raw_material_stock_filter')!)
    if (parsedJsonObject) {
      initialFilter.filter!.outlet_id = parsedJsonObject?.outlet_id!
    }
    setFilterValue(initialFilter.filter)
    updateState({filter: initialFilter.filter, page: 1})
    localStorage.setItem('raw_material_stock_filter', JSON.stringify(initialFilter.filter))
  }

  const filterData = () => {
    const parsedJsonObject = JSON.parse(localStorage!.getItem('raw_material_stock_filter')!)
    if (parsedJsonObject) {
      filterValue!.outlet_id = parsedJsonObject?.outlet_id!
    }

    if (filterValue?.category_id) {
      filterValue.category_id = filterValue?.category_id.map((item) => item.value)

      filterValue.set_category_id = filterValue.category_id.length > 0
    }

    updateState({
      filter: filterValue,
      page: 1,
      ...updateState,
    })
    localStorage.setItem('raw_material_stock_filter', JSON.stringify(filterValue))
  }

  // const loadCategory = async (inputValue: any) => {
  //   try {
  //     const requestBody = inititalFilterCategory
  //     requestBody!.filter!.set_name = inputValue !== ''
  //     requestBody!.filter!.name = inputValue
  //     const data = await getRawMaterialCategories(requestBody)

  //     // Transform data to options format expected by react-select
  //     const options = data.response?.data?.map((item) => ({
  //       value: item.guid,
  //       label: item.name,
  //     }))

  //     return options
  //   } catch (error) {
  //     console.error(error)
  //     return []
  //   }
  // }

  const loadCategory = async (search: string, page: number) => {
    try {
      const requestBody = {
        filter: {
          ...inititalFilterCategory.filter,
          name: search,
          set_name: search?.length > 0,
        },
        page: page,
        limit: 10,
        sort: 'ASC',
        order: 'name',
      } as BaseRequest<FilterRawMaterialCategory>

      const res = await getRawMaterialCategories(requestBody)

      // Transform data to options format expected by react-select
      const options = res.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      }))

      return {
        options: options ? options : [],
        hasMore: page < (res?.response?.total_page || 0),
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptions: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadCategory(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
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
          <PropagateWrapper>
            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Barcode:</label>
              <input
                type='text'
                data-kt-user-table-filter='search'
                className='form-control form-control-solid'
                placeholder='Barcode'
                value={filterValue?.barcode}
                onChange={(e: any) =>
                  setFilterValue({
                    ...filterValue,
                    barcode: e.target.value,
                    set_barcode: e.target.value !== null,
                  })
                }
              />
            </div>
            {/* end::Input group */}
            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Raw Material Name:</label>
              <input
                type='text'
                data-kt-user-table-filter='search'
                className='form-control form-control-solid'
                placeholder='Raw Material Name'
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
            {/* end::Input group */}
            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Category:</label>
              <DropdownSelectAsyncPaginate
                key={'categories'}
                loadOptions={loadOptions}
                value={
                  (filterValue?.category_id ?? []).length > 0 ? filterValue?.category_id![0] : null
                }
                onChange={(newValue: any) =>
                  setFilterValue({...filterValue, category_id: [newValue], set_category_id: true})
                }
                placeholder='Select Category'
              />
            </div>
            <div className='mb-10'>
              <label className='required form-label'>Stock Status</label>
              <DropdownSelect
                options={optionsStockStatus}
                placeholder='Select Stock Status'
                value={
                  filterValue?.stock_status
                    ? {
                        label: optionsStockStatus.find(
                          (item) => item.value === filterValue?.stock_status
                        )?.label,
                        value: filterValue?.stock_status,
                      }
                    : null
                }
                onChange={(e: any) =>
                  setFilterValue({...filterValue, stock_status: e.value, set_stock_status: true})
                }
              />
            </div>
            {/* end::Input group */}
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

export { RawMaterialStockListFilter }

