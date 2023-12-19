import { FC, useMemo } from 'react'
import { formatRupiah, removeDots } from '@/app/utils'
import * as Yup from 'yup'
import { FormikProvider, useFormik } from 'formik'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { Spinner } from 'react-bootstrap'
import { ModalProvider } from '../core/_ModalProvider'
import { SingleDatePicker } from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import moment from 'moment'
import clsx from 'clsx'

type Props = {
  id: string
  closeModal: () => void
}


const paymentInvoiceScheme = Yup.object().shape({
  Amount: Yup.string().required('Amount tidak boleh kosong'),
})

const paymentInvoiceInitialValue = {
  invoice_id: '',
  Amount: 0,
  Memo: '',
  date: ''
}

const CloseForm: FC<Props> = ({ id, closeModal }) => {
  const navigate = useNavigate()

  const formik = useFormik({
    validationSchema: paymentInvoiceScheme,
    initialValues: paymentInvoiceInitialValue,
    validateOnBlur: false,
    validateOnChange: false,
    onSubmit: async (values) => {
      setSubmitting(true)
      values.invoice_id = id
     
      // createSalesInvoicePayment(values)
      //   .then((data) => {
      //     if (data?.response?.code === RESP.SUCCESS) {
      //       closeModal()
      //       navigate('/invoice/sales-invoice/list')
      //       return
      //     }

      //     toast.error(data?.response?.message_en)
      //   })
      //   .catch((err) => console.error(err))
      //   .finally(() => {
      //     setSubmitting(false)
      //   })
    },
  })

  const {
    handleChange,
    handleBlur,
    values,
    errors,
    handleSubmit,
    setValues,
    isSubmitting,
    setSubmitting,
  } = formik

  const getValue = useMemo(() => {
    const inNum = parseInt(removeDots(values.Amount?.toString() || '0'))
    return formatRupiah(inNum ?? 0)
  }, [values.Amount])

  const handleAmount = (event) => {
    let value = parseFloat(event.target.value?.replaceAll('.', ''))
    if (isNaN(value)) {
      value = 0
    }
    let price = value
    if (!price) {
      price = 0
    }

    setValues({ ...values, Amount: price })
  }

  return (
    <ModalProvider>
      <FormikProvider value={formik}>
        <form className='form d-flex flex-column flex-row' onSubmit={handleSubmit}>
          <div className='row'>
            <div className='col-12 mb-5'>
            <label className='required form-label'>Cashier Closing Date</label>
            <div className='d-flex align-items-center position-relative w-100'>
              <SingleDatePicker
                startDate={moment().format('MM/dd/yyyy')}
                placeholder='Select Date From'
                onCallback={(start) => {
                  // setFieldValue('start_of_contract', moment(start).format('yyyy-MM-DD'))
                }}
                customInput={
                  <div className='position-relative w-100'>
                    <span
                      className={clsx('form-control w-100 pe-10')}
                      style={{ zIndex: 1 }}
                    >
                      {values.date
                        ? moment(values.date).format('DD MMMM yyyy')
                        : moment().format('DD MMMM yyyy')}
                    </span>
                    <input
                      type='text'
                      className='position-absolute form-control w-100 h-100 pe-10'
                      style={{ opacity: 0, zIndex: 2, left: 0, top: 0 }}
                      readOnly={true}
                    />
                  </div>
                }
              />
              <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
            </div>
            </div>
            <div className='col-12'>
              <div className='row'>
                <div className='col-6' />
                <div className='col-6'>
                  <div className='d-flex justify-content-end gap-3'>
                    <button className='btn btn-primary' type='submit' disabled={isSubmitting}>
                      {isSubmitting ? (
                        <Spinner animation='border' color='white' size='sm' />
                      ) : (
                        'Ok'
                      )}</button>
                    <button className='btn btn-secondary' type='button' onClick={closeModal}>
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </form>
      </FormikProvider>
    </ModalProvider>
  )
}

export default CloseForm
