import {EMPLOYEE_JOB_ID, SUPERVISOR_JOB_ID} from '@/_metronic/helpers'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {useSwal} from '@/app/core/SwalProvider'
import {FilterOutlet, initialFilterOutlet} from '@/app/modules/outlet/core/_models'
import {getOutlets} from '@/app/modules/outlet/core/_requests'
import {isAxiosError} from 'axios'
import clsx from 'clsx'
import moment, {Moment} from 'moment'
import {FC, useCallback, useEffect, useMemo, useState} from 'react'
import {Modal} from 'react-bootstrap'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import {FormattedNumber, IntlProvider} from 'react-intl'
import Select, {components} from 'react-select'
import {toast} from 'react-toastify'
import {Employee} from '../../human-resources/employee/core/_models'
import {BookingOrder} from '../../order-list/core/_models'
import DropdownFacility from '../../order/components/DropdownFacility'
import {SelectTreatmentModal} from '../../order/components/SelectTreatmentModal'
import {useSelectTreatmentModal} from '../../order/core/_ModalProvider'
import {ProductPrice} from '../../order/core/_models'
import {useBookOrder} from '../core/BookOrderProvider'
import {
  BookingOrderDetail,
  Detail,
  EmployeeWithAvailability,
  FilterEmployeeWithAvailability,
} from '../core/_models'
import {
  addTreatment,
  assignTherapist,
  cancelBooking,
  deleteTreatment,
  getBookingDetail,
  getEmployeeWithAvailability,
  updateBooking,
  updateTherapist,
} from '../core/_requests'

type Props = {
  show: boolean
  closeModal: () => void
  order?: BookingOrder
  therapist?: Array<Employee>
  onSuccessAssign?: () => void
  isUpdate?: boolean
}

type AssignTherapistModel = {
  // name: string
  // phone_number: string
  booking_date: Moment
  booking_time: string
  treatment: Detail[]
  deletedTreatment: Detail[]
  therapist?: any
  cabin?: string
  note?: string
}

const initialFormValue = {
  booking_date: moment(),
  booking_time: '',
  treatment: [],
  deletedTreatment: [],
  therapist: null,
  cabin: '',
  note: '',
}

const AssignTherapistModal: FC<Props> = ({
  show,
  closeModal,
  order,
  therapist,
  onSuccessAssign,
  isUpdate = false,
}) => {
  const {swal} = useSwal()
  const [form, setForm] = useState<AssignTherapistModel>(initialFormValue)
  const [help, setHelp] = useState<boolean>(false)
  const [outlets, setOutlets] = useState<Array<any>>([])
  const [bookingDetail, setBookingDetail] = useState<BookingOrderDetail | undefined>(undefined)
  const [currentTherapist, setCurrentTherapist] = useState<Array<EmployeeWithAvailability>>([])
  const [selectedOutlet, setSelectedOutlet] = useState<any>(null)
  const {showModal, closeModal: closeSelectTreatment} = useSelectTreatmentModal()

  const {outlet} = useBookOrder()

  const loadOutlets = async () => {
    try {
      const res = await getOutlets(initialFilterOutlet)
      if (res.response?.code === RESP.SUCCESS) {
        setOutlets(
          (res?.response?.data || []).map((x) => ({
            label: x.name,
            value: x.guid,
          }))
        )
      }
    } catch (error) {
      console.error(error)
    }
  }

  const fetchOutlets = async (search: string, page: number) => {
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

      const res = await getOutlets(requestBody)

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
        hasMore: false,
      }
    }
  }

  const loadOptions: any = async (q, _, additional) => {
    const {page} = additional!
    const {options: responseOptions, hasMore} = await fetchOutlets(q, page)

    return {
      options: responseOptions,
      hasMore,
      additional: {
        page: page + 1,
      },
    }
  }

  useEffect(() => {
    loadOutlets()
  }, [])

  useEffect(() => {
    if (order) {
      // updateForm(order)
      fetchBookingOrderDetail()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [order])

  useEffect(() => {
    // if (selectedOutlet) {
    if (selectedOutlet || outlet || bookingDetail) {
      fetchEmployees()
    }
    // }
  }, [outlet, selectedOutlet, bookingDetail])

  const fetchEmployees = async (limit = 10) => {
    try {
      const body: FilterEmployeeWithAvailability = {
        outlet_id: selectedOutlet?.value || bookingDetail?.outlet?.guid,
        job_id: [EMPLOYEE_JOB_ID, SUPERVISOR_JOB_ID],
        total_duration: bookingDetail?.duration?.toString(),
        booking_date: moment(bookingDetail?.booking_date).format('YYYY-MM-DD'),
        booking_time: moment(bookingDetail?.booking_date).format('HH:mm:ss'),
      }
      const res = await getEmployeeWithAvailability(body)

      if (res?.response?.code === RESP.SUCCESS) {
        setCurrentTherapist(res?.response?.data || [])
      }
    } catch (error) {
      console.error(error)
    }
  }

  const filteredTherapist = useCallback(() => {
    if (selectedOutlet && help) {
      return currentTherapist?.filter(
        (x) => x.employee?.outlet?.outlet_id === selectedOutlet?.value
      )
    }

    // if (outlet) {
    //   return currentTherapist?.filter((x) => x.employee?.outlet?.outlet_id === outlet?.outlet_guid)
    // }

    if (help) {
      return []
    }

    return currentTherapist
  }, [outlet, selectedOutlet, currentTherapist, help])

  const updateForm = (order: BookingOrderDetail | undefined, deletedTreatment: any[] = []) => {
    setForm({
      ...form,
      booking_date: moment(order?.booking_date),
      booking_time: moment(order?.booking_date).format('HH:mm'),
      treatment: (order?.detail || []).map((detail: any) => {
        return {
          ...detail,
          product: {
            ...detail.product,
            name: detail?.product?.product_name || '',
          },
        }
      }),
      // therapist: order?.type_facility === 'cabin' ? 'cabin' : 'in room',
      therapist: order?.teraphist?.guid
        ? {label: order?.teraphist?.name, value: order?.teraphist?.guid}
        : null,
      cabin: order?.type_facility === 'cabin' ? 'Cabin' : 'In Room',
      note: order?.notes,
      deletedTreatment,
    })
  }

  const fetchBookingOrderDetail = async () => {
    try {
      const res = await getBookingDetail(order?.guid || '')
      if (res?.response?.code === RESP.SUCCESS) {
        setBookingDetail(res?.response?.data || undefined)
        updateForm(res?.response?.data, [])
      }
    } catch (error) {
      console.error(error)
    }
  }

  const isComplete = useMemo(() => {
    const statuses = ['complete', 'canceled']
    return statuses.includes(order?.status_booking?.toLowerCase() || '')
  }, [order])

  const renderStatus = () => {
    let statusBadge
    switch (order?.status_booking?.toLowerCase()) {
      case 'unassign':
        statusBadge = <span className='badge badge-danger'>Order Unassign</span>
        break
      case 'assigned':
        statusBadge = <span className='badge badge-secondary'>Order Assigned</span>
        break
      case 'complete':
        statusBadge = <span className='badge badge-success'>Complete</span>
        break
      case 'canceled':
        statusBadge = <span className='badge badge-secondary'>Canceled</span>
        break
      default:
        statusBadge = <span className='badge badge-warning'>Order Perlu Konfirmasi</span>
        break
    }

    return statusBadge
  }

  const handleDeleteTreatment = async (sku: string) => {
    const tr = form.treatment.find((x) => x.product?.varian_sku === sku)
    const newTr = form.treatment.filter((x) => x.product?.varian_sku !== sku)
    const delTr = form.deletedTreatment?.slice(0)
    if (tr) {
      delTr.push(tr)
    }
    setForm({...form, treatment: newTr, deletedTreatment: delTr})
    swal?.fire({
      title: 'Data berhasil dihapus',
      icon: 'success',
      buttonsStyling: false,
      confirmButtonText: 'Ok, mengerti!',
      customClass: {
        confirmButton: 'btn fw-bold btn-primary',
      },
    })
    // .then((result) => {
    //   if (result.isConfirmed) {
    //     result?.dismiss()
    //   }
    // })
  }

  const doDeleteTreatment = async (skus: any) => {
    try {
      const body = {sku: skus}
      const res = await deleteTreatment(order?.guid || '', body)
      if (res?.response === RESP.MSG_SUCCESS) {
        const treatments = form.treatment?.slice(0)
        // swal
        //   ?.fire({
        //     title: 'Data berhasil dihapus',
        //     icon: 'success',
        //     buttonsStyling: false,
        //     confirmButtonText: 'Ok, mengerti!',
        //     customClass: {
        //       confirmButton: 'btn fw-bold btn-primary',
        //     },
        //   })
        //   .then((result) => {
        //     if (result.isConfirmed) {
        //       setForm({
        //         ...form,
        //         treatment: treatments?.filter((x) => x.product?.varian_sku !== sku),
        //       })
        //     }
        //   })
      }
    } catch (error) {
      console.error(error)
    }
  }

  const handleAssignTherapist = async () => {
    const treatmentCrud = async () => {
      if (form.treatment && form.treatment?.length) {
        const treatments: any[] = []
        form.treatment?.forEach((tr) => {
          treatments.push({sku: tr.product?.varian_sku, qty: tr.product?.qty})
        })

        if (treatments?.length) {
          const body = {
            product: treatments,
          }
          await addTreatment(order?.guid || '', body)
        }
      }
      if (form.deletedTreatment && form.deletedTreatment?.length) {
        doDeleteTreatment(form.deletedTreatment?.map((x) => x.product?.varian_sku))
      }
    }
    try {
      const body = {
        type_facility: form.cabin,
        booking_date: form.booking_date?.format('yyyy-MM-DD'),
        booking_time: moment(form.booking_time, 'HH:mm').format('HH:mm:ss'),
        room_number: order?.room_number,
        notes: form.note,
      }
      const res = await updateBooking(order?.guid || '', body)
      if (res?.response?.code === RESP.SUCCESS) {
        toast.success('Order berhasil diubah')
        treatmentCrud()
      }
      if (form.therapist.value === order?.teraphist?.guid) {
        onSuccessAssign?.()
      }
    } catch (error) {
      console.error(error)
    }

    if (form.therapist?.value && form.therapist?.value !== order?.teraphist?.guid) {
      try {
        const body = {
          employee_guid: form.therapist?.value,
          is_assistance: help,
        }

        const res = !order?.teraphist?.guid
          ? await assignTherapist(order?.guid || '', body)
          : await updateTherapist(order?.guid || '', body)
        if (res?.response?.code === RESP.SUCCESS) {
          // if (order?.status_booking?.toLowerCase() === 'unassign') {
          //   toast.success('Berhasil assign terapis')
          // } else if (order?.status_booking?.toLowerCase() === 'assigned') {
          //   toast.success('Order berhasil diubah')
          // }
          onSuccessAssign?.()
          return
        }

        if (res?.response?.message_en) {
          toast.error(res?.response?.message_id || '')
        }
      } catch (error) {
        console.error(error)
        if (isAxiosError(error)) {
          toast.error(error?.response?.data?.response?.message_id)
        }
      }
    }
    if (!form.therapist?.value) {
      onSuccessAssign?.()
    }
  }

  useEffect(() => {
    if (!show) {
      setForm(initialFormValue)
    }
  }, [show])

  const buttonText = useMemo(() => {
    if (form.therapist?.value) {
      return 'Update & Assign'
    }

    return 'Update'
  }, [form])

  const cancelOrder = async () => {
    try {
      const res = await cancelBooking(order?.guid || '')
      if (res?.response?.code === RESP.SUCCESS) {
        toast.success('Order berhasil dibatalkan')
        onSuccessAssign?.()
      }
    } catch (error) {
      console.error(error)
    }
  }

  return (
    <>
      <Modal className='modal fade' dialogClassName='modal-xl' show={show} onHide={closeModal}>
        <div className='modal-content'>
          <div className='modal-body'>
            <div className='row'>
              <div className='col-12'>
                <div className='d-flex flex-row align-items-center'>
                  <div style={{flex: 1}}>
                    {isUpdate ? (
                      <h1>Update Order - Order #{order?.book_order_number}</h1>
                    ) : (
                      <h1>Assign Terapis - Order #{order?.book_order_number}</h1>
                    )}
                    <p>
                      Booking Time : {moment(form.booking_date).format('DD MMMM yyyy HH:mm:ss')}
                    </p>
                  </div>
                  {renderStatus()}
                </div>
                <hr />
              </div>
              <div className='col-12'>
                <div className='row'>
                  <div className='col-4'>
                    <div className='mb-5'>
                      <label htmlFor='book_date' className='required form-label'>
                        Tanggal Treatment
                      </label>
                      <DateRangePicker
                        initialSettings={{
                          singleDatePicker: true,
                          showDropdowns: true,
                          startDate: moment().format('MM/DD/yyyy'),
                        }}
                        onCallback={(start) => {
                          setForm({...form, booking_date: start})
                        }}
                      >
                        <div className='d-flex align-items-center position-relative w-100'>
                          <input
                            type='text'
                            id='book_date'
                            className='form-control form-control-solid w-100 pe-10'
                            placeholder={moment().format('DD MMMM yyyy')}
                            value={form.booking_date?.format('DD MMMM yyyy')}
                            readOnly
                            disabled={isComplete}
                          />
                          <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                        </div>
                      </DateRangePicker>
                    </div>
                  </div>
                  <div className='col-4'>
                    <div className='mb-5'>
                      <label htmlFor='book_date' className='required form-label'>
                        Jam Booking
                      </label>

                      <div className='d-flex align-items-center position-relative w-100'>
                        <input
                          type='time'
                          id='book_date'
                          className='form-control form-control-solid w-100'
                          placeholder={moment().format('HH:mm')}
                          value={form.booking_time}
                          onChange={(e) => setForm({...form, booking_time: e.target.value})}
                          disabled={isComplete}
                        />
                      </div>
                    </div>
                  </div>
                  <div className='col-4'>
                    <div className='mb-5'>
                      <label htmlFor='book_date' className='required form-label'>
                        Jenis Kamar
                      </label>

                      {form.cabin?.toLowerCase() !== 'cabin' ? (
                        <h2>In Room / {order?.room_number}</h2>
                      ) : (
                        <h2>Cabin</h2>
                      )}
                    </div>
                  </div>
                  <div className='col-4'>
                    <div className='mb-5'>
                      <label htmlFor='customer_name' className='required form-label'>
                        Nama Customer
                      </label>

                      <div className='d-flex align-items-center position-relative w-100'>
                        <input
                          type='text'
                          id='customer_name'
                          className='form-control form-control-solid w-100'
                          value={bookingDetail?.customer?.name}
                          disabled={isComplete}
                        />
                      </div>
                    </div>
                  </div>
                  <div className='col-4'>
                    <div className='mb-5'>
                      <label htmlFor='customer_phone' className='required form-label'>
                        No HP
                      </label>

                      <div className='d-flex align-items-center position-relative w-100'>
                        <input
                          type='text'
                          id='customer_phone'
                          className='form-control form-control-solid w-100'
                          value={bookingDetail?.customer?.phone}
                          disabled={isComplete}
                        />
                      </div>
                    </div>
                  </div>
                  <div className='col-4'>
                    <div className='mb-5'>
                      <label htmlFor='customer_name' className='form-label'>
                        Outlet
                      </label>

                      <div className='d-flex align-items-center position-relative w-100'>
                        <input
                          type='text'
                          id='customer_name'
                          className='form-control form-control-solid w-100'
                          value={bookingDetail?.outlet?.name || ''}
                          disabled
                        />
                      </div>
                    </div>
                  </div>
                  <div className='col-12'>
                    {form.treatment?.length > 0 && (
                      <table className='table table-row-dashed table-row-gray-300 align-middle gs-0 gy-4'>
                        {/* begin::Table head */}
                        <thead>
                          <tr className='fw-bold text-muted'>
                            <th className='min-w-150px'>Treatment</th>
                            <th className='min-w-140px'>Durasi</th>
                            <th className='min-w-120px'>Quantity</th>
                            <th className='min-w-120px'>Harga</th>
                            <th className='min-w-120px'>Subtotal</th>
                            {!isComplete && <th className='min-w-120px'></th>}
                          </tr>
                        </thead>
                        {/* end::Table head */}
                        {/* begin::Table body */}
                        <tbody>
                          {form.treatment.map((treat: any) => (
                            <tr key={treat.book_detail_guid}>
                              <td>{treat.product?.name}</td>
                              <td>{treat.product?.varian_name}</td>
                              <td>
                                <div className='d-flex flex-row gap-3 align-items-center'>
                                  {!isComplete && (
                                    <i
                                      className='bi bi-plus-circle-fill fs-1'
                                      style={{cursor: 'pointer'}}
                                      onClick={(event) => {
                                        const qty = (treat.product?.qty || 0) + 1
                                        if (qty < 1) return
                                        const treatment = form.treatment.map((x) => {
                                          if (x.product?.varian_sku === treat.product?.varian_sku) {
                                            return {...x, product: {...x.product, qty}}
                                          }

                                          return x
                                        })
                                        setForm({...form, treatment})
                                      }}
                                    ></i>
                                  )}
                                  <span className='fs-3'>{treat.product?.qty || '0'}</span>
                                  {!isComplete && (
                                    <i
                                      className='bi bi-dash-circle-fill fs-1'
                                      style={{cursor: 'pointer'}}
                                      onClick={(event) => {
                                        const qty = (treat.product?.qty || 0) - 1
                                        if (qty < 1) return
                                        const treatment = form.treatment.map((x) => {
                                          if (x.book_detail_guid === treat.book_detail_guid) {
                                            return {...x, product: {...x.product, qty}}
                                          }

                                          return x
                                        })
                                        setForm({...form, treatment})
                                      }}
                                    ></i>
                                  )}
                                </div>
                              </td>
                              {/* <td>{treat.product?.qty || 1}</td> */}
                              <td>
                                <IntlProvider locale='id'>
                                  Rp. <FormattedNumber value={treat.product?.sell_price || 0} />
                                </IntlProvider>
                              </td>
                              <td>
                                <IntlProvider locale='id'>
                                  Rp.{' '}
                                  <FormattedNumber
                                    value={
                                      (treat.product?.sell_price || 0) * (treat.product?.qty || 0)
                                    }
                                  />
                                </IntlProvider>
                              </td>
                              {!isComplete && (
                                <td>
                                  <button
                                    className='btn btn-sm'
                                    // disabled={form.treatment?.length === 1}
                                    onClick={() => {
                                      swal
                                        ?.fire({
                                          html: 'Apakah anda yakin ingin menghapus treatment ini?',
                                          icon: 'warning',
                                          buttonsStyling: false,
                                          confirmButtonText: 'Ya, hapus!',
                                          cancelButtonText: 'Tidak, batal',
                                          showCancelButton: true,
                                          customClass: {
                                            confirmButton: 'btn fw-bold btn-danger',
                                            cancelButton: 'btn fw-bold btn-active-light-primary',
                                          },
                                        })
                                        .then(async (value) => {
                                          if (value.isConfirmed) {
                                            handleDeleteTreatment(treat.product?.varian_sku || '')
                                          }
                                        })
                                    }}
                                  >
                                    <i className='fa fa-close fs-4 text-danger'></i>
                                  </button>
                                </td>
                              )}
                            </tr>
                          ))}
                          <tr>
                            <td colSpan={4} className='text-end fw-bold'>
                              Total
                            </td>
                            <td className='fw-bold'>
                              <IntlProvider locale='id'>
                                Rp.{' '}
                                <FormattedNumber
                                  value={
                                    form.treatment.reduce(
                                      (partialSum, a) =>
                                        partialSum +
                                        (a.product?.sell_price || 0) * (a.product?.qty || 0),
                                      0
                                    ) || 0
                                  }
                                />
                              </IntlProvider>
                            </td>
                          </tr>
                        </tbody>
                        {/* end::Table body */}
                      </table>
                    )}
                    {!isComplete && (
                      <div className='d-flex justify-content-center mt-5'>
                        <button className='btn btn-primary w-25 btn-sm' onClick={() => showModal()}>
                          Tambah Treatment
                        </button>
                      </div>
                    )}
                  </div>
                  <div className='col-12'>
                    <div className='form-check form-switch form-check-custom form-check-solid d-flex flex-column align-items-start'>
                      <label htmlFor='name' className='form-label mt-5'>
                        Perbantuan{' '}
                        <span className='fw-light'>
                          (Check jika ingin mencari therapist di outlet lain untuk perbantuan)
                        </span>
                      </label>
                      <input
                        className='form-check-input'
                        type='checkbox'
                        checked={help}
                        onChange={(e) => {
                          setHelp(e.target.checked)
                          if (!e.target.checked) {
                            setSelectedOutlet(null)
                          }
                        }}
                        disabled={isComplete}
                      />
                    </div>
                  </div>
                  {help && (
                    <div className='col-12'>
                      <label htmlFor='name' className='required form-label mt-5'>
                        Pilih Outlet
                      </label>
                      <DropdownSelectAsyncPaginate
                        className='min-w-250px'
                        key={'outlets'}
                        loadOptions={loadOptions}
                        value={selectedOutlet}
                        onChange={(newValue) => setSelectedOutlet(newValue)}
                        placeholder='Search'
                        // isDisabled={Boolean(
                        //   currentUser?.detail_data?.outlet?.outlet_id &&
                        //     currentUser?.detail_data?.outlet?.outlet_name
                        // )}
                      />
                    </div>
                  )}
                  <div className='col-12'>
                    <label htmlFor='name' className='required form-label mt-5'>
                      Pilih Terapis
                    </label>
                    <Select
                      styles={{
                        control: (provided) => ({
                          ...provided,
                          border: 'none',
                        }),
                      }}
                      isDisabled={isComplete}
                      options={
                        filteredTherapist().map((tr) => ({
                          label: `${tr.employee?.fullname} (${tr.employee?.nickname})`,
                          value: tr.employee?.guid,
                          isAvailable: tr.is_available,
                          data: tr,
                        })) as any
                      }
                      placeholder='Search'
                      value={form.therapist}
                      isOptionDisabled={(opt) => !opt.isAvailable}
                      onChange={(value) => setForm({...form, therapist: value})}
                      components={{
                        IndicatorSeparator: null,
                        DropdownIndicator: null,
                        Control: (props) => (
                          <components.Control
                            {...props}
                            className={clsx(
                              props.className,
                              'form-select form-select-solid py-0 px-1 border-0'
                            )}
                          />
                        ),
                        // Option: (props) => {
                        //   return (
                        //     <components.Option {...props}>
                        //       <div className='d-flex flex-row justify-content-between'>
                        //         {props.children}
                        //         {!props.data?.isAvailable && (
                        //           <span className='text-danger text-xs'>Tidak Tersedia</span>
                        //         )}
                        //       </div>
                        //     </components.Option>
                        //   )
                        // },
                      }}
                    />
                  </div>
                  <div className='col-12'>
                    <div className='my-5'>
                      <label htmlFor='name' className='required form-label'>
                        Cabin
                      </label>
                      <DropdownFacility
                        value={{label: form.cabin, value: form.cabin?.toLowerCase()}}
                        onBlur={() => {}}
                        onChange={(newValue) => {
                          setForm({...form, cabin: newValue?.label})
                          // setFieldValue('room_type', newValue)
                          // setTimeout(() => {
                          //   setFieldTouched('room_type', !Boolean(newValue))
                          // })
                        }}
                        isDisabled={order?.type_order === 'walk in' || isComplete}
                        options={[
                          {
                            label: 'Cabin',
                            value: 'cabin',
                          },
                          {
                            label: 'In Room',
                            value: 'in-room',
                          },
                        ]}
                      />
                    </div>
                  </div>
                  <div className='col-12'>
                    <div className='mb-5'>
                      <label htmlFor='name' className='form-label'>
                        Keterangan
                      </label>
                      <textarea
                        id='name'
                        className='form-control form-control-solid'
                        placeholder='Type here'
                        onChange={(e) => setForm({...form, note: e.target.value})}
                        disabled={isComplete}
                      >
                        {form.note}
                      </textarea>
                    </div>
                  </div>
                  {order?.status_booking?.toLowerCase() === 'complete' && (
                    <div className='col-12'>
                      <div className='mb-5'>
                        <label htmlFor='name' className='form-label'>
                          Tipe Pembayaran
                        </label>
                        <div>
                          <textarea
                            id='name'
                            className='form-control form-control-solid'
                            placeholder='Type here'
                            onChange={(e) => setForm({...form, note: e.target.value})}
                            disabled={isComplete}
                          >
                            {bookingDetail?.transaction?.payment?.payment_channel_name || '-'}
                          </textarea>
                        </div>
                      </div>
                    </div>
                  )}
                  <hr />
                  <div className='col-12'>
                    <div className='row'>
                      <div className='col-6'></div>
                      <div className='col-6'>
                        <div className='d-flex justify-content-end gap-3'>
                          {!isComplete && (
                            <>
                              <button
                                className='btn btn-primary'
                                // disabled={form.therapist == null}
                                onClick={handleAssignTherapist}
                              >
                                {isUpdate ? 'Update' : buttonText}
                              </button>
                              <button
                                className='btn btn-danger'
                                onClick={() => {
                                  swal
                                    ?.fire({
                                      html: 'Apakah anda yakin ingin membatalkan order ini?',
                                      icon: 'warning',
                                      buttonsStyling: false,
                                      confirmButtonText: 'Ya, batalkan!',
                                      cancelButtonText: 'Tidak',
                                      showCancelButton: true,
                                      customClass: {
                                        confirmButton: 'btn fw-bold btn-danger',
                                        cancelButton: 'btn fw-bold btn-active-light-primary',
                                      },
                                    })
                                    .then(async (value) => {
                                      if (value.isConfirmed) {
                                        cancelOrder()
                                      }
                                    })
                                }}
                              >
                                Cancel Order
                              </button>
                            </>
                          )}
                          <button className='btn btn-secondary' onClick={closeModal}>
                            {isComplete ? 'Close' : 'Cancel'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>
      {show && (
        <SelectTreatmentModal
          outlet_id={order?.outlet?.guid || ''}
          ids='assign'
          prevData={form.treatment?.map(
            (x) =>
              ({
                product: {...x.product},
                sku: x.product?.varian_sku,
                price: [
                  {
                    sell_price: x.product?.sell_price,
                  },
                ],
                // sell_price: x.product?.sell_price,
                qty: x.product?.qty,
              } as ProductPrice)
          )}
          onSave={(data: Array<ProductPrice>) => {
            setForm({
              ...form,
              treatment: data.map((x) => {
                const obj = {
                  book_detail_guid: null,
                  product: {
                    ...x.product,
                    sell_price: x.price?.[0]?.sell_price,
                    varian_sku: x.sku,
                    qty: x.qty,
                  },
                }

                return obj as any
              }),
            })
            closeSelectTreatment()
          }}
        />
      )}
    </>
  )
}

export {AssignTherapistModal}
