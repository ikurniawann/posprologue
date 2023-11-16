import {useEffect, useState} from 'react'
import {MenuComponent} from '@/_metronic/assets/ts/components'
import {KTIcon} from '@/_metronic/helpers'
import {useQueryRequest} from '../../../core/QueryRequestProvider'
import {useQueryResponse} from '../../../core/QueryResponseProvider'
import {initialFilter} from '../../../core/_models'
import {getRawMaterials} from '../../../core/_requests'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {getRawMaterialCategories} from '@/app/modules/raw-material-category/core/_requests'
import Select, {components} from 'react-select'
import clsx from 'clsx'

const RawMaterialListFilter = ({searchName, onSearchNameChange}) => {
  const {updateState} = useQueryRequest()
  const {isLoading} = useQueryResponse()
  const [filterValue, setFilterValue] = useState(initialFilter.filter)
  const [smallUnits, setSmallUnits] = useState<any>([])
  const [largeUnits, setLargeUnits] = useState<any>([])
  const [categories, setCategories] = useState<any>([])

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

  const loadData = async (initialFilter, setUnits, labelProperty) => {
    try {
      const response = await getRawMaterials(initialFilter)
      const responseData = response.response && response.response.data

      if (responseData) {
        const labelSet = new Set()

        const options = responseData
          .map((item) => {
            if (!labelSet.has(item[labelProperty])) {
              labelSet.add(item[labelProperty])
              return {
                value: item[`${labelProperty}_id`],
                label: item[labelProperty],
              }
            }
            return null
          })
          .filter(Boolean)

        setUnits(options)
      } else {
        setUnits([])
      }
    } catch (error) {
      console.error(error)
      setUnits([])
    }
  }

  const fetchCategories = async () => {
    const response = await getRawMaterialCategories({
      filter: {
        set_code_category: false,
        code_category: '',
        set_name: false,
        name: '',
        set_description: true,
        description: '',
      },
      limit: 100000,
      page: 1,
      order: 'created_at',
      sort: 'DESC',
    })

    const result =
      response.response?.data &&
      response.response?.data.map((item) => ({label: item.name, value: item.guid}))
    setCategories(result)
  }

  useEffect(() => {
    loadData(initialFilter, setSmallUnits, 'small_unit_name')
    loadData(initialFilter, setLargeUnits, 'large_unit_name')
    fetchCategories()
  }, [])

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
        data-kt-menu-static='true'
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

          {/* begin::Select group */}
          <div className='mb-10'>
            <label className='form-label fs-6 fw-bold'>Small Unit:</label>
            <select
              className='form-select form-select-solid fw-bolder'
              data-kt-select2='true'
              data-placeholder='Select option'
              data-allow-clear='true'
              data-kt-user-table-filter='two-step'
              data-hide-search='true'
              onChange={(e) =>
                setFilterValue({...filterValue, small_unit: e.target.value, set_small_unit: true})
              }
              value={filterValue?.small_unit}
            >
              <option value=''>All</option>
              {smallUnits &&
                smallUnits.map((item) => <option value={item.label}>{item.label}</option>)}
            </select>
          </div>
          {/* end::Select group */}

          {/* begin::Select group */}
          <div className='mb-10'>
            <label className='form-label fs-6 fw-bold'>Large Unit:</label>
            <select
              className='form-select form-select-solid fw-bolder'
              data-kt-select2='true'
              data-placeholder='Select option'
              data-allow-clear='true'
              data-kt-user-table-filter='two-step'
              data-hide-search='true'
              onChange={(e) =>
                setFilterValue({...filterValue, large_unit: e.target.value, set_large_unit: true})
              }
              value={filterValue?.large_unit}
            >
              <option value=''>All</option>
              {largeUnits &&
                largeUnits.map((item) => <option value={item.label}>{item.label}</option>)}
            </select>
          </div>
          {/* end::Select group */}

          <div className='mb-10'>
            <label className='form-label fs-6 fw-bold'>Categories:</label>
            <Select
              styles={{
                control: (provided) => ({
                  ...provided,
                  border: 'none',
                }),
              }}
              components={{
                IndicatorSeparator: null,
                DropdownIndicator: null,
                Control: (props) => (
                  <components.Control
                    {...props}
                    className={clsx(
                      props.className,
                      'form-select form-select-solid py-2 px-1 border-0'
                    )}
                  />
                ),
                Placeholder: (props) => (
                  <components.Placeholder {...props} className={clsx(props.className)} />
                ),
                SelectContainer: (props) => (
                  <components.SelectContainer
                    {...props}
                    className={clsx(props.className, 'border-0')}
                  />
                ),
                Input: (props) => <components.Input {...props} />,
              }}
              placeholder='Select Categories'
              options={categories}
              isMulti
              value={categories.filter(
                (category) =>
                  filterValue &&
                  filterValue.category_id &&
                  filterValue.category_id.includes(category.value)
              )}
              onChange={(selectedOptions) => {
                const selectedValues = selectedOptions.map((option) => option.value)

                setFilterValue({
                  ...filterValue,
                  set_category_id: selectedValues.length > 0,
                  category_id: selectedValues,
                })
              }}
            />
          </div>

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

export {RawMaterialListFilter}
