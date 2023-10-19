import moment, {Moment} from 'moment'
import {FC, useEffect, useState} from 'react'
import {Modal} from 'react-bootstrap'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {Treatment} from '../../order/core/_Mocks'
import Select, {components} from 'react-select'
import {AVAILABLE_THERAPIST, Order} from '../core/_models'
import {SelectTreatmentModal} from '../../order/components/SelectTreatmentModal'
import {useSelectTreatmentModal} from '../../order/core/_ModalProvider'
import {FilterOutlet} from '@/app/modules/outlet/core/_models'
import {getOutlets} from '@/app/modules/outlet/core/_requests'
import {BaseRequest} from '@/_metronic/helpers/crud-helper/base-request'
import {OptionType} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {BookingOrder} from '../../order-list/core/_models'

type Props = {
  show: boolean
  closeModal: () => void
  order?: BookingOrder
}

type AssignTherapistModel = {
  booking_date: Moment
  booking_time: string
  treatment: Treatment[]
  therapist?: string
  cabin?: string
  note?: string
}

const AssignTherapistModal: FC<Props> = ({show, closeModal, order}) => {
  const [form, setForm] = useState<AssignTherapistModel>({
    booking_date: moment(),
    booking_time: '',
    treatment: [],
    therapist: '',
    cabin: '',
    note: '',
  })
  const [help, setHelp] = useState<boolean>(false)
  const [outlets, setOutlets] = useState<Array<OptionType>>([])
  const {showModal, closeModal: closeSelectTreatment} = useSelectTreatmentModal()

  useEffect(() => {
    if (order) {
      updateForm(order)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [order])

  useEffect(() => {
    fetchOutlets()
  }, [])

  const updateForm = (order: BookingOrder) => {
    setForm({
      ...form,
      booking_date: moment(order.booking_date),
      booking_time: moment(order.booking_date).format('HH:mm'),
      // treatment: order?.treatment || [],
      // therapist: order?.type_facility === 'cabin' ? 'cabin' : 'in room',
      therapist: '',
      cabin: order?.type_facility === 'cabin' ? 'Cabin' : 'In Room',
      // note: order?.note,
      note: '',
    })
  }

  const getTherapist = () => {
    const therapist = AVAILABLE_THERAPIST.find((x) => x.name === form.therapist)
    return {
      label: therapist?.name,
      value: therapist?.id,
      isAvailable: therapist?.isAvailable,
    }
  }

  const fetchOutlets = async () => {
    const body = {
      filter: {
        set_name: false,
        name: '',
        set_phone_number: false,
        phone_number: '',
        set_email: false,
        email: '',
        set_brand_id: false,
        brand_id: '',
        set_group_id: false,
        group_id: '',
        set_region_id: false,
        region_id: '',
        set_city_id: false,
        city_id: '',
        set_outlet_code: false,
        outlet_code: '',
      },
      limit: 10,
      page: 1,
      order: 'created_at',
      sort: 'ASC',
    }

    getOutlets(body as BaseRequest<FilterOutlet>).then((res) => {
      const tmpOutlets = res?.response?.data?.map(
        (x) => ({label: x.name, value: x.guid} as OptionType)
      )
      setOutlets(tmpOutlets!)
    })
  }

  const renderStatus = () => {
    let statusBadge
    switch (order?.status_booking) {
      case 'unassign':
        statusBadge = <span className='badge badge-danger'>Order Unassign</span>
        break
      case 'assigned':
        statusBadge = <span className='badge badge-secondary'>Order Assigned</span>
        break
      default:
        statusBadge = <span className='badge badge-warning'>Order Perlu Konfirmasi</span>
        break
    }

    return statusBadge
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
                    <h1>Assign Terapis - Order #1293</h1>
                    <p>Booking Time : 18 September 2023 21:38:45</p>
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
                        Tanggal Booking
                      </label>
                      <DateRangePicker
                        initialSettings={{
                          singleDatePicker: true,
                          showDropdowns: true,
                          startDate: moment().format('MM/dd/yyyy'),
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
                        />
                      </div>
                    </div>
                  </div>
                  <div className='col-4'>
                    <div className='mb-5'>
                      <label htmlFor='book_date' className='required form-label'>
                        Jam Booking
                      </label>

                      <h2>{form.cabin === 'cabin' ? 'Cabin' : 'In Room'} / 072</h2>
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
                            <th className='min-w-120px'>Harga</th>
                            <th className='min-w-120px'></th>
                          </tr>
                        </thead>
                        {/* end::Table head */}
                        {/* begin::Table body */}
                        <tbody>
                          {form.treatment.map((treat) => (
                            <tr key={treat.id}>
                              <td>{treat.name}</td>
                              <td>{treat.duration} menit</td>
                              <td>
                                <IntlProvider locale='id'>
                                  Rp. <FormattedNumber value={treat.price || 0} />
                                </IntlProvider>
                              </td>
                              <td>
                                <button className='btn btn-sm'>
                                  <i className='fa fa-close fs-4 text-danger'></i>
                                </button>
                              </td>
                            </tr>
                          ))}
                          <tr>
                            <td colSpan={2} className='text-end fw-bold'>
                              Total
                            </td>
                            <td className='fw-bold'>
                              <IntlProvider locale='id'>
                                Rp.{' '}
                                <FormattedNumber
                                  value={
                                    form.treatment.reduce(
                                      (partialSum, a) => partialSum + (a.price || 0),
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
                    <div className='d-flex justify-content-center mt-5'>
                      <button className='btn btn-primary w-25 btn-sm' onClick={() => showModal()}>
                        Tambah Treatment
                      </button>
                    </div>
                  </div>
                  <div className='col-12'>
                    <div className='form-check form-switch form-check-custom form-check-solid d-flex flex-column align-items-start'>
                      <label htmlFor='name' className='required form-label mt-5'>
                        Perbantuan{' '}
                        <span className='fw-light'>
                          (Check jika ingin mencari therapist di outlet lain untuk perbantuan)
                        </span>
                      </label>
                      <input
                        className='form-check-input'
                        type='checkbox'
                        checked={help}
                        onChange={(e) => setHelp(e.target.checked)}
                      />
                    </div>
                  </div>
                  {help && (
                    <div className='col-12'>
                      <label htmlFor='name' className='required form-label mt-5'>
                        Pilih Outlet
                      </label>
                      <Select
                        options={outlets as any[]}
                        isOptionDisabled={(opt) => opt.isAvailable || false}
                        placeholder='Search'
                        // value={form.therapist ? getTherapist() : null}
                        // onChange={(value) => setForm({...form, therapist: value?.label})}
                        components={{
                          IndicatorSeparator: null,
                        }}
                      />
                    </div>
                  )}
                  <div className='col-12'>
                    <label htmlFor='name' className='required form-label mt-5'>
                      Pilih Terapis
                    </label>
                    <Select
                      options={AVAILABLE_THERAPIST.map((tr) => ({
                        label: tr.name,
                        value: tr.id,
                        isAvailable: tr.isAvailable,
                      }))}
                      isOptionDisabled={(opt) => opt.isAvailable || false}
                      placeholder='Search'
                      value={form.therapist ? getTherapist() : null}
                      onChange={(value) => setForm({...form, therapist: value?.label})}
                      components={{
                        IndicatorSeparator: null,
                        Option: (props) => {
                          return (
                            <components.Option {...props}>
                              <div className='d-flex flex-row justify-content-between'>
                                {props.children}
                                {props.data?.isAvailable && (
                                  <span className='text-danger text-xs'>Tidak Tersedia</span>
                                )}
                              </div>
                            </components.Option>
                          )
                        },
                      }}
                    />
                  </div>
                  <div className='col-12'>
                    <div className='my-5'>
                      <label htmlFor='name' className='required form-label'>
                        Cabin
                      </label>
                      <input
                        type='text'
                        id='name'
                        className='form-control form-control-solid'
                        placeholder='Tag'
                        value={form.cabin}
                        onChange={(e) => setForm({...form, cabin: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className='col-12'>
                    <div className='mb-5'>
                      <label htmlFor='name' className='required form-label'>
                        Keterangan
                      </label>
                      <textarea
                        id='name'
                        className='form-control form-control-solid'
                        placeholder='Type here'
                        onChange={(e) => setForm({...form, note: e.target.value})}
                      >
                        {form.note}
                      </textarea>
                    </div>
                  </div>
                  <hr />
                  <div className='col-12'>
                    <div className='row'>
                      <div className='col-6'></div>
                      <div className='col-6'>
                        <div className='d-flex justify-content-end gap-3'>
                          <button className='btn btn-primary'>Assign</button>
                          <button className='btn btn-danger'>Cancel Order</button>
                          <button className='btn btn-secondary' onClick={closeModal}>
                            Cancel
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
      {/* <SelectTreatmentModal
        outlet_id=''
        prevData={form.treatment}
        onSave={(data: Treatment[]) => {
          setForm({...form, treatment: data})
          closeSelectTreatment()
        }}
      /> */}
    </>
  )
}

export {AssignTherapistModal}
