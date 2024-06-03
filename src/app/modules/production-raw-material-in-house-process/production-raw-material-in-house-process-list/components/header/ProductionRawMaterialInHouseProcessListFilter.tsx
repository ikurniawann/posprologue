import {MenuComponent} from '@/_metronic/assets/ts/components'
import {KTIcon} from '@/_metronic/helpers'
import {useEffect, useState} from 'react'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {initialFilter} from '../../../core/_models'
import moment, {Moment} from 'moment'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import clsx from 'clsx'
import {useProductionRawMaterialInHouseProcessRequest} from '../../../core/_store'
import {initialFilterOutlet, initialFilterSupplier} from '@/app/modules/outlet/core/_models'
import {getOutletDropdown} from '@/app/core/master-data/outlet/_requests'
import {getSupplierDropdown} from '@/app/core/master-data/supplier/_requests'
import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'

const statuses = ['in process', 'partial', 'finished']

const ProductionRawMaterialInHouseProcessListFilter = () => {
  const [filterValue, setFilterValue] = useState(initialFilter.filter)
  const [startDate, setStartDate] = useState<Moment | null>(moment().startOf('month'))
  const [endDate, setEndDate] = useState<Moment | null>(moment().endOf('month'))
  const [startDueDate, setStartDueDate] = useState<Moment | null>(moment().startOf('month'))
  const [endDueDate, setEndDueDate] = useState<Moment | null>(moment().endOf('month'))

  const {state, updateState} = useProductionRawMaterialInHouseProcessRequest()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setFilterValue(initialFilter.filter)
    updateState(initialFilter)
  }

  const filterData = () => {
    updateState({
      ...state,
      filter: {
        ...filterValue,
        production_raw_material_in_house_process_id:
          (filterValue?.production_raw_material_in_house_process_id as any)?.value || '',
        set_production_raw_material_in_house_process_id: Boolean(
          (filterValue?.production_raw_material_in_house_process_id as any)?.value
        ),
        set_production_raw_material_in_house_id: Boolean(
          (filterValue?.production_raw_material_in_house_id as any)?.value
        ),
        production_raw_material_in_house_id:
          (filterValue?.production_raw_material_in_house_id as any)?.value || '',
        set_outlet_id: Boolean(filterValue?.outlet_id),
        outlet_id: (filterValue?.outlet_id as any)?.value || '',
        set_supplier_id: Boolean(filterValue?.supplier_id),
        supplier_id: (filterValue?.supplier_id as any)?.value || '',
        set_pic_processing_id: Boolean(filterValue?.pic_processing_id),
        pic_processing_id: filterValue?.pic_processing_id || '',
        set_status_process: (filterValue?.status_process as any)?.value ? true : false,
        status_process: (filterValue?.status_process as any)?.value || 'in prosess',
        set_remarks: Boolean(filterValue?.remarks),
        remarks: filterValue?.remarks || '',
      },
      page: 1,
    })
  }

  const loadOutlet: any = async (inputValue: any, _, {page}: any) => {
    try {
      const requestBody: typeof initialFilterOutlet = {
        ...initialFilterOutlet,
        filter: {
          ...initialFilterOutlet.filter,
          set_name: Boolean(inputValue),
          name: inputValue,
        },
        limit: 10,
        page,
      }

      const data = await getOutletDropdown(requestBody)

      const options =
        data.response?.data?.map((item) => ({
          value: item.guid,
          label: item.name,
        })) || []

      return {options, hasMore: page < (data?.response?.total_page || 0)}
    } catch (error) {
      console.error(error)
      return []
    }
  }

  const loadSupplier: any = async (inputValue: any, _, {page}: any) => {
    try {
      const requestBody: typeof initialFilterSupplier = {
        ...initialFilterSupplier,
        filter: {
          ...initialFilterSupplier.filter,
          set_name: Boolean(inputValue),
          name: inputValue,
        },
        limit: 10,
        page,
      }

      const data = await getSupplierDropdown(requestBody)

      const options =
        data.response?.data?.map((item) => ({
          value: item.guid,
          label: item.name,
        })) || []

      return {options, hasMore: page < (data?.response?.total_page || 0)}
    } catch (error) {
      console.error(error)
      return []
    }
  }

  return (
    <>
      {/* begin::Filter Button */}
      <button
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
        <PropagateWrapper>
          <div className='px-7 py-5 row' data-kt-user-table-filter='form'>
            <div className='mb-10 col-12 col-lg-6'>
              <label className='form-label fs-6 fw-bold'>Outlet:</label>
              <DropdownSelectAsyncPaginate
                placeholder='Select Outlet'
                loadOptions={loadOutlet}
                value={filterValue?.outlet_id}
                onChange={(value: any) =>
                  setFilterValue({
                    ...filterValue,
                    outlet_id: value,
                    set_outlet_id: Boolean(value?.value),
                  })
                }
                isClearable
              />
            </div>

            <div className='mb-10 col-12 col-lg-6'>
              <label className='form-label fs-6 fw-bold'>Supplier:</label>
              <DropdownSelectAsyncPaginate
                placeholder='Select Supplier'
                loadOptions={loadSupplier}
                value={filterValue?.supplier_id}
                onChange={(value: any) =>
                  setFilterValue({
                    ...filterValue,
                    supplier_id: value,
                    set_supplier_id: Boolean(value?.value),
                  })
                }
                isClearable
              />
            </div>

            <div className='mb-10 col-12 col-lg-6'>
              <label className='form-label fs-6 fw-bold'>Process Number:</label>
              <input
                type='text'
                className='form-control form-control-solid'
                placeholder='ID Process'
                value={filterValue?.production_raw_material_in_house_process_id}
                onChange={(e) =>
                  setFilterValue({
                    ...filterValue,
                    production_raw_material_in_house_process_id: e.target.value,
                    set_production_raw_material_in_house_process_id: Boolean(e.target.value),
                  })
                }
              />
            </div>

            <div className='mb-10 col-12 col-lg-6'>
              <label className='form-label fs-6 fw-bold'>Production Number:</label>
              <input
                type='text'
                className='form-control form-control-solid'
                placeholder='ID Process'
                value={filterValue?.production_raw_material_in_house_id}
                onChange={(e) =>
                  setFilterValue({
                    ...filterValue,
                    production_raw_material_in_house_id: e.target.value,
                    set_production_raw_material_in_house_id: Boolean(e.target.value),
                  })
                }
              />
            </div>

            <div className='col-12 col-lg-6 mb-10'>
              <label className='form-label fs-6 fw-bold'>Process Date:</label>
              <div className='d-flex align-items-center position-relative w-100'>
                <DateRangePicker
                  initialSettings={{
                    startDate: startDate
                      ? startDate.format('MM/DD/yyyy')
                      : moment().format('MM/DD/yyyy'),
                    endDate: endDate ? endDate.format('MM/DD/yyyy') : moment().format('MM/DD/yyyy'),
                    ranges: {
                      Today: [moment().toDate(), moment().toDate()],
                      Yesterday: [
                        moment().subtract(1, 'days').toDate(),
                        moment().subtract(1, 'days').toDate(),
                      ],
                      'Last 7 Days': [moment().subtract(6, 'days').toDate(), moment().toDate()],
                      'Last 30 Days': [moment().subtract(29, 'days').toDate(), moment().toDate()],
                      'This Month': [
                        moment().startOf('month').toDate(),
                        moment().endOf('month').toDate(),
                      ],
                      'Last Month': [
                        moment().subtract(1, 'month').startOf('month').toDate(),
                        moment().subtract(1, 'month').endOf('month').toDate(),
                      ],
                    },
                  }}
                  onCallback={(start: moment.Moment, end: moment.Moment) => {
                    setStartDate(start)
                    setEndDate(end)
                    setFilterValue({
                      ...filterValue,
                      start_date_from: start?.format('YYYY-MM-DD HH:mm:ss'),
                      start_date_to: end?.format('YYYY-MM-DD HH:mm:ss'),
                    })
                  }}
                >
                  <div className={clsx('position-relative w-100')}>
                    <span className='form-control form-control-solid w-100'>{`${startDate?.format(
                      'DD/MM/yyyy'
                    )} - ${endDate?.format('DD/MM/yyyy')}`}</span>
                    <input
                      type='text'
                      className='position-absolute form-control form-control-solid w-100 h-100 pe-10'
                      style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                      readOnly={true}
                    />
                    <i
                      className='bi bi-calendar fs-3 position-absolute me-5 end-0'
                      style={{top: 12}}
                    ></i>
                  </div>
                </DateRangePicker>
              </div>
            </div>

            <div className='col-12 col-lg-6 mb-10'>
              <label className='form-label fs-6 fw-bold'>Process Due Date:</label>
              <div className='d-flex align-items-center position-relative w-100'>
                <DateRangePicker
                  initialSettings={{
                    startDate: startDueDate
                      ? startDueDate.format('MM/DD/yyyy')
                      : moment().format('MM/DD/yyyy'),
                    endDate: endDueDate
                      ? endDueDate.format('MM/DD/yyyy')
                      : moment().format('MM/DD/yyyy'),
                    ranges: {
                      Today: [moment().toDate(), moment().toDate()],
                      Yesterday: [
                        moment().subtract(1, 'days').toDate(),
                        moment().subtract(1, 'days').toDate(),
                      ],
                      'Last 7 Days': [moment().subtract(6, 'days').toDate(), moment().toDate()],
                      'Last 30 Days': [moment().subtract(29, 'days').toDate(), moment().toDate()],
                      'This Month': [
                        moment().startOf('month').toDate(),
                        moment().endOf('month').toDate(),
                      ],
                      'Last Month': [
                        moment().subtract(1, 'month').startOf('month').toDate(),
                        moment().subtract(1, 'month').endOf('month').toDate(),
                      ],
                    },
                  }}
                  onCallback={(start: moment.Moment, end: moment.Moment) => {
                    setStartDueDate(start)
                    setEndDueDate(end)
                    setFilterValue({
                      ...filterValue,
                      due_date_from: start?.format('YYYY-MM-DD HH:mm:ss'),
                      due_date_to: end?.format('YYYY-MM-DD HH:mm:ss'),
                    })
                  }}
                >
                  <div className={clsx('position-relative w-100')}>
                    <span className='form-control form-control-solid w-100'>{`${startDueDate?.format(
                      'DD/MM/yyyy'
                    )} - ${endDueDate?.format('DD/MM/yyyy')}`}</span>
                    <input
                      type='text'
                      className='position-absolute form-control form-control-solid w-100 h-100 pe-10'
                      style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                      readOnly={true}
                    />
                    <i
                      className='bi bi-calendar fs-3 position-absolute me-5 end-0'
                      style={{top: 12}}
                    ></i>
                  </div>
                </DateRangePicker>
              </div>
            </div>

            <div className='mb-10 col-12'>
              <label className='form-label fs-6 fw-bold'>Remarks:</label>
              <textarea
                value={filterValue?.remarks}
                className='form-control form-control-solid'
                placeholder='ID Process'
                onChange={(e) =>
                  setFilterValue({
                    ...filterValue,
                    remarks: e.target.value,
                    set_remarks: Boolean(e.target.value),
                  })
                }
              />
            </div>

            <div className='mb-10 col-12 col-lg-6'>
              <label className='form-label fs-6 fw-bold'>Status:</label>
              <DropdownSelect
                placeholder='Select Status'
                options={statuses.map((x) => ({label: x, value: x}))}
                value={filterValue?.status_process}
                onChange={(value) =>
                  setFilterValue({
                    ...filterValue,
                    status_process: value,
                    set_status_process: Boolean(value?.value),
                  })
                }
                isClearable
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
        </PropagateWrapper>

        {/* end::Content */}
      </div>
      {/* end::SubMenu */}
    </>
  )
}

export {ProductionRawMaterialInHouseProcessListFilter}
