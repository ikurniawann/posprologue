import moment from 'moment'
import {FC, useState} from 'react'
import {useSelectTreatmentModal} from '../core/_ModalProvider'
import {SelectTreatmentModal} from './SelectTreatmentModal'
import {Treatment} from '../core/_Mocks'
import {FormattedNumber, IntlProvider} from 'react-intl'
import DateRangePicker from 'react-bootstrap-daterangepicker'

const WalkInForm: FC = () => {
  const {showModal, closeModal} = useSelectTreatmentModal()
  const [treatments, setTreatments] = useState<Treatment[]>([])
  const [bookDate, setBookDate] = useState(null)

  const onClickShowTreatment = () => {
    showModal()
  }

  return (
    <>
      <div className='row'>
        <div className='col-6'>
          <div className='mb-5'>
            <label htmlFor='name' className='required form-label'>
              Nama
            </label>
            <input
              type='email'
              id='name'
              className='form-control form-control-solid'
              placeholder='John'
            />
          </div>
        </div>
        <div className='col-6'>
          <div className='mb-5'>
            <label htmlFor='phone' className='required form-label'>
              No. HP
            </label>
            <input
              type='phone'
              inputMode='tel'
              id='phone'
              className='form-control form-control-solid'
              placeholder='628000xxxxxx'
            />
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
            />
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
              disabled
            >
              <option value='1' selected>
                Cabin
              </option>
              <option value='2'>In Room</option>
            </select>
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
                setBookDate(start.format('DD MMMM yyyy'))
              }}
            >
              <div className='d-flex align-items-center position-relative w-100'>
                <input
                  type='text'
                  id='book_date'
                  className='form-control form-control-solid w-100 pe-10'
                  placeholder={moment().format('DD MMMM yyyy')}
                  value={bookDate ? bookDate : ''}
                  readOnly
                />
                <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
              </div>
            </DateRangePicker>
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
              />
              {/* <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i> */}
            </div>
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
                            treatments.reduce((partialSum, a) => partialSum + (a.price || 0), 0) ||
                            0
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
          <button className='btn btn-sm btn-primary w-100'>Book</button>
        </div>
      </div>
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

export default WalkInForm
