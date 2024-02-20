import { FC, useState } from 'react'
import * as Yup from 'yup'
import { FormikProvider, useFormik } from 'formik'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { toast } from 'react-toastify'
import { Spinner } from 'react-bootstrap'
import { ModalProvider } from '../core/_ModalProvider'
import { SingleDatePicker } from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import moment from 'moment'
import clsx from 'clsx'
import { useReportTransaction } from '../core/RequestProvider'
import { closingReportTransaction } from '../core/_requests'
import { useSwal } from '@/app/core/SwalProvider'

type Props = {
  id: string
  closeModal: () => void
}


const paymentInvoiceScheme = Yup.object().shape({
})

const paymentInvoiceInitialValue = {
  outlet_guid: '',
  start_date: moment().local().format('yyyy-MM-DD[T]00:00:00.000')+'Z',
  end_date: moment().local().format('yyyy-MM-DD[T]23:59:00.000')+'Z',
  close_date: '',
  transaction_summary: {
    total_transaction: 0,
    total_treatment: 0,
    total_gross_sales: 0,
    total_discount_product: 0,
    total_discount_transaction: 0,
    total_subtotal: 0,
    total_revenue_exclude_tax_service: 0,
    total_rounding: 0,
    total_grandtotal: 0,
    revenue_share_outlet: 0,
    revenue_share_partner: 0,
    service_share_outlet: 0,
    service_share_partner: 0,
    total_tax: 0,
    total_service: 0,
    total_walk_in: 0,
    total_guest_hotel: 0,
    total_cabin: 0,
    total_in_room: 0,
    total_gender_male: 0,
    total_gender_female: 0,
    total_gender_not_mentioned: 0
  },
  transaction_id: [
    '',
  ]
}

const CloseForm: FC<Props> = ({ id, closeModal }) => {

  const { start, setStart, end, setEnd, reportTransactionResponse, setInit } = useReportTransaction()
  const { swal } = useSwal()
  const [isLoading, setLoading] = useState(false)

  const formik = useFormik({
    validationSchema: paymentInvoiceScheme,
    initialValues: paymentInvoiceInitialValue,
    validateOnBlur: false,
    validateOnChange: false,
    onSubmit: async (values) => {
      setLoading(true)
      values!.outlet_guid = reportTransactionResponse?.outlet?.outlet_guid!
      values!.start_date =  moment(start).format('YYYY-MM-DD') + `T${start? (moment(start).format('HH:mm')) : '00:00'}:00.000Z`
      values!.end_date = moment(end).format('YYYY-MM-DD') + `T${end? (moment(end).format('HH:mm')) : '23:59'}:00.000Z`
      // values!.close_date = (values.close_date? (values.close_date.replaceAll('T00:00:00.000Z', '') + 'T00:00:00.000Z') : (moment().format('YYYY-MM-DD').replaceAll('T00:00:00.000Z', '')+'T00:00:00.000Z')) 
      values!.transaction_id = reportTransactionResponse?.transaction_id!
      values!.transaction_summary = {
        total_transaction: reportTransactionResponse?.transaction_summary?.total_transaction || 0,
        total_treatment: reportTransactionResponse?.transaction_summary?.total_treatment || 0,
        total_gross_sales: reportTransactionResponse?.transaction_summary?.total_gross_sales || 0,
        total_discount_product: reportTransactionResponse?.transaction_summary?.total_discount_product || 0,
        total_discount_transaction: reportTransactionResponse?.transaction_summary?.total_discount_transaction || 0,
        total_subtotal: reportTransactionResponse?.transaction_summary?.total_subtotal || 0,
        total_revenue_exclude_tax_service: reportTransactionResponse?.transaction_summary?.total_revenue_exclude_tax_service || 0,
        total_rounding: reportTransactionResponse?.transaction_summary?.total_rounding || 0,
        total_grandtotal: reportTransactionResponse?.transaction_summary?.total_grandtotal || 0,
        revenue_share_outlet: reportTransactionResponse?.transaction_summary?.revenue_share_outlet || 0,
        revenue_share_partner: reportTransactionResponse?.transaction_summary?.revenue_share_partner || 0,
        service_share_outlet: reportTransactionResponse?.transaction_summary?.service_share_outlet || 0,
        service_share_partner: reportTransactionResponse?.transaction_summary?.service_share_partner || 0,
        total_tax: reportTransactionResponse?.transaction_summary?.total_tax || 0,
        total_service: reportTransactionResponse?.transaction_summary?.total_service || 0,
        total_walk_in: reportTransactionResponse?.transaction_summary?.total_walk_in || 0,
        total_guest_hotel: reportTransactionResponse?.transaction_summary?.total_guest_hotel || 0,
        total_cabin: reportTransactionResponse?.transaction_summary?.total_cabin || 0,
        total_in_room: reportTransactionResponse?.transaction_summary?.total_in_room || 0,
        total_gender_male: reportTransactionResponse?.transaction_summary?.total_gender_male || 0,
        total_gender_female: reportTransactionResponse?.transaction_summary?.total_gender_female || 0,
        total_gender_not_mentioned: reportTransactionResponse?.transaction_summary?.total_gender_not_mentioned || 0,
      }
      
      closingReportTransaction({...values, close_date: (values.close_date? (values.close_date.replaceAll('T00:00:00.000Z', '') + 'T00:00:00.000Z') : (moment().format('YYYY-MM-DD').replaceAll('T00:00:00.000Z', '')+'T00:00:00.000Z'))})
        .then((data) => {
          if (data?.response?.code === RESP.SUCCESS) {
            setStart(null)
            setEnd(null)
            setInit(false)
            closeModal()
            setFieldValue('close_date', '')
            swal!.fire({
              title: 'Close success',
              icon: 'success',
              buttonsStyling: false,
              confirmButtonText: 'Ok',
              customClass: {
                confirmButton: 'btn fw-bold btn-primary',
              },
            })
            // navigate('/invoice/sales-invoice/list')
            return
          }

          toast.error(data?.response?.message_en)
        })
        .catch((err) => console.error(err))
        .finally(() => {
          setLoading(false)
        })
    },
  })

  const {
    handleChange,
    handleBlur,
    values,
    errors,
    handleSubmit,
    setValues,
    setFieldValue,
  } = formik


  return (
    <ModalProvider>
      <FormikProvider value={formik}>
        <form className='form d-flex flex-column flex-row' onSubmit={handleSubmit}>
          <div className='row'>
            <div className='col-12 mb-5'>
              <label className='required form-label'>Cashier Closing Date</label>
              <div className='d-flex align-items-center position-relative w-100'>
                <SingleDatePicker
                  startDate={moment().format('MM/DD/yyyy')}
                  placeholder='Select Date From'
                  onCallback={(start) => {
                    setFieldValue('close_date', moment(start).format('yyyy-MM-DD'))
                  }}
                  customInput={
                    <div className='position-relative w-100'>
                      <span
                        className={clsx('form-control w-100 pe-10')}
                        style={{ zIndex: 1 }}
                      >
                        {values.close_date
                          ? moment(values.close_date).format('DD MMMM yyyy')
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
                    <button className='btn btn-primary' type='submit' disabled={isLoading}>
                      {isLoading ? (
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
