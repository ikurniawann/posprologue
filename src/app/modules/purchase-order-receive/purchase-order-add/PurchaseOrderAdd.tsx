import {formatRupiah, removeDots} from '@/app/utils'
import {KTCard, KTIcon} from '@/_metronic/helpers'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import clsx from 'clsx'
import {FieldArray, FormikProvider, useFormik} from 'formik'
import moment from 'moment'
import {useEffect, useMemo, useRef, useState} from 'react'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {Link, useLocation, useNavigate} from 'react-router-dom'
import * as Yup from 'yup'
import {useAuth} from '../../auth'
import {DropdownOutlet} from '../../purchase-order/purchase-order-add/components/DropdownOutlet'
import {DropdownPic} from '../../purchase-order/purchase-order-add/components/DropdownPic'
import {DropdownSupplier} from '../../purchase-order/purchase-order-add/components/DropdownSupplier'
import {DetailResponseProvider, useDetailResponse} from '../core/DetailResponseProvider'
import {createReceivePo} from '../core/_requests'
import {DropdownPo} from './components/DropdownPo'
import {toast} from 'react-toastify'
// import { ClosingBookOrderLast } from '../../closing-book-period/core/_models'
// import { getClosingBookPeriodLast } from '../../closing-book-period/core/_requests'
import {Spinner} from 'react-bootstrap'

const createReceiveScheme = Yup.object().shape({
  outlet: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .nullable()
    .required('Outlet tidak boleh kosong'),
  supplier: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .nullable()
    .required('Supplier tidak boleh kosong'),
  pic: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .nullable()
    .required('PIC tidak boleh kosong'),
  po: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .nullable()
    .required('PIC tidak boleh kosong'),
  remarks: Yup.string().nullable().default(''),
  receive_date: Yup.string().required(),
  details: Yup.array().of(
    Yup.object().shape({
      id: Yup.string().nullable(),
      raw_material: Yup.object()
        .shape({
          value: Yup.string().required(),
          label: Yup.string().required(),
          unit_large_id: Yup.string().required(),
          unit_large_name: Yup.string().required(),
          unit_type: Yup.string().default('large').required(),
          conversion: Yup.string().required(),
        })
        .required('Raw Material tidak boleh kosong'),
      outstanding_receive: Yup.number()
        .default(0)
        .required('Outstanding Receive tidak boleh kosong'),
      arrival_quantity: Yup.number()
        .default(0)
        .when(['outstanding_receive'], (outstanding_receive, schema) => {
          if (outstanding_receive) {
            return schema.max(
              Number(outstanding_receive),
              'Jumlah datang tidak boleh lebih dari sisa PO'
            )
          }

          return schema
        })
        .required('Arrival Quantity tidak boleh kosong'),
      receive_quantity: Yup.number()
        .default(0)
        .when(['arrival_quantity'], (arrival_quantity, schema) => {
          if (arrival_quantity) {
            return schema.max(
              Number(arrival_quantity),
              'Jumlah terima tidak boleh lebih dari jumlah datang'
            )
          }

          return schema
        })
        .required('Receive Quantity tidak boleh kosong'),
      // return_quantity: Yup.number().required('Return Quantity tidak boleh kosong'),
      price: Yup.number().required('Price tidak boleh kosong'),
      tax: Yup.number().required('Tax tidak boleh kosong'),
    })
  ),
})

const initialValueReceivePo: any = {
  outlet: null,
  supplier: null,
  pic: null,
  po: null,
  remarks: '',
  receive_date: moment().format('MM/DD/yyyy'),
  details: [],
}

const PurchaseOrderAdd = () => {
  const navigate = useNavigate()
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [outletReadOnly, setOutletReadOnly] = useState<boolean>(false)
  const {currentUser} = useAuth()
  const {data} = useDetailResponse()
  const [isLoadingDate, setLoadingDate] = useState<boolean>(false)
  // const [closingBookOrderLast, setClosingBookOrderLast] = useState<ClosingBookOrderLast>()
  const [keyDate, setKeyDate] = useState(Date.now())

  const formik = useFormik({
    validationSchema: createReceiveScheme,
    initialValues: initialValueReceivePo,
    onSubmit: async (values) => {
      const formattedDateTime = moment(values.receive_date).format('YYYY-MM-DD') + 'T00:00:00.000Z'

      const body = {
        purchase_order_id: values?.po?.value,
        outlet_id: values?.outlet?.value,
        outlet_name: values?.outlet?.label,
        supplier_id: values?.supplier?.value,
        supplier_name: values?.supplier?.label,
        pic_id: values?.pic?.value,
        pic_name: values?.pic?.label,
        remarks: values?.remarks,
        receive_date: formattedDateTime,
        details: values?.details?.map((x) => {
          const poOutstanding = x.outstanding_receive
          const arrivalQuantity = parseInt(removeDots(x.arrival_quantity?.toString() || '0'))
          const receiveQuantity = parseInt(removeDots(x.receive_quantity?.toString() || '0'))
          let finalOutstading = poOutstanding - receiveQuantity
          if (finalOutstading < 0) {
            finalOutstading = finalOutstading * -1
          }
          return {
            raw_material_id: x.raw_material?.value,
            unit_large_id: x.raw_material?.unit_large_id,
            unit_large_name: x.raw_material?.unit_large_name,
            unit_type: x.raw_material?.unit_type,
            conversion: x.raw_material?.conversion,
            price: x.price,
            tax: x.tax,
            arrival_quantity: arrivalQuantity,
            receive_quantity: receiveQuantity,
            return_quantity: arrivalQuantity - receiveQuantity,
            outstanding_receive: finalOutstading,
          }
        }),
      }

      try {
        const res = await createReceivePo(body)
        if (res?.response?.code === RESP.SUCCESS) {
          toast.success('Receive PO berhasil dibuat')
          navigate('/raw-material/purchase-order/receive/list')
        }
      } catch (error) {
        console.error(error)
      }
    },
  })
  const {
    values,
    setFieldValue,
    errors,
    handleChange,
    isValid,
    handleBlur,
    handleSubmit,
    setValues,
  } = formik

  const hasOutlet = useMemo(
    () =>
      Boolean(
        currentUser?.detail_data?.outlet?.outlet_id && currentUser?.detail_data?.outlet?.outlet_name
      ),
    [currentUser]
  )

  useEffect(() => {
    if (!isReadOnly && hasOutlet) {
      const outlet = currentUser?.detail_data?.outlet
      setFieldValue('outlet', {label: outlet?.outlet_name, value: outlet?.outlet_id})
    }
  }, [hasOutlet, isReadOnly])

  useEffect(() => {
    if (window?.location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    } else {
      // getClosingBookOrderLast();
    }
  }, [window?.location])

  useEffect(() => {
    if (data) {
      setValues({
        outlet: {label: data?.outlet_name, value: data?.outlet_id},
        supplier: {label: data?.supplier_name, value: data?.supplier_id},
        pic: {label: data?.pic_name, value: data?.pic_id},
        po: {label: data?.po_number, value: data?.purchase_order_id},
        remarks: data?.remarks,
        receive_date: data?.receive_date,
        details: data?.details?.map((x) => ({
          id: x.raw_material_id,
          raw_material: {
            value: x.raw_material_id,
            label: x.raw_material_name,
            unit_large_name: x.unit_large_name,
          },
          price: x.price,
          tax: x.tax,
          arrival_quantity: formatRupiah(x.arrival_quantity || 0),
          receive_quantity: formatRupiah(x.receive_quantity || 0),
          return_quantity: formatRupiah(x.return_quantity || 0),
          outstanding_receive: formatRupiah(x.outstanding_receive || 0),
        })),
      })
    }
  }, [data])

  // const getClosingBookOrderLast = async () => {
  //   setLoadingDate(true)
  //   try {
  //     const res = await getClosingBookPeriodLast().finally(() => setLoadingDate(false));
  //     setClosingBookOrderLast(res?.response?.data)
  //     setKeyDate(Date.now())
  //   } catch (error) { }
  // }

  const sumSubtotal = useMemo(() => {
    let subtotal = 0
    values?.details?.forEach((x) => {
      const price = parseInt(removeDots(x?.price?.toString()) || '0')
      const qty = parseInt(removeDots(x?.receive_quantity?.toString()) || '0')

      const sub = price * qty
      subtotal += sub
    })

    return subtotal
  }, [values?.details])

  const sumTax = useMemo(() => {
    let taxes = 0
    values?.details?.forEach((x) => {
      const qty = parseInt(removeDots(x?.receive_quantity?.toString()) || '0')
      const tax = parseInt(removeDots(x?.tax?.toString()) || '0')

      const sub = tax * qty
      taxes += sub
    })

    return taxes
  }, [values?.details])

  return (
    <>
      <FormikProvider value={formik}>
        <>
          <div className='card card-flush'>
            <div className='card-header'>
              <div className='card-title'>
                <h2>General</h2>
              </div>
            </div>
            <div className='card-body pt-0'>
              <div className='row'>
                <div className='col-6'>
                  <label>Outlet</label>
                  <DropdownOutlet
                    currentValue={values.outlet}
                    isDisabled={isReadOnly || hasOutlet}
                    onValueChange={(newValue) => {
                      setFieldValue('outlet', newValue)
                    }}
                  />
                  {/* {Boolean(errors.outlet) && Boolean(touched.outlet) && (
                    <span className='text-danger mt-2'>{errors.outlet}</span>
                  )} */}
                </div>
                <div className='col-6'>
                  <label>PIC</label>
                  <DropdownPic
                    currentValue={values.pic}
                    isDisabled={isReadOnly || !Boolean(values?.outlet)}
                    onValueChange={(newValue) => {
                      setFieldValue('pic', newValue)
                    }}
                  />
                </div>
              </div>
              <div className='row mt-3'>
                <div className='col-4'>
                  <label>Supplier</label>
                  <DropdownSupplier
                    currentValue={values.supplier}
                    isDisabled={isReadOnly}
                    onValueChange={(newValue) => {
                      setFieldValue('supplier', newValue)
                    }}
                  />
                </div>
                <div className='col-4'>
                  <label>PO Number</label>
                  <DropdownPo
                    currentValue={values.po}
                    isDisabled={isReadOnly || !Boolean(values.outlet) || !Boolean(values.supplier)}
                    onValueChange={(newValue) => {
                      setFieldValue('po', newValue)
                      // populate po data
                      if (newValue && !isReadOnly) {
                        const data = newValue?.data
                        const details = data?.po_details
                          ?.filter((x) => {
                            return x.outstanding_quantity > 0
                          })
                          .map((x) => ({
                            id: x.guid,
                            raw_material: {
                              value: x.raw_material_id,
                              label: x.raw_material_name,
                              unit_large_id: x.unit_large_id,
                              unit_large_name: x.unit_large_name,
                              unit_type: x.unit_type,
                              conversion: x.conversion,
                            },
                            arrival_quantity: '',
                            receive_quantity: '',
                            return_quantity: '',
                            price: x.price,
                            tax: x.tax,
                            outstanding_receive: x.outstanding_quantity,
                          }))
                        setFieldValue('details', details)
                      }
                    }}
                  />
                </div>
                <div className='col-4'>
                  <label>Tanggal Terima</label>
                  {isLoadingDate && (
                    <Spinner animation='border' color='primary' size='sm' className='ml-2' />
                  )}
                  {!isLoadingDate && (
                    <SingleDatePicker
                      key={keyDate}
                      disabled={isReadOnly}
                      // minDate={!Boolean(closingBookOrderLast?.last_close_period_date) ? undefined : moment(moment(closingBookOrderLast?.last_close_period_date).add(1, 'days').format('yyyy-MM-DD') + 'T00:00:00.000Z')}
                      onCallback={(value) => {
                        setFieldValue('receive_date', value)
                      }}
                      customInput={
                        <div className='position-relative'>
                          <span
                            className={clsx('form-control w-100 pe-10', {
                              'bg-disabled': isReadOnly,
                            })}
                            style={{zIndex: 1}}
                          >
                            {values.receive_date
                              ? moment(values.receive_date).format('DD MMMM yyyy')
                              : moment().format('DD MMMM yyyy')}
                          </span>
                          <input
                            type='text'
                            disabled={isReadOnly}
                            className='position-absolute form-control w-100 h-100 pe-10'
                            style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                            readOnly={true}
                          />
                        </div>
                      }
                    />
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
            <FieldArray
              name='details'
              render={(arrayHelpers) => (
                <div className='card-body pt-0'>
                  <table
                    id='kt_table_users'
                    className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
                  >
                    <thead>
                      <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
                        <th>No</th>
                        <th>Raw Material</th>
                        <th>Sisa PO</th>
                        <th>Datang</th>
                        <th>Terima</th>
                        <th>Reject</th>
                      </tr>
                    </thead>
                    <tbody className='text-dark mb-1 fs-6'>
                      {values?.details?.length > 0 &&
                        values?.details?.map((x: any, i: number) => {
                          let calcReject = 0
                          const arrival = parseInt(
                            removeDots(values.details[i].arrival_quantity?.toString() || '0')
                          )
                          const receive = parseInt(
                            removeDots(values.details[i].receive_quantity?.toString() || '0')
                          )
                          calcReject = arrival - receive

                          return (
                            <tr key={i}>
                              <td>{i + 1}</td>
                              <td className='min-w-125px'>{x?.raw_material?.label}</td>
                              <td>{x?.outstanding_receive}</td>
                              <td className='w-200px' style={{verticalAlign: 'top'}}>
                                {isReadOnly ? (
                                  `${formatRupiah(values.details[i].arrival_quantity || 0)} ${
                                    values.details[i].raw_material?.unit_large_name
                                  }`
                                ) : (
                                  <>
                                    <div className='d-flex'>
                                      <div className='input-group'>
                                        <input
                                          type='text'
                                          className={clsx('form-control', {
                                            'is-invalid': Boolean(
                                              errors?.details?.[i]?.arrival_quantity
                                            ),
                                          })}
                                          aria-label='Price'
                                          aria-describedby='price'
                                          onBlur={handleBlur(`details.[${i}].arrival_quantity`)}
                                          value={
                                            formatRupiah(values.details[i].arrival_quantity) || ''
                                          }
                                          onChange={(e) => {
                                            try {
                                              const numberPrice = parseInt(
                                                removeDots(e.target.value?.toString())
                                              )
                                              setFieldValue(
                                                `details.[${i}].arrival_quantity`,
                                                isNaN(numberPrice) ? '' : numberPrice
                                              )
                                            } catch (error) {
                                              setFieldValue(`details.[${i}].arrival_quantity`, '')
                                            }
                                          }}
                                        />
                                        <span
                                          className='input-group-text'
                                          style={{fontSize: 12}}
                                          id='qty'
                                        >{`${values.details[i].raw_material?.unit_large_name}`}</span>
                                      </div>
                                    </div>
                                    <span className='text-danger' style={{fontSize: 10}}>
                                      {errors?.details?.[i]?.arrival_quantity}
                                    </span>
                                  </>
                                )}
                              </td>
                              <td className='w-200px' style={{verticalAlign: 'top'}}>
                                {isReadOnly ? (
                                  `${formatRupiah(values.details[i].receive_quantity || 0)} ${
                                    values.details[i].raw_material?.unit_large_name
                                  }`
                                ) : (
                                  <>
                                    <div className='d-flex'>
                                      <div className='input-group'>
                                        <input
                                          type='text'
                                          className={clsx('form-control', {
                                            'is-invalid': Boolean(
                                              errors?.details?.[i]?.receive_quantity
                                            ),
                                          })}
                                          aria-label='Price'
                                          aria-describedby='price'
                                          onBlur={handleBlur(`details.[${i}].receive_quantity`)}
                                          value={
                                            formatRupiah(values.details[i].receive_quantity) || ''
                                          }
                                          onChange={(e) => {
                                            try {
                                              const numberPrice = parseInt(
                                                removeDots(e.target.value?.toString())
                                              )
                                              setFieldValue(
                                                `details.[${i}].receive_quantity`,
                                                isNaN(numberPrice) ? '' : numberPrice
                                              )
                                            } catch (error) {
                                              setFieldValue(`details.[${i}].receive_quantity`, '')
                                            }
                                          }}
                                        />
                                        <span
                                          className='input-group-text'
                                          style={{fontSize: 12}}
                                          id='qty'
                                        >{`${values.details[i].raw_material?.unit_large_name}`}</span>
                                      </div>
                                    </div>
                                    <span className='text-danger' style={{fontSize: 10}}>
                                      {errors?.details?.[i]?.receive_quantity}
                                    </span>
                                  </>
                                )}
                              </td>
                              <td className='w-200px' style={{verticalAlign: 'top'}}>
                                {isReadOnly ? (
                                  `${formatRupiah(values.details[i].return_quantity || 0)} ${
                                    values.details[i].raw_material?.unit_large_name
                                  }`
                                ) : (
                                  <div className='d-flex'>
                                    <div className='input-group'>
                                      <input
                                        type='text'
                                        className={clsx('form-control', {
                                          // 'is-invalid': Boolean(
                                          //   errors?.details?.[i]?.return_quantity
                                          // ),
                                        })}
                                        aria-label='Price'
                                        aria-describedby='price'
                                        disabled
                                        onBlur={handleBlur(`details.[${i}].return_quantity`)}
                                        value={formatRupiah(calcReject) || ''}
                                        onChange={(e) => {
                                          try {
                                            const numberPrice = parseInt(
                                              removeDots(e.target.value?.toString())
                                            )
                                            setFieldValue(
                                              `details.[${i}].return_quantity`,
                                              isNaN(numberPrice) ? '' : numberPrice
                                            )
                                          } catch (error) {
                                            setFieldValue(`details.[${i}].return_quantity`, '')
                                          }
                                        }}
                                      />
                                      <span
                                        className='input-group-text'
                                        style={{fontSize: 12}}
                                        id='qty'
                                      >{`${values.details[i].raw_material?.unit_large_name}`}</span>
                                    </div>
                                  </div>
                                )}
                              </td>
                            </tr>
                          )
                        })}
                      {values?.details?.length === 0 && (
                        <tr>
                          <td colSpan={6}>
                            <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                              No matching records found
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                  <div className='row mt-10'>
                    <div className='col-6'>
                      <label>Description</label>
                      <textarea
                        className='form-control'
                        value={values?.remarks}
                        onChange={handleChange('remarks')}
                        readOnly={isReadOnly}
                      />
                    </div>
                    <div className='col-2'></div>
                    <div className='col-4'>
                      <div className='border-dashed border-gray-300 card-rounded p-9 bg-lighten h-100 d-flex flex-column justify-content-center w-100'>
                        <IntlProvider locale='id'>
                          <div className='d-flex flex-row justify-content-between mb-3'>
                            <span className='fw-semibold pe-10 text-gray-600 fs-7'>
                              Total Items
                            </span>
                            <span className='fw-bold fs-6 text-gray-800'>
                              <FormattedNumber value={values?.details?.length || 0} />
                            </span>
                          </div>
                          <div className='d-flex flex-row justify-content-between mb-3'>
                            <span className='fw-semibold pe-10 text-gray-600 fs-7'>Subtotal</span>
                            <span className='fw-bold fs-6 text-gray-800'>
                              Rp. <FormattedNumber value={sumSubtotal} />
                            </span>
                          </div>
                          <div className='d-flex flex-row justify-content-between mb-3'>
                            <span className='fw-semibold pe-10 text-gray-600 fs-7'>Total Tax</span>
                            <span className='fw-bold fs-6 text-gray-800'>
                              Rp. <FormattedNumber value={sumTax} />
                            </span>
                          </div>
                          <div className='d-flex flex-row justify-content-between'>
                            <span className='text-muted fs-3 fw-bold'>Grand Total</span>
                            <span className='fs-3 fw-bold'>
                              Rp. <FormattedNumber value={sumSubtotal + sumTax} />
                            </span>
                          </div>
                        </IntlProvider>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            />
          </div>
          <div className='d-flex justify-content-end gap-3 mt-5'>
            <Link to='/raw-material/purchase-order/receive/list'>
              <a href='#' className='btn btn-light me-5'>
                {isReadOnly ? 'Back' : 'Cancel'}
              </a>
            </Link>
            {!isReadOnly && (
              <>
                <button
                  className='btn btn-primary'
                  disabled={!isValid}
                  onClick={() => {
                    handleSubmit()
                  }}
                >
                  Receive
                </button>
              </>
            )}
          </div>
        </>
      </FormikProvider>
    </>
  )
}

const PurchaseOrderDetailWrapper = () => {
  return (
    <DetailResponseProvider>
      <PurchaseOrderAdd />
    </DetailResponseProvider>
  )
}

export {PurchaseOrderDetailWrapper}
