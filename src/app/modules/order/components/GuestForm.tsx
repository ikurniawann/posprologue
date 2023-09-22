import moment from 'moment'
import {FC, useState} from 'react'
import {useSelectTreatmentModal} from '../core/_ModalProvider'
import {SelectTreatmentModal} from './SelectTreatmentModal'
import {Treatment} from '../core/_Mocks'
import {FormattedNumber, IntlProvider} from 'react-intl'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import * as Yup from 'yup'
import {Formik, FormikValues} from 'formik'
import {BookingSuccessModal} from './BookingSuccessModal'

const guestFormSchemes = Yup.object().shape({
  name: Yup.string().nullable(),
  phone_number: Yup.string().nullable(),
  room_number: Yup.string().required('Nomor kamar tidak boleh kosong'),
  room_type: Yup.string().required('Jenis kamar tidak boleh kosong'),
  booking_date: Yup.string().required('Tanggal booking tidak boleh kosong'),
  booking_time: Yup.string().required('Jam booking tidak boleh kosong'),
})

const guestFormInitialValues = {
  name: '',
  phone_number: '',
  room_number: '',
  room_type: '',
  booking_date: '',
  booking_time: '',
}

const GuestForm: FC = () => {
  const {showModal, showSuccessModal, closeModal, closeSuccessModal} = useSelectTreatmentModal()
  const [treatments, setTreatments] = useState<Treatment[]>([])
  const [bookDate, setBookDate] = useState(null)

  const onClickShowTreatment = () => {
    showModal()
  }

  const onSubmit = (values: FormikValues) => {
    showSuccessModal()
  }

  return (
    <>
      <Formik
        initialValues={guestFormInitialValues}
        validationSchema={guestFormSchemes}
        onSubmit={onSubmit}
      >
        {({values, handleChange, handleBlur, touched, errors, handleReset, setFieldValue}) => (
          <>
            <div className='row'>
              <div className='col-6'>
                <div className='mb-5'>
                  <label htmlFor='name' className='form-label'>
                    Nama <i className='text-muted'>(Optional)</i>
                  </label>
                  <input
                    type='text'
                    id='name'
                    className='form-control form-control-solid'
                    placeholder='John'
                    value={values.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {touched.name && errors.name && (
                    <div className='fv-plugins-message-container'>
                      <div className='fv-help-block'>
                        <span role='alert'>{errors.name}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className='col-6'>
                <div className='mb-5'>
                  <label htmlFor='phone' className='form-label'>
                    No. HP <i className='text-muted'>(Optional)</i>
                  </label>
                  <input
                    type='text'
                    id='phone'
                    className='form-control form-control-solid'
                    placeholder='628000xxxxxx'
                    value={values.phone_number}
                    onChange={(e) => setFieldValue('phone_number', e.target.value)}
                    onBlur={handleBlur}
                  />
                  {touched.phone_number && errors.phone_number && (
                    <div className='fv-plugins-message-container'>
                      <div className='fv-help-block'>
                        <span role='alert'>{errors.phone_number}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className='col-12'>
                <div className='mb-5'>
                  <label htmlFor='room_number' className='required form-label'>
                    Nomor Kamar Hotel
                  </label>
                  <input
                    type='text'
                    id='room_number'
                    className='form-control form-control-solid'
                    placeholder='701'
                    value={values.room_number}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {touched.room_number && errors.room_number && (
                    <div className='fv-plugins-message-container'>
                      <div className='fv-help-block'>
                        <span role='alert'>{errors.room_number}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className='col-12'>
                <div className='mb-5'>
                  <label htmlFor='room_type' className='required form-label'>
                    Jenis Kamar
                  </label>
                  <select
                    id='room_type'
                    className='form-select form-select-solid'
                    aria-label='Select example'
                    value={values.room_type}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  >
                    <option value='1' selected>
                      Cabin
                    </option>
                    <option value='2'>In Room</option>
                  </select>
                  {touched.room_type && errors.room_type && (
                    <div className='fv-plugins-message-container'>
                      <div className='fv-help-block'>
                        <span role='alert'>{errors.room_type}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className='col-6'>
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
                      setFieldValue('booking_date', start.format('DD MMMM yyyy'))
                    }}
                  >
                    <div className='d-flex align-items-center position-relative w-100'>
                      <input
                        type='text'
                        id='book_date'
                        className='form-control form-control-solid w-100 pe-10'
                        placeholder={moment().format('DD MMMM yyyy')}
                        value={values.booking_date}
                        readOnly
                      />
                      <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                    </div>
                  </DateRangePicker>
                  {touched.booking_date && errors.booking_date && (
                    <div className='fv-plugins-message-container'>
                      <div className='fv-help-block'>
                        <span role='alert'>{errors.booking_date}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className='col-6'>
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
                      value={values.booking_time}
                      onChange={(e) => setFieldValue('booking_time', e.target.value)}
                      onBlur={handleBlur}
                    />
                    {/* <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i> */}
                  </div>
                  {touched.booking_time && errors.booking_time && (
                    <div className='fv-plugins-message-container'>
                      <div className='fv-help-block'>
                        <span role='alert'>{errors.booking_time}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
              <div className='col-12'>
                <div className='mb-5 d-flex flex-column'>
                  <div className='d-flex justify-content-between align-items-center mb-3'>
                    <label className='required form-label'>Treatment</label>
                    <button
                      className='btn btn-icon bg-primary btn-sm text-white'
                      onClick={onClickShowTreatment}
                    >
                      <i className='bi-plus fs-3'></i>
                    </button>
                  </div>

                  {treatments?.length === 0 && (
                    <div className='btn btn-outline btn-outline-dashed btn-outline-default p-7 border-primary d-flex flex-row justify-content-center'>
                      <button
                        className='btn d-flex flex-row align-items-center gap-2'
                        onClick={onClickShowTreatment}
                      >
                        <div className='bg-primary text-white w-25px h-25px rounded'>
                          <i className='bi-plus fs-3'></i>
                        </div>
                        <span className='ms-3'>Pilih Treatment</span>
                      </button>
                    </div>
                  )}
                  {treatments?.length > 0 && (
                    <table className='table table-row-dashed table-row-gray-300 align-middle gs-0 gy-4'>
                      {/* begin::Table head */}
                      <thead>
                        <tr className='fw-bold text-muted'>
                          <th className='min-w-150px'>Treatment</th>
                          <th className='min-w-140px'>Durasi</th>
                          <th className='min-w-120px'>Harga</th>
                        </tr>
                      </thead>
                      {/* end::Table head */}
                      {/* begin::Table body */}
                      <tbody>
                        {treatments.map((treat) => (
                          <tr key={treat.id}>
                            <td>{treat.name}</td>
                            <td>{treat.duration} menit</td>
                            <td>
                              <IntlProvider locale='id'>
                                Rp. <FormattedNumber value={treat.price || 0} />
                              </IntlProvider>
                            </td>
                          </tr>
                        ))}
                        <tr>
                          <td colSpan={2} className='text-end'>
                            Total
                          </td>
                          <td>
                            <IntlProvider locale='id'>
                              Rp.{' '}
                              <FormattedNumber
                                value={
                                  treatments.reduce(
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
                </div>
              </div>
              <div className='col-12'>
                <button
                  className='btn btn-sm btn-primary w-100'
                  //   disabled={!isValid || treatments.length === 0}
                  onClick={onSubmit}
                >
                  Book
                </button>
              </div>
            </div>
            <BookingSuccessModal
              onReserve={() => {
                handleReset()
                setTreatments([])
                closeSuccessModal()
              }}
            />
          </>
        )}
      </Formik>
      <SelectTreatmentModal
        prevData={treatments}
        onSave={(data: Treatment[]) => {
          setTreatments(data)
          closeModal()
        }}
      />
    </>
  )
}

export default GuestForm
