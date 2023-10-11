import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {useFormik} from 'formik'
import {useEffect, useState} from 'react'
import {useQuery} from 'react-query'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {KTIcon, KTSVG, QUERIES, isNotEmpty, toAbsoluteUrl} from '../../../../../_metronic/helpers'
import {ModalProvider} from '../../../order/core/_ModalProvider'
import {getOutletById} from '../../core/_requests'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import moment from 'moment'

const optionsPartnerOrganization = [
  {value: 'partner_organization_1', label: 'Partner Organization 1'},
  {value: 'partner_organization_2', label: 'Partner Organization 2'},
  {value: 'partner_organization_3', label: 'Partner Organization 3'},
]

const configurationScheme = Yup.object().shape({
  tax_amount: Yup.number().nullable().default(0),
  service_amount: Yup.number().nullable().default(0),
  tax_order_number: Yup.number().nullable().default(0),
  email_configuration: Yup.string().nullable().default(''),
  custom_field: Yup.string().nullable().default(''),
})

const configurationInitialValue = {
  tax_amount: 0,
  service_amount: 0,
  tax_order_number: 0,
  email_configuration: '',
  custom_field: '',
}

const PartnershipContractFormPage = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams() // Access the user ID from the URL
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [selectedPartnerOrganization, setSelectedPartnerOrganization] = useState<any>([])

  const {data: response} = useQuery(
    `${QUERIES.OUTLET_LIST}-outlet-${id}`,
    () => {
      return getOutletById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const {handleChange, handleBlur, values, errors, handleSubmit, setValues} = useFormik({
    validationSchema: configurationScheme,
    initialValues: configurationInitialValue,
    onSubmit: (values) => {
      //   if (!id) {
      //     createOutletOrganization(values)
      //       .then((data) => {
      //         navigate('/master-data/outlet/list')
      //       })
      //       .catch((err) => console.error(err))
      //     return
      //   }
      //   updateOutletOrganization(id, values)
      //     .then((data) => {
      //       navigate('/master-data/outlet/list')
      //     })
      //     .catch((err) => console.error(err))
    },
  })

  const onChangeSelected = (name: string) => (value) => {
    if (name === 'partner_organization') {
      setSelectedPartnerOrganization(value)
      //   setValues({
      //     ...values,
      //     organization_name: value.label || '',
      //   })
    }
  }

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        tax_amount: data?.outlet_configuration?.tax_amount || 0,
        service_amount: data?.outlet_configuration?.service_amount || 0,
        tax_order_number: data?.outlet_configuration?.tax_order_number || 0,
        email_configuration: data?.outlet_configuration?.email || '',
        custom_field: '',
      })
    }
  }, [response])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

  useEffect(() => {
    console.log(id)
  }, [])

  return (
    <>
      <ModalProvider>
        <form className='form' onSubmit={handleSubmit}>
          <div className='card-body border-top p-9'>
            <div className='row mb-6'>
              <label className='col-lg-4 col-form-label required fw-bold fs-6'>
                <span className=''>Partner Organization</span>
              </label>
              <div className='col-lg-8 fv-row'>
                <DropdownSelect
                  isDisabled={isReadOnly}
                  options={optionsPartnerOrganization}
                  value={selectedPartnerOrganization}
                  onChange={onChangeSelected('partner_organization')}
                  placeholder='Select Partner Organization'
                />
              </div>
            </div>
            <div className='row mb-6'>
              <label className='col-lg-4 col-form-label required fw-bold fs-6'>
                Start / End Date
              </label>
              <div className='col-lg-8'>
                <div className='row'>
                  <div className='col-lg-6 fv-row'>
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
                          placeholder={'Start Date'}
                          defaultValue={moment().format('yyyy-MM-DD')}
                          // value={form.booking_date?.format('DD MMMM yyyy')}
                          readOnly
                        />
                        <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                      </div>
                    </DateRangePicker>
                  </div>
                  <div className='col-lg-6 fv-row'>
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
                          placeholder={'End Date'}
                          defaultValue={moment().format('yyyy-MM-DD')}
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
            <div className='row mb-6'>
              <label className='col-lg-4 col-form-label required fw-bold fs-6'>
                Outlet / Partner Profit Sharing (%)
              </label>
              <div className='col-lg-8'>
                <div className='row'>
                  <div className='col-lg-6 fv-row'>
                    <input
                      type='number'
                      step='0.01'
                      className='form-control form-control-lg mb-3 mb-lg-0'
                      placeholder='Outlet Profit Sharing'
                      defaultValue={0.4}
                      name='fName'
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-lg-6 fv-row'>
                    <input
                      type='number'
                      step='0.01'
                      className='form-control form-control-lg mb-3 mb-lg-0'
                      placeholder='Partner Profit Sharing'
                      defaultValue={0.4}
                      name='fName'
                      readOnly={isReadOnly}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className='row mb-6'>
              <label className='col-lg-4 col-form-label required fw-bold fs-6'>
                Outlet / Partner Service Charge Sharing (%)
              </label>
              <div className='col-lg-8'>
                <div className='row'>
                  <div className='col-lg-6 fv-row'>
                    <input
                      type='number'
                      step='0.01'
                      className='form-control form-control-lg mb-3 mb-lg-0'
                      placeholder='Outlet Service Charge Sharing'
                      name='fName'
                      defaultValue={0.4}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-lg-6 fv-row'>
                    <input
                      type='number'
                      step='0.01'
                      className='form-control form-control-lg mb-3 mb-lg-0'
                      placeholder='Partner Service Charge Sharing'
                      name='fName'
                      defaultValue={0.4}
                      readOnly={isReadOnly}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className='row mb-6'>
              <label className='col-lg-4 col-form-label required fw-bold fs-6'>Signed By</label>
              <div className='col-lg-8'>
                <div className='row'>
                  <div className='col-lg-6 fv-row'>
                    <input
                      type='text'
                      className='form-control form-control-lg mb-3 mb-lg-0'
                      placeholder='Full Name'
                      name='fName'
                      defaultValue={'Jhon Doe'}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-lg-6 fv-row'>
                    <input
                      type='text'
                      className='form-control form-control-lg mb-3 mb-lg-0'
                      placeholder='Position'
                      name='fName'
                      defaultValue={'Director of Operation'}
                      readOnly={isReadOnly}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className='row mb-6'>
              <label className='col-lg-4 col-form-label fw-bold fs-6'>Remarks</label>
              <div className='col-lg-8'>
                <div className='row'>
                  <div className='col-lg-12 fv-row'>
                    <input
                      type='text'
                      className='form-control form-control-lg mb-3 mb-lg-0'
                      placeholder='Remarks'
                      name='fName'
                      defaultValue={'Lorem Ipsum'}
                      readOnly={isReadOnly}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className='row mb-6'>
              <label className='col-lg-4 col-form-label fw-bold fs-6'>Upload CV</label>
              <div className='col-lg-8'>
                <div
                  className='image-input image-input-outline'
                  data-kt-image-input='true'
                  style={{
                    backgroundImage: 'url("/metronic8/demo1/assets/media/svg/avatars/blank.svg")',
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
                  {!isReadOnly ? (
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
                  {!isReadOnly ? (
                    <span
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
                    </span>
                  ) : (
                    <></>
                  )}
                  {/*end::Remove*/}
                </div>
              </div>
            </div>
          </div>
          {isReadOnly ? (
            <div className='card-footer d-flex justify-content-end py-6 px-9'>
              <Link to='/master-data/outlet/list'>
                <a href='#' className='btn btn-light'>
                  {isReadOnly ? 'Back' : 'Cancel'}
                </a>
              </Link>
            </div>
          ) : (
            <div className='card-footer d-flex justify-content-end py-6 px-9'>
              <Link to='/master-data/outlet/list'>
                <a href='#' className='btn btn-light me-5'>
                  {isReadOnly ? 'Back' : 'Cancel'}
                </a>
              </Link>
              <button type='submit' className='btn btn-primary'>
                Save
              </button>
            </div>
          )}
        </form>
      </ModalProvider>
    </>
  )
}

export {PartnershipContractFormPage}
