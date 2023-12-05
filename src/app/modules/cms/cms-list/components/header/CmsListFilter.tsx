import {useEffect, useState} from 'react'
import {MenuComponent} from '../../../../../../_metronic/assets/ts/components'
import {KTIcon} from '../../../../../../_metronic/helpers'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {initialFilter} from '../../../core/_models'
import {initialFilterMasterData} from '@/app/core/master-data/_models'
import {getMasterDataDropdown} from '@/app/core/master-data/_requests'
import {DropdownAsyncSelect} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'

const CmsListFilter = () => {
  const {updateState} = useQueryRequest()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)
  const [categories, setCategories] = useState<any>(null)

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const loadCategory = async (inputValue: any) => {
    try {
      const requestBody = initialFilterMasterData
      requestBody!.filter!.set_value = inputValue !== ''
      requestBody!.filter!.value = inputValue
      requestBody!.filter!.set_category = true
      requestBody!.filter!.category = 'CMS Category'
      const data = await getMasterDataDropdown(requestBody)

      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.value,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const loadTags = async (inputValue?: any) => {
    try {
      const requestBody = initialFilterMasterData
      requestBody!.filter!.set_value = inputValue !== ''
      requestBody!.filter!.value = inputValue
      requestBody!.filter!.set_category = true
      requestBody!.filter!.category = 'CMS Tags'
      const data = await getMasterDataDropdown(requestBody)
      // Transform data to options format expected by react-select
      const options = data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.value,
      }))

      return options
    } catch (error) {
      console.error(error)
      return []
    }
  }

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
              <label className='form-label fs-6 fw-bold'>Title:</label>
              <input
                type='text'
                data-kt-user-table-filter='search'
                className='form-control form-control-solid'
                placeholder='Title'
                value={filterValue?.title}
                onChange={(e: any) =>
                  setFilterValue({
                    ...filterValue,
                    title: e.target.value,
                    set_title: e.target.value !== null,
                  })
                }
              />
            </div>
            {/* end::Input group */}
            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Category:</label>
              <DropdownAsyncSelect
                loadOptions={loadCategory}
                placeholder='Select Category'
                // isValid={!Boolean(errors?.category)}
                // errorMessage={touched?.category ? errors?.category?.toString() : ''}
                isMulti
                value={categories}
                onChange={(newValue: any) => {
                  console.log(newValue)
                  setCategories(newValue)
                  setFilterValue({
                    ...filterValue,
                    category: newValue?.map((x) => x.value),
                    set_category: true,
                  })
                }}
              />
            </div>
            {/* end::Input group */}
            {/* begin::Input group */}
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Tags:</label>
              <DropdownAsyncSelect
                loadOptions={loadTags}
                placeholder='Select Tags'
                // isValid={!Boolean(errors?.category)}
                // errorMessage={touched?.category ? errors?.category?.toString() : ''}
                isMulti
                value={filterValue?.tags}
                onChange={(newValue) =>
                  setFilterValue({
                    ...filterValue,
                    tags: [{...filterValue?.tags, newValue}],
                    set_tags: true,
                  })
                }
              />
            </div>
            <div className='mb-10'>
              <label className='form-label fs-6 fw-bold'>Status:</label>
              <DropdownAsyncSelect
                loadOptions={loadCategory}
                placeholder='Select Status'
                // isValid={!Boolean(errors?.category)}
                // errorMessage={touched?.category ? errors?.category?.toString() : ''}
                isMulti
                value={filterValue?.tags}
                onChange={(newValue) =>
                  setFilterValue({
                    ...filterValue,
                    tags: [{...filterValue?.tags, newValue}],
                    set_tags: true,
                  })
                }
              />
            </div>
          </PropagateWrapper>
          {/* end::Input group */}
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

export {CmsListFilter}
