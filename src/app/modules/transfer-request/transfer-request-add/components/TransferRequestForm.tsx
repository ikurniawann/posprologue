import { KTIcon, isNotEmpty } from '@/_metronic/helpers'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { SingleDatePicker } from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import { useFormik } from 'formik'
import moment from 'moment'
import { useEffect, useRef, useState } from 'react'
import { IntlProvider } from 'react-intl'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import Select from 'react-select'
import * as Yup from 'yup'
import { useDetailResponse } from '../../core/DetailResponseProvider'
import { useTransferRequestForm } from '../../core/TransferRequestFormProvider'
import { DropdownEmployee } from './DropdownEmployee'
import { DropdownOutlet } from './DropdownOutlet'

const requestScheme = Yup.object().shape({
  outlet_source: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Outlet source tidak boleh kosong')
    .default(null),
  pic: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('PIC tidak boleh kosong')
    .default(null),
  outlet_request: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Outlet request tidak boleh kosong')
    .default(null),
  request_date: Yup.string()
    .required('Request Date tidak boleh kosong')
    .default(moment().format('yyyy-MM-DD[T]HH:mm:ss[Z]')),
})

type RequestInitialValue = {
  outlet_source: any
  pic: any
  outlet_request: any
  request_date: string
}

const requestInitialValue: RequestInitialValue = {
  outlet_source: null,
  pic: null,
  outlet_request: null,
  request_date: moment().format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
}

const TransferRequestForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [uploadLoading, setUploadLoading] = useState<boolean>(false)
  const {data, refetch} = useDetailResponse()
  const {updateTransferRequestFormValue} = useTransferRequestForm()
  const requestDateRef = useRef<any>()
  const [transferDetails, setTransferDetails] = useState<any[]>([
    {
      raw_material: null,
      qty: '',
      price: '',
      tax: '',
      subtotal: '',
    },
  ])
  const detailsRef = useRef<any>()

  const onAddDetail = () => {
    const tmpDetails = detailsRef.current.slice(0)
    tmpDetails.push({
      raw_material: null,
      qty: '0',
      price: '0',
      tax: '0',
      subtotal: '0',
      unit_name: null,
    })
    setTransferDetails(tmpDetails)
  }

  const onDeleteDetail = (index: number) => {
    const tmpDetails = detailsRef.current.slice(0)
    const newDetails = tmpDetails.filter((_, i) => i !== index)
    if (newDetails.length === 0) {
      newDetails.push({
        raw_material: null,
        qty: '0',
        price: '0',
        tax: '0',
        subtotal: '0',
        unit_name: null,
      })
    }
    setTransferDetails(newDetails)
  }

  const {
    handleChange,
    handleBlur,
    handleSubmit,
    setValues,
    setFieldValue,
    values,
    errors,
    touched,
    isValid,
  } = useFormik({
    validationSchema: requestScheme,
    initialValues: requestInitialValue,
    onSubmit: (values) => {
      if (!id) {
        const body = {
          outlet_source: values.outlet_source.value,
          pic: values.pic.value,
          outlet_destination: values.outlet_request.value,
          transfer_date: values.request_date,
        }

        // createTransfer(body)
        //   .then((data) => {
        //     navigate('/raw-material/transfer/request/list')
        //   })
        //   .catch((err) => console.error(err))
        return
      }

      const body = {
        outlet_source: values.outlet_source.value,
        pic: values.pic.value,
        outlet_destination: values.outlet_request.value,
        transfer_date: values.request_date,
      }

      //   updateTransfer(body)
      //     .then((data) => {
      //       navigate('/raw-material/transfer/request/list')
      //     })
      //     .catch((err) => console.error(err))
    },
  })

  useEffect(() => {
    detailsRef.current = transferDetails
  }, [transferDetails])

  useEffect(() => {
    if (id && data) {
      //   setValues({
      //     name: data?.name || '',
      //     code_supplier: data?.code_supplier || '',
      //     address: data?.address || '',
      //     email: data?.email || '',
      //     phone_number: data?.phone_number || '',
      //   })
    }
  }, [id, data])

  useEffect(() => {
    if (id) {
      refetch()
    }
  }, [id])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  return (
    <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
      <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
        <div className='card card-flush shadow-wit-2'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>General</h2>
            </div>
          </div>
          <div className='card-body pt-0'>
            <div className='row'>
              <div className='col-6'>
                <DropdownOutlet
                  label='Outlet Request'
                  currentValue={values.outlet_request || null}
                  onValueChange={(newValue) => {
                    setFieldValue('outlet_request', newValue)
                    updateTransferRequestFormValue(newValue)
                  }}
                  onBlur={handleBlur('outlet_request')}
                  errorMessage={touched?.outlet_request ? errors?.outlet_request?.toString() : ''}
                  isValid={!Boolean(errors.outlet_request)}
                  isDisabled={isReadOnly}
                />
              </div>
              <div className='col-6'>
                <DropdownEmployee
                  key={JSON.stringify(values.outlet_request)}
                  label='PIC'
                  currentValue={values.pic || null}
                  onValueChange={(newValue) => {
                    setFieldValue('pic', newValue)
                  }}
                  onBlur={handleBlur('pic')}
                  errorMessage={touched?.pic ? errors?.pic?.toString() : ''}
                  isValid={Boolean(values.pic)}
                  isDisabled={isReadOnly}
                />
              </div>
            </div>
            <div className='row'>
              <div className='col-6'>
                <DropdownOutlet
                  label='Outlet Source'
                  currentValue={values.outlet_source || null}
                  onValueChange={(newValue) => {
                    setFieldValue('outlet_source', newValue)
                  }}
                  onBlur={handleBlur('outlet_source')}
                  errorMessage={touched?.outlet_source ? errors?.outlet_source?.toString() : ''}
                  isValid={!Boolean(errors.outlet_source)}
                  isDisabled={isReadOnly}
                />
              </div>
              <div className='col-6'>
                <label className='required form-label'>Request Date</label>
                <SingleDatePicker
                  pickerRef={requestDateRef}
                  startDate={moment().format('MM/DD/yyyy')}
                  onCallback={(request_date) => {
                    const outputDateString = moment(request_date).format('yyyy-MM-DD[T]HH:mm:ss[Z]')
                    if (!isReadOnly) setFieldValue('request_date', outputDateString)
                  }}
                  placeholder='Select start date'
                />
                {!Boolean(values.request_date) && touched?.request_date && (
                  <span className='text-danger mt-2'>{errors?.request_date?.toString()}</span>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className='card card-flush mt-5'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>Detail</h2>
            </div>
          </div>
          <div className='card-body pt-0'>
            <table
              id='kt_table_users'
              className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
            >
              <thead>
                <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
                  <th>No</th>
                  <th>Raw Material</th>
                  <th>Category</th>
                  <th>Stock Outlet</th>
                  <th>Request</th>
                  <th></th>
                </tr>
              </thead>
              <tbody className='text-dark mb-1 fs-6'>
                {transferDetails.length > 0 &&
                  transferDetails.map((x, i) => (
                    <tr key={i}>
                      <td className='w-50px'>{i + 1}</td>
                      <td className='w-125px min-w-125px'>
                        {isReadOnly ? 'Oil Jasmine' : <DropdownSelect />}
                      </td>
                      <td className='w-125px min-w-125px'>
                        <div className='d-flex'>
                          <div className='input-group'>
                            <input
                              type='text'
                              className='form-control'
                              aria-label='Quantity'
                              aria-describedby='qty'
                              value={transferDetails[i].qty}
                            />
                          </div>
                        </div>
                      </td>
                      <td className='w-125px'>
                        <div className='d-flex'>
                          <div className='input-group'>
                            <input
                              type='text'
                              className='form-control'
                              aria-label='Price'
                              aria-describedby='price'
                              value={transferDetails[i].price}
                            />
                          </div>
                        </div>
                      </td>
                      <td className='w-125px'>
                        <div className='d-flex gap-2'>
                          <input
                            type='text'
                            className='form-control'
                            aria-label='Tax'
                            aria-describedby='tax'
                            value={transferDetails[i].qty}
                          />
                          <Select
                            value={{label: 'Dus', value: 'Dus'}}
                            styles={{
                              control: (base) => ({
                                ...base,
                                width: '100px',
                                borderRadius: '5px',
                                height: '100%',
                              }),
                            }}
                          />
                        </div>
                      </td>
                      <td className='w-125px'>
                        <button
                          className='btn btn-icon btn-bg-light btn-active-color-danger btn-sm me-5'
                          onClick={() => {
                            onDeleteDetail(i)
                          }}
                        >
                          <KTIcon iconName='trash' className='fs-3 text-danger' />
                        </button>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
            {!isReadOnly && (
              <button className='btn btn-primary' type='button' onClick={onAddDetail}>
                Add Raw Material
              </button>
            )}
            <div className='row mt-10'>
              <div className='col-6'>
                <InputTextAreaGroup
                  value=''
                  label='Description'
                  placeholder='Input description'
                  required={false}
                  readOnly={isReadOnly}
                />
              </div>
              <div className='col-2'></div>
              <div className='col-4'>
                <div className='border rounded p-3 h-100 d-flex flex-column justify-content-center'>
                  <IntlProvider locale='id'>
                    <div className='d-flex flex-row justify-content-between'>
                      <span className='text-muted'>Total Item</span>
                      <span>1</span>
                    </div>
                    <div className='d-flex flex-row justify-content-between'>
                      <span className='text-muted fs-3 fw-bold'>Total Quantity</span>
                      <span className='fs-3 fw-bold'>500</span>
                    </div>
                  </IntlProvider>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='d-flex justify-content-end gap-3 mt-5'>
          <Link to='/raw-material/transfer/request/list'>
            <a href='#' className='btn btn-light me-5'>
              {isReadOnly ? 'Back' : 'Cancel'}
            </a>
          </Link>
          {!isReadOnly && (
            <>
              <button
                className='btn btn-light-primary'
                // disabled={!isValid || !isGeneratedVariantsValid()}
                //   type='submit'
              >
                Save as Draft
              </button>
              <button
                type='submit'
                className='btn btn-primary'
                // disabled={!isValid || !isGeneratedVariantsValid()}
              >
                Submit for Approval
              </button>
            </>
          )}
        </div>
      </div>
    </form>
  )
}

export { TransferRequestForm }

