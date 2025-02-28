import {MenuComponent} from '@/_metronic/assets/ts/components'
import {KTIcon} from '@/_metronic/helpers'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import {FilterDropdownCategory} from '@/app/modules/product-stock/product-stock-list/components/header/FilterDropdownCategory'
import {useEffect, useState} from 'react'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {useQueryResponse} from '../../../core/QueryResponseProvider'
import {initialFilterTableOutlet} from '../../../core/_models'
import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {initialFilterTableGroup} from '@/app/modules/table-management-group/core/_models'
import {getTableGroup} from '@/app/modules/table-management-group/core/_requests'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'

const optionsStatus = [
  {value: 'active', label: 'Active'},
  {value: 'nonactive', label: 'Non-Active'},
]

const TableManagementOutletListFilter = () => {
  const {updateState} = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilterTableOutlet.filter)
  const [groupValue, setGroupValue] = useState<any>(null)
  const [statusValue, setStatusValue] = useState<any>(null)
  const {isLoading} = useQueryResponse()
  const [statusList] = useState(optionsStatus)

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setFilterValue(initialFilterTableOutlet.filter)
    setGroupValue(null)
    setStatusValue(null)
    updateState({filter: initialFilterTableOutlet.filter, page: 1})
  }

  const filterData = () => {
    updateState({
      filter: filterValue,
      page: 1,
      ...updateState,
    })
  }

  const loadGroupTable = async (inputValue: any, page: number) => {
    try {
      const requestBody = initialFilterTableGroup
      requestBody!.filter!.set_name = inputValue !== ''
      requestBody!.filter!.name_value = inputValue
      requestBody!.limit = 10
      requestBody!.page = page
      const data = await getTableGroup(requestBody)

      // Transform data to options format expected by react-select
      let options =
        data.response?.data?.map((item) => ({
          value: item.guid || '',
          label: item.name || '',
        })) || []

      return {
        options,
        hasMore: options.length > 9 && page < (data?.response?.total_page || 1),
        additional: {
          page: page + 1,
        },
      }
    } catch (error) {
      console.error(error)
      return {
        options: [],
        hasMore: false,
      }
    }
  }

  const loadOptionsGroupTable: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await loadGroupTable(q, page)

    // const filteredProduct = responseOptions.filter(
    //   (itemParent) => !Boolean(itemParent.value === data?.table_group?.guid)
    // )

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
          <PropagateWrapper>
            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Name:</label>
              <input
                type='text'
                id='code'
                className='form-control form-control-solid'
                placeholder='Name'
                value={filterValue?.name_value}
                onChange={(e) =>
                  setFilterValue({
                    ...filterValue,
                    name_value: e.target.value,
                    set_name: Boolean(e.target.value),
                  })
                }
              />
            </div>
            {/* end::Input group */}

            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Group:</label>
              <DropdownSelectAsyncPaginate
                loadOptions={loadOptionsGroupTable}
                placeholder='Select Group'
                value={groupValue}
                onChange={(e: any) => {
                  setGroupValue(e)
                  setFilterValue({
                    ...filterValue,
                    value_table_group_guid: e?.value,
                    set_table_group_guid: Boolean(e?.value),
                  })
                }}
              />
            </div>

            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Status:</label>
              <DropdownSelect
                options={statusList}
                placeholder='Select Status'
                value={statusValue}
                onChange={(e: any) => {
                  setStatusValue(e)
                  setFilterValue({
                    ...filterValue,
                    status_value: e?.value,
                    set_status: Boolean(e?.value),
                  })
                }}
              />
            </div>
            {/* end::Input group */}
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

export {TableManagementOutletListFilter}
