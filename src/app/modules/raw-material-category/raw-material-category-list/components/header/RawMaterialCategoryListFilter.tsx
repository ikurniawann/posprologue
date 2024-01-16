import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon } from '@/_metronic/helpers'
import { useEffect, useState } from 'react'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { useQueryResponse } from '../../../core/QueryResponseProvider'
import { initialFilter } from '../../../core/_models'

const RawMaterialCategoryListFilter = ({searchName, onSearchNameChange}) => {
  const {updateState} = useQueryRequest()
  const {isLoading} = useQueryResponse()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setFilterValue(initialFilter.filter)
    updateState({filter: initialFilter.filter, page: 1})
  }

  const filterData = () => {
    updateState({
      filter: filterValue,
      page: 1,
      ...updateState,
    })
  }

  const handleSearchChange = (e) => {
    const newSearchTerm = e.target.value
    setFilterValue({...filterValue, name: newSearchTerm, set_name: true})
    onSearchNameChange(newSearchTerm) // Call the callback to update the searchName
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
          {/* begin::Input group */}
          <div className='mb-10'>
            <label className='form-label fs-6 fw-bold'>Category Code:</label>
            <input
              type='text'
              className='form-control form-control-solid fw-bolder'
              value={filterValue?.code_category}
              // value={filterValue?.name}
              onChange={(e: any) =>
                setFilterValue({
                  ...filterValue,
                  code_category: e.target.value,
                  set_code_category: true,
                })
              }
            />
          </div>
          {/* end::Input group */}

          {/* begin::Input group */}
          <div className='mb-10'>
            <label className='form-label fs-6 fw-bold'>Name:</label>
            <input
              type='text'
              className='form-control form-control-solid fw-bolder'
              value={searchName}
              // value={filterValue?.name}
              onChange={handleSearchChange}
            />
          </div>
          {/* end::Input group */}

          {/* begin::Input group */}
          <div className='mb-10'>
            <label className='form-label fs-6 fw-bold'>Description:</label>
            <input
              type='text'
              className='form-control form-control-solid fw-bolder'
              value={filterValue?.description}
              onChange={(e: any) =>
                setFilterValue({...filterValue, description: e.target.value, set_description: true})
              }
            />
          </div>
          {/* end::Input group */}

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

export { RawMaterialCategoryListFilter }

