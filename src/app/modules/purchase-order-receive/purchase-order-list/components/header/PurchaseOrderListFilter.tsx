import {useEffect, useState} from 'react'
import {MenuComponent} from '@/_metronic/assets/ts/components'
import {initialQueryState, KTIcon} from '@/_metronic/helpers'
// import {useQueryRequest} from '../../../core/QueryRequestProvider'
// import {useQueryResponse} from '../../../core/QueryResponseProvider'
// import {initialFilter} from '../../../core/_models'
import PropagateWrapper from '@/_metronic/partials/content/propagate/PropagateWrapper'
import {FilterDropdownCategory} from '@/app/modules/product-stock/product-stock-list/components/header/FilterDropdownCategory'
import {FilterDropdownOutlet} from './FilterDropdownOutlet'
import {FilterDropdownEmployee} from './FilterDropdownEmployee'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {FilterDropdownSupplier} from './FilterDropdownSupplier'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import moment from 'moment'
import {FilterDropdownStatus} from './FilterDropdownStatus'

const PurchaseOrderListFilter = () => {
  //   const {updateState} = useQueryRequest()
  //   const [filterValue, setFilterValue] = useState(initialFilter.filter)
  const [outlet, setOutlet] = useState<any>(undefined)
  const [pic, setPic] = useState<any>(undefined)
  //   const {isLoading} = useQueryResponse()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    // setFilterValue(initialFilter.filter)
    setOutlet(undefined)
    setPic(undefined)
    // updateState({filter: initialFilter.filter})
  }

  const filterData = () => {
    // updateState({
    //   filter: filterValue,
    //   ...updateState,
    // })
  }

  return (
    <>
      <button
        // disabled={isLoading}
        type='button'
        className='btn btn-light-primary me-3'
        data-kt-menu-trigger='click'
        data-kt-menu-placement='bottom-end'
        data-kt-menu-static='true'
      >
        <KTIcon iconName='filter' className='fs-2' />
        Filter
      </button>
      <div
        className='menu menu-sub menu-sub-dropdown w-300px w-md-325px w-lg-600px'
        data-kt-menu='true'
      >
        <div className='px-7 py-5'>
          <div className='fs-5 text-dark fw-bolder'>Filter Options</div>
        </div>

        <div className='separator border-gray-200'></div>

        <div className='px-7 py-5' data-kt-user-table-filter='form'>
          <PropagateWrapper>
            <div className='row'>
              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>PO Number:</label>
                  <input
                    type='text'
                    id='po_number'
                    className='form-control form-control-solid'
                    placeholder='PO Number'
                    // value={filterValue?.code_product}
                    // onChange={(e) =>
                    //   setFilterValue({
                    //     ...filterValue,
                    //     code_product: e.target.value,
                    //     set_code_product: Boolean(e.target.value),
                    //   })
                    // }
                  />
                </div>
              </div>

              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Outlet:</label>
                  <FilterDropdownOutlet
                    onValueChange={(newValue) => {
                      setOutlet(newValue)
                      // setCategory(newValue)
                      //   setFilterValue({
                      //     ...filterValue,
                      //     category_id: newValue?.value,
                      //     set_category_id: Boolean(newValue?.value),
                      //   })
                    }}
                    currentValue={outlet}
                  />
                </div>
              </div>

              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Supplier:</label>
                  <FilterDropdownSupplier />
                </div>
              </div>

              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>PIC:</label>
                  <FilterDropdownEmployee
                    onValueChange={(newValue) => {
                      setPic(newValue)
                      // setCategory(newValue)
                      //   setFilterValue({
                      //     ...filterValue,
                      //     category_id: newValue?.value,
                      //     set_category_id: Boolean(newValue?.value),
                      //   })
                    }}
                    currentValue={pic}
                  />
                </div>
              </div>

              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Date:</label>
                  <div className='d-flex align-items-center position-relative w-100'>
                    <SingleDatePicker
                      startDate={moment().format('MM/dd/yyyy')}
                      onCallback={(start) => {
                        // setValues({...values, join_date: moment(start).format('yyyy-MM-DD')})
                      }}
                      placeholder='Select date'
                      customInput={<input className='form-control form-control-solid' />}
                    />
                    <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                  </div>
                </div>
              </div>

              <div className='col-6'>
                <div className='mb-10'>
                  <label className='form-label fs-6 fw-bold'>Status:</label>
                  <FilterDropdownStatus />
                </div>
              </div>
            </div>
          </PropagateWrapper>

          <div className='d-flex justify-content-end'>
            <button
              type='button'
              //   disabled={isLoading}
              onClick={resetData}
              className='btn btn-light btn-active-light-primary fw-bold me-2 px-6'
              data-kt-menu-dismiss='true'
              data-kt-user-table-filter='reset'
            >
              Reset
            </button>
            <button
              //   disabled={isLoading}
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

export {PurchaseOrderListFilter}
