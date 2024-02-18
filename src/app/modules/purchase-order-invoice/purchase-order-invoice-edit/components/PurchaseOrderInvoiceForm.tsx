import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { FilterOutlet, initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import moment from 'moment'
import { FC, useEffect } from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import { Link, useParams } from 'react-router-dom'
import { toAbsoluteUrl } from '../../../../../_metronic/helpers'
import { PurchaseOrderInvoiceFormAdditionalData } from './PurchaseOrderInvoiceFormAdditionalData'
import { PurchaseOrderInvoiceFormDiscount } from './PurchaseOrderInvoiceFormDiscount'
import { BaseRequest } from '@/_metronic/helpers/crud-helper/base-request'
import { DropdownSelectAsyncPaginate } from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'

const optionsStatusInvoice = [
  { value: 'Draft', label: 'Draft' },
  { value: 'Active', label: 'Active' },
  { value: 'Partial', label: 'Partial' },
  { value: 'Payment Completed', label: 'Payment Completed' },
  { value: 'Canceled', label: 'Canceled' },
  { value: 'Deleted', label: 'Deleted' },
]


const loadOutlet = async (search: string, page: number) => {
  try {
    const requestBody = {
      filter: {
        ...initialFilterOutlet.filter,
        name: search,
        set_name: search?.length > 0,
      },
      page: page,
      limit: 10,
      sort: 'ASC',
      order: 'name',
    } as BaseRequest<FilterOutlet>

    const res = await getOutletDropdown(requestBody)

    // Transform data to options format expected by react-select
    const options = res.response?.data?.map((item) => ({
      value: item.guid,
      label: item.name,
    }))

    return {
      options: options,
      hasMore: page < (res?.response?.total_page || 0),
    }
  } catch (error) {
    console.error(error)
    return {
      options: [],
      hasMore: false
    }
  }
}

const loadOutletOptions: any = async (q, _, additional) => {
  const {page} = additional!
  const {options: responseOptions, hasMore} = await loadOutlet(q, page)

  return {
    options: responseOptions,
    hasMore,
    additional: {
      page: page + 1,
    },
  }
}

const PurchaseOrderInvoiceForm: FC = () => {
  const { isView } = useParams() // Access the user ID from the URL
  const date = new Date()

  useEffect(() => {
    console.log(isView)
    console.log(date)
  }, [])

  return (
    <form className='form d-flex flex-column flex-lg-row'>
      <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
        <div className='card card-flush py-4'>
          <div className='card-body pt-0 mt-7'>
            <div className='row'>
              <div className='col-6'>
                <InputGroup
                  type='text'
                  label='Outlet Name'
                // value={item.item}
                // onChange={(value) => handleInputChange(index, value, 'item')}
                />
              </div>
              <div className='col-6'>
                <label className='required form-label'>Outlet To</label>
                <DropdownSelectAsyncPaginate
                  loadOptions={loadOutletOptions}
                  placeholder='Select Outlet To'
                // isDisabled={isView}
                // value={values.outlet_guid ? { label: values.outlet_name, value: values.outlet_guid } : null}
                // onChange={(e: any) => setValues({ ...values, outlet_name: e.label, outlet_guid: e.value })}
                />
              </div>
            </div>
          </div>
        </div>
        <div className='card card-flush py-4'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>Invoice</h2>
            </div>
          </div>
          <div className='card-body pt-0'>
            <div className='row'>
              <div className='col-6 mb-10'>
                <label className='required form-label'>Invoice Date</label>
                <DateRangePicker
                  initialSettings={{
                    singleDatePicker: true,
                    showDropdowns: true,
                    startDate: moment().format('MM/DD/yyyy'),
                  }}
                  onCallback={(start) => {
                    // setForm({...form, booking_date: start})
                  }}
                >
                  <div className='d-flex align-items-center position-relative w-100'>
                    <input
                      type='text'
                      id='book_date'
                      className='form-control w-100 pe-10'
                      placeholder={'Select Invoice Date'}
                      // value={form.booking_date?.format('DD MMMM yyyy')}
                      readOnly
                    />
                    <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                  </div>
                </DateRangePicker>
              </div>
              <div className='col-6 mb-10'>
                <label className='required form-label'>Due Date</label>
                <DateRangePicker
                  initialSettings={{
                    singleDatePicker: true,
                    showDropdowns: true,
                    startDate: moment().format('MM/DD/yyyy'),
                  }}
                  onCallback={(start) => {
                    // setForm({...form, booking_date: start})
                  }}
                >
                  <div className='d-flex align-items-center position-relative w-100'>
                    <input
                      type='text'
                      id='book_date'
                      className='form-control w-100 pe-10'
                      placeholder={'Select Due Date'}
                      // value={form.booking_date?.format('DD MMMM yyyy')}
                      readOnly
                    />
                    <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                  </div>
                </DateRangePicker>
              </div>
              <div className='col-12 mb-10'>
                <InputGroup
                  type='text'
                  label='Term of Payment'
                // value={item.item}
                // onChange={(value) => handleInputChange(index, value, 'item')}
                />
              </div>
              <div className='col-6 mb-10'>
                <label className='required form-label'>Transaction Start Date</label>
                <DateRangePicker
                  initialSettings={{
                    singleDatePicker: true,
                    showDropdowns: true,
                    startDate: moment().format('MM/DD/yyyy'),
                  }}
                  onCallback={(start) => {
                    // setForm({...form, booking_date: start})
                  }}
                >
                  <div className='d-flex align-items-center position-relative w-100'>
                    <input
                      type='text'
                      id='book_date'
                      className='form-control w-100 pe-10'
                      placeholder={'Select Transaction Start Date'}
                      // value={form.booking_date?.format('DD MMMM yyyy')}
                      readOnly
                    />
                    <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                  </div>
                </DateRangePicker>
              </div>
              <div className='col-6 mb-10'>
                <label className='required form-label'>Transaction End Date</label>
                <DateRangePicker
                  initialSettings={{
                    singleDatePicker: true,
                    showDropdowns: true,
                    startDate: moment().format('MM/DD/yyyy'),
                  }}
                  onCallback={(start) => {
                    // setForm({...form, booking_date: start})
                  }}
                >
                  <div className='d-flex align-items-center position-relative w-100'>
                    <input
                      type='text'
                      id='book_date'
                      className='form-control w-100 pe-10'
                      placeholder={'Select Transaction End Date'}
                      // value={form.booking_date?.format('DD MMMM yyyy')}
                      readOnly
                    />
                    <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                  </div>
                </DateRangePicker>
              </div>
            </div>
          </div>
        </div>
        <PurchaseOrderInvoiceFormAdditionalData />
        <PurchaseOrderInvoiceFormDiscount />
        <div className='card card-flush py-4'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>Summary Invoice</h2>
            </div>
          </div>
          <div className='card-body pt-0'>
            <div className='row'>
              <div className='col-6 mb-10'>
                <InputGroup
                  type='number'
                  label='Revenue'
                // value={item.item}
                // onChange={(value) => handleInputChange(index, value, 'item')}
                />
              </div>
              <div className='col-6 mb-10'>
                <InputGroup
                  type='number'
                  label='Revenue Excluded Tax Service'
                // value={item.item}
                // onChange={(value) => handleInputChange(index, value, 'item')}
                />
              </div>
              <div className='col-6 mb-10'>
                <InputGroup
                  type='number'
                  label='Tax'
                // value={item.item}
                // onChange={(value) => handleInputChange(index, value, 'item')}
                />
              </div>
              <div className='col-6 mb-10'>
                <InputGroup
                  type='number'
                  label='Service'
                // value={item.item}
                // onChange={(value) => handleInputChange(index, value, 'item')}
                />
              </div>
              <div className='col-6 mb-10'>
                <InputGroup
                  type='number'
                  label='Revenue Share Outlet'
                // value={item.item}
                // onChange={(value) => handleInputChange(index, value, 'item')}
                />
              </div>
              <div className='col-6 mb-10'>
                <InputGroup
                  type='number'
                  label='Revenue Share Partner'
                // value={item.item}
                // onChange={(value) => handleInputChange(index, value, 'item')}
                />
              </div>
              <div className='col-6 mb-10'>
                <InputGroup
                  type='text'
                  label='Voucher Code'
                  required={false}
                // value={item.item}
                // onChange={(value) => handleInputChange(index, value, 'item')}
                />
              </div>
              <div className='col-6 mb-10'>
                <InputGroup
                  type='number'
                  label='Voucher'
                  required={false}
                // value={item.item}
                // onChange={(value) => handleInputChange(index, value, 'item')}
                />
              </div>
              <div className='col-12 mb-10'>
                <InputGroup
                  type='number'
                  label='Grand Total'
                // value={item.item}
                // onChange={(value) => handleInputChange(index, value, 'item')}
                />
              </div>
              <div className='col-12 mb-10'>
                <InputTextAreaGroup
                  label='Description'
                // value={item.item}
                // onChange={(value) => handleInputChange(index, value, 'item')}
                />
              </div>
              <div className='col-12 mb-10'>
                <InputGroup
                  type='number'
                  label='Outstanding'
                // value={item.item}
                // onChange={(value) => handleInputChange(index, value, 'item')}
                />
              </div>
            </div>
          </div>
        </div>
        <div className='card card-flush py-4'>
          <div className='card-body pt-0 mt-7'>
            <div className='row'>
              <div className='col-6'>
                <label className='form-label'>File</label>
                <div className='col-lg-8'>
                  <div
                    className='image-input image-input-outline'
                    data-kt-image-input='true'
                    style={{
                      backgroundImage:
                        'url("/metronic8/demo1/assets/media/svg/avatars/blank.svg")',
                    }}
                  >
                    {/*begin::Preview existing avatar*/}
                    <img
                      src={toAbsoluteUrl(`/media/svg/files/pdf.svg`)}
                      alt={'No Photo'}
                      className='image-input-wrapper w-125px h-125px'
                    />
                    {/*end::Preview existing avatar*/}
                    {/*begin::Label*/}
                    {isView === 'true' ? (
                      <label
                        className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                        data-kt-image-input-action='change'
                        data-bs-toggle='tooltip'
                        aria-label='Change avatar'
                        data-bs-original-title='Change avatar'
                        data-kt-initialized={1}
                      >
                        <i className='ki-duotone ki-pencil fs-7'>
                          <span className='path1' />
                          <span className='path2' />
                        </i>
                        {/*begin::Inputs*/}
                        <input type='file' name='avatar' accept='.png, .jpg, .jpeg' />
                        <input type='hidden' name='avatar_remove' />
                        {/*end::Inputs*/}
                      </label>
                    ) : (
                      <></>
                    )}
                    {/*end::Label*/}
                    {/*begin::Cancel*/}
                    <span
                      className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                      data-kt-image-input-action='cancel'
                      data-bs-toggle='tooltip'
                      aria-label='Cancel avatar'
                      data-bs-original-title='Cancel avatar'
                      data-kt-initialized={1}
                    >
                      <i className='ki-duotone ki-cross fs-2'>
                        <span className='path1' />
                        <span className='path2' />
                      </i>{' '}
                    </span>
                    {/*end::Cancel*/}
                    {/*begin::Remove*/}
                    {/* <span
                className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                data-kt-image-input-action='remove'
                data-bs-toggle='tooltip'
                aria-label='Remove avatar'
                data-bs-original-title='Remove avatar'
                data-kt-initialized={1}
              >
                <i className='ki-duotone ki-cross fs-2'>
                  <span className='path1' />
                  <span className='path2' />
                </i>{' '}
              </span> */}
                    {/*end::Remove*/}
                  </div>
                </div>
              </div>
              <div className='col-6'>
                <label className='form-label'>Status Invoice</label>
                <DropdownSelect
                  options={optionsStatusInvoice}
                  placeholder='Select Status Invoice'
                // isDisabled={isView}
                // value={values.outlet_guid ? { label: values.outlet_name, value: values.outlet_guid } : null}
                // onChange={(e: any) => setValues({ ...values, outlet_name: e.label, outlet_guid: e.value })}
                />
              </div>
            </div>
          </div>
        </div>
        {isView !== 'true' && (
          <div className='d-flex justify-content-end'>
            <Link to='/master-data/product/category/list'>
              <a href='#' className='btn btn-light me-5'>
                Cancel
              </a>
            </Link>
            <button className='btn btn-primary'>Save Changes</button>
          </div>
        )}
      </div>
    </form>
  )
}

export { PurchaseOrderInvoiceForm }
