import { FC } from 'react'
import * as Yup from 'yup'
import { FormikProvider, useFormik } from 'formik'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { toast } from 'react-toastify'
import { Spinner } from 'react-bootstrap'
import { SingleDatePicker } from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import moment from 'moment'
import clsx from 'clsx'
// import { useReportTransaction } from '../core/RequestProvider'
// import { closingReportTransaction } from '../core/_requests'
import { useSwal } from '@/app/core/SwalProvider'
import { ModalProvider } from '@/app/modules/report-transaction/core/_ModalProvider'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'

type Props = {
  id: string
  closeModal: () => void
}


const paymentInvoiceScheme = Yup.object().shape({
})

const paymentInvoiceInitialValue = {
  outlet_guid: '',
  start_date: moment().toDate(),
  end_date: moment().toDate(),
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
    service_share_partner: 0
  },
  transaction_id: [
    '',
  ]
}

const ChangePasswordForm: FC<Props> = ({ id, closeModal }) => {

  // const { start, setStart, end, setEnd, reportTransactionResponse } = useReportTransaction()
  const { swal } = useSwal()

  const formik = useFormik({
    validationSchema: paymentInvoiceScheme,
    initialValues: paymentInvoiceInitialValue,
    validateOnBlur: false,
    validateOnChange: false,
    onSubmit: async (values) => {
      setSubmitting(true)
      // values!.outlet_guid = reportTransactionResponse?.outlet?.outlet_guid!
      // values!.start_date = start?.toDate()!
      // values!.end_date = end?.toDate()!
      // values!.close_date = (values.close_date? (values.close_date + 'T00:00:00.000Z') : moment().format('YYYY-MM-DDT00:00:00.000Z')) 
      // values!.transaction_id = reportTransactionResponse?.transaction_id!
      // values!.transaction_summary = {
      //   total_transaction: reportTransactionResponse?.transaction_summary?.total_transaction || 0,
      //   total_treatment: reportTransactionResponse?.transaction_summary?.total_treatment || 0,
      //   total_gross_sales: reportTransactionResponse?.transaction_summary?.total_gross_sales || 0,
      //   total_discount_product: reportTransactionResponse?.transaction_summary?.total_discount_product || 0,
      //   total_discount_transaction: reportTransactionResponse?.transaction_summary?.total_discount_transaction || 0,
      //   total_subtotal: reportTransactionResponse?.transaction_summary?.total_subtotal || 0,
      //   total_revenue_exclude_tax_service: reportTransactionResponse?.transaction_summary?.total_revenue_exlcude_tax_service || 0,
      //   total_rounding: reportTransactionResponse?.transaction_summary?.total_rounding || 0,
      //   total_grandtotal: reportTransactionResponse?.transaction_summary?.total_grandtotal || 0,
      //   revenue_share_outlet: reportTransactionResponse?.transaction_summary?.revenue_share_outlet || 0,
      //   revenue_share_partner: reportTransactionResponse?.transaction_summary?.revenue_share_partner || 0,
      //   service_share_outlet: reportTransactionResponse?.transaction_summary?.service_share_outlet || 0,
      //   service_share_partner: reportTransactionResponse?.transaction_summary?.service_share_partner || 0
      // }

      // closingReportTransaction(values)
      //   .then((data) => {
      //     if (data?.response?.code === RESP.SUCCESS) {
      //       setStart(null)
      //       setEnd(null)
      //       closeModal()
      //       swal!.fire({
      //         title: 'Close success',
      //         icon: 'success',
      //         buttonsStyling: false,
      //         confirmButtonText: 'Ok',
      //         customClass: {
      //           confirmButton: 'btn fw-bold btn-primary',
      //         },
      //       })
      //       // navigate('/invoice/sales-invoice/list')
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
    setFieldValue,
    isSubmitting,
    setSubmitting,
  } = formik


  return (
    <ModalProvider>
      <FormikProvider value={formik}>
        <form className='form d-flex flex-column flex-row' onSubmit={handleSubmit}>
          <div className='row'>
            <div className='col-12 mb-5'>
            <div className='mb-5'>
            <InputGroup
              label='Kata Sandi Baru'
              type='password'
              placeholder='Kata Sandi Baru'
              isValid={Boolean(values.new_password)}
              errorMessage={
                !Boolean(values.new_password) && touched?.new_password
                  ? errors?.new_password?.toString()
                  : ''
              }
              value={values.new_password}
              onChange={handleChange('new_password')}
              onBlur={handleBlur('new_password')}
              // icon='/media/svg/orders/user.svg'
            />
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

export default ChangePasswordForm
