import { FC, useCallback, useEffect, useLayoutEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { KTCard, KTIcon, KTSVG, toAbsoluteUrl } from '../../../../../_metronic/helpers'
import { PageLink, PageTitle } from '../../../../../_metronic/layout/core'
import { ModalProvider } from '../../../order/core/_ModalProvider'
import Select from 'react-select'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import moment from 'moment'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { SalesInvoiceFormAddtionalData } from './SalesInvoiceFormAddtionalData'
import { SalesInvoiceFormDiscount } from './SalesInvoiceFormDiscount'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { initialFilterOutlet } from '@/app/modules/outlet/core/_models'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { useDropzone } from 'react-dropzone'

const optionsStatusInvoice = [
  { value: 'Draft', label: 'Draft' },
  { value: 'Active', label: 'Active' },
  { value: 'Partial', label: 'Partial' },
  { value: 'Payment Completed', label: 'Payment Completed' },
  { value: 'Canceled', label: 'Canceled' },
  { value: 'Deleted', label: 'Deleted' },
]

const optionsTermofPayment = [
  { value: '1', label: '15 Days' },
  { value: '2', label: '30 Days' },
  { value: '3', label: '60 Days' },
  { value: '4', label: '90 Days' },
  { value: '5', label: 'Custom' },
]


const loadOutlet = async (inputValue: any) => {
  try {
    const requestBody = initialFilterOutlet;
    requestBody!.filter!.set_name = inputValue !== ''
    requestBody!.filter!.name = inputValue
    requestBody!.limit = 50;
    const data = await getOutletDropdown(requestBody);

    // Transform data to options format expected by react-select
    const options = data.response?.data?.map((item) => ({
      value: item.guid,
      label: item.name,
    }));

    return options;
  } catch (error) {
    console.error(error);
    return [];
  }
};

const SalesInvoiceForm: FC = () => {
  const { isView } = useParams() // Access the user ID from the URL
  const date = new Date()
  const [files, setFiles] = useState([])

  useEffect(() => {
    console.log(isView)
    console.log(date)
  }, [])

  const onDrop = useCallback((acceptedFiles) => {
    processFile(acceptedFiles)
  }, [])

  const { getInputProps } = useDropzone({ onDrop })

  const processFile = async (acceptedFiles) => {
    const arrFiles: any = await Promise.all(
      acceptedFiles.map((file) => {
        return new Promise((resolve) => {
          const reader = new FileReader()

          reader.onabort = () => console.log('file reading was aborted')
          reader.onerror = () => console.log('file reading has failed')
          reader.onload = () => {
            const binaryStr = reader.result
            resolve(binaryStr)
          }
          reader.readAsDataURL(file)
        })
      })
    )
    setFiles(arrFiles)
  }

  return (
    <form className='form d-flex flex-column flex-lg-row'>
      <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
        <div className='card card-flush py-4'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>General Information</h2>
            </div>
          </div>
          <div className='card-body pt-0'>
            <div className='row'>
              <div className='col-6 mb-10'>
                <label className='required form-label'>Outlet</label>
                <DropdownAsyncSelect
                  loadOptions={loadOutlet}
                  placeholder='Select Outlet'
                // isDisabled={isView}
                // value={values.outlet_guid ? { label: values.outlet_name, value: values.outlet_guid } : null}
                // onChange={(e: any) => setValues({ ...values, outlet_name: e.label, outlet_guid: e.value })}
                />
              </div>
              <div className='col-6 mb-10'>
                <label className='required form-label'>Invoice To</label>
                <DropdownAsyncSelect
                  loadOptions={loadOutlet}
                  placeholder='Select Invoice To'
                // isDisabled={isView}
                // value={values.outlet_guid ? { label: values.outlet_name, value: values.outlet_guid } : null}
                // onChange={(e: any) => setValues({ ...values, outlet_name: e.label, outlet_guid: e.value })}
                />
              </div>
              <div className='col-4 mb-10'>
                <label className='required form-label'>Invoice Date</label>
                <DateRangePicker
                  initialSettings={{
                    singleDatePicker: true,
                    showDropdowns: true,
                    startDate: moment().format('MM/dd/yyyy'),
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
              <div className='col-4 mb-10'>
                <label className='required form-label'>Due Date</label>
                <DateRangePicker
                  initialSettings={{
                    singleDatePicker: true,
                    showDropdowns: true,
                    startDate: moment().format('MM/dd/yyyy'),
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
              <div className='col-4 mb-10'>
                <label className='required form-label'>Term of Payment</label>
                <DropdownSelect
                  options={optionsTermofPayment}
                  placeholder='Select Term of Payment'
                // isDisabled={isView}
                // value={values.outlet_guid ? { label: values.outlet_name, value: values.outlet_guid } : null}
                // onChange={(e: any) => setValues({ ...values, outlet_name: e.label, outlet_guid: e.value })}
                />
              </div>
              <div className='col-6 mb-10'>
                <label className='required form-label'>Transaction Start Date</label>
                <DateRangePicker
                  initialSettings={{
                    singleDatePicker: true,
                    showDropdowns: true,
                    startDate: moment().format('MM/dd/yyyy'),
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
                    startDate: moment().format('MM/dd/yyyy'),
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
        <SalesInvoiceFormAddtionalData />
        <SalesInvoiceFormDiscount />
        <div className='card card-flush py-4'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>Summary Invoice</h2>
            </div>
          </div>
          <div className='card-body pt-0'>
            <div className='row'>
              <div className='col-8'>
              <div className='row col-6'>
                <div className='col-12 mb-10'>
                  <label className='form-label required'>Status Invoice</label>
                  <DropdownSelect
                    options={optionsStatusInvoice}
                    placeholder='Select Status Invoice'
                  // isDisabled={isView}
                  // value={values.outlet_guid ? { label: values.outlet_name, value: values.outlet_guid } : null}
                  // onChange={(e: any) => setValues({ ...values, outlet_name: e.label, outlet_guid: e.value })}
                  />
                </div>
                <div className='col-12'>
                  <label className='form-label'>Media</label>
                  <div className='card-body pt-0'>
                    <div className='fv-row mb-2 position-relative'>
                      <input
                        {...getInputProps()}
                        className='opacity-0 position-absolute top-0 left-0 w-100 h-100'
                        style={{ display: 'block' }}
                      />
                      <div className='dropzone' id='kt_ecommerce_add_product_media'>
                        {files?.length === 0 && (
                          <div className='dz-message needsclick'>
                            <i className='ki-duotone ki-file-up text-primary fs-3x'>
                              <span className='path1' />
                              <span className='path2' />
                            </i>
                            <div className='ms-4'>
                              <h3 className='fs-5 fw-bold text-gray-900 mb-1'>
                                Drop files here or click to upload.
                              </h3>
                              <span className='fs-7 fw-semibold text-gray-400'>Upload up to 10 files</span>
                            </div>
                          </div>
                        )}
                        {files?.length > 0 && (
                          <div className='row'>
                            {files?.map((file, index) => (
                              <div className='col-2' key={`file-${index}`}>
                                <div className='image-input image-input-empty image-input-outline image-input-placeholder w-100 mb-3'>
                                  <div className='ratio ratio-1x1 w-100'>
                                    <img src={file} className='rounded object-fit-cover' />
                                  </div>
                                  <button
                                    className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                                    data-kt-image-input-action='change'
                                    data-bs-toggle='tooltip'
                                    title='Change avatar'
                                    onClick={() => {
                                      const copyFiles = [...files]
                                      setFiles(copyFiles.filter((_, i) => i !== index))
                                    }}
                                  >
                                    <KTIcon iconName='abstract-11' />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className='text-muted fs-7'>Set the product media gallery.</div>
                  </div>
                </div>
                <div className='col-12 mb-10'>
                  <InputTextAreaGroup
                    label='Description'
                    required={false}
                  // value={item.item}
                  // onChange={(value) => handleInputChange(index, value, 'item')}
                  />
                </div>
              </div>
              </div>
              <div className='col-4'>
                <div className='d-print-none border border-dashed border-gray-300 card-rounded min-w-md-350px p-9 bg-lighten mt-8'>
                  {/*begin::Title*/}
                  <h6 className='mb-8 fw-bolder text-gray-600 text-hover-primary'>SUMMARY</h6>
                  {/*end::Title*/}
                  {/*begin::Item*/}
                  <div className='d-flex flex-stack mb-3'>
                    {/*begin::Accountnumber*/}
                    <div className='fw-semibold pe-10 text-gray-600 fs-7'>Revenue</div>
                    {/*end::Accountnumber*/}
                    {/*begin::Number*/}
                    <div className='text-end fw-bold fs-6 text-gray-800'>Rp. 18.200.000</div>
                    {/*end::Number*/}
                  </div>
                  {/*end::Item*/}
                  {/*begin::Item*/}
                  <div className='d-flex flex-stack mb-3'>
                    {/*begin::Code*/}
                    <div className='fw-semibold pe-10 text-gray-600 fs-7'>Tax</div>
                    {/*end::Code*/}
                    {/*begin::Label*/}
                    <div className='text-end fw-bold fs-6 text-gray-800'>Rp. 2.002.000</div>
                    {/*end::Label*/}
                  </div>
                  {/*end::Item*/}
                  {/*begin::Item*/}
                  <div className='d-flex flex-stack mb-3'>
                    {/*begin::Code*/}
                    <div className='fw-semibold pe-10 text-gray-600 fs-7'>Service</div>
                    {/*end::Code*/}
                    {/*begin::Label*/}
                    <div className='text-end fw-bold fs-6 text-gray-800'>Rp. 910.000</div>
                    {/*end::Label*/}
                  </div>
                  {/*end::Item*/}
                  {/*begin::Item*/}
                  <div className='d-flex flex-stack mb-3'>
                    {/*begin::Code*/}
                    <div className='fw-semibold pe-10 text-gray-600 fs-7'>Revenue exclude Tax Service</div>
                    {/*end::Code*/}
                    {/*begin::Label*/}
                    <div className='text-end fw-bold fs-6 text-gray-800'>Rp. 910.000</div>
                    {/*end::Label*/}
                  </div>
                  {/*end::Item*/}
                  {/*begin::Item*/}
                  <div className='d-flex flex-stack mb-3'>
                    {/*begin::Code*/}
                    <div className='fw-semibold pe-10 text-gray-600 fs-7'>Revenue Share Outlet</div>
                    {/*end::Code*/}
                    {/*begin::Label*/}
                    <div className='text-end fw-bold fs-6 text-gray-800'>Rp. 910.000</div>
                    {/*end::Label*/}
                  </div>
                  {/*end::Item*/}
                  {/*begin::Item*/}
                  <div className='d-flex flex-stack mb-3'>
                    {/*begin::Code*/}
                    <div className='fw-semibold pe-10 text-gray-600 fs-7'>Service Charge Outlet</div>
                    {/*end::Code*/}
                    {/*begin::Label*/}
                    <div className='text-end fw-bold fs-6 text-gray-800'>Rp. 910.000</div>
                    {/*end::Label*/}
                  </div>
                  {/*end::Item*/}
                  {/*begin::Item*/}
                  <div className='d-flex flex-stack mb-3'>
                    {/*begin::Code*/}
                    <div className='fw-semibold pe-10 text-gray-600 fs-7'>Service Charge Partner</div>
                    {/*end::Code*/}
                    {/*begin::Label*/}
                    <div className='text-end fw-bold fs-6 text-danger'>Rp. 910.000</div>
                    {/*end::Label*/}
                  </div>
                  {/*end::Item*/}
                </div>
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

export { SalesInvoiceForm }
