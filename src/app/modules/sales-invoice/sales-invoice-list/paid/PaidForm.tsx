import { FC, useMemo } from 'react'
import { formatRupiah, removeDots } from '@/app/utils'
import { ModalProvider } from '../../core/_ModalProvider'
import * as Yup from 'yup'
import { FormikProvider, useFormik } from 'formik'
import { createSalesInvoicePayment } from '../../core/_requests'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { Spinner } from 'react-bootstrap'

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
  Memo: ''
}

const PaidForm: FC<Props> = ({ id, closeModal }) => {
  const navigate = useNavigate()

  const formik = useFormik({
    validationSchema: paymentInvoiceScheme,
    initialValues: paymentInvoiceInitialValue,
    validateOnBlur: false,
    validateOnChange: false,
    onSubmit: async (values) => {
      setSubmitting(true)
      values.invoice_id = id
     
      createSalesInvoicePayment(values)
        .then((data) => {
          if (data?.response?.code === RESP.SUCCESS) {
            closeModal()
            navigate('/invoice/sales-invoice/list')
            return
          }

          toast.error(data?.response?.message_en)
        })
        .catch((err) => console.error(err))
        .finally(() => {
          setSubmitting(false)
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
        <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
          <div className='row'>
            <div className='col-12 mb-5'>
              <InputGroup
                label='Amount'
                isValid={!Boolean(errors?.Amount)}
                errorMessage={errors?.Amount}
                value={getValue}
                onChange={handleAmount}
                onBlur={handleBlur('amount')}
              />
            </div>
            <div className='col-12 mb-5'>
              <InputGroup
                label='Memo'
                isValid={!Boolean(errors?.Memo)}
                errorMessage={errors?.Memo}
                value={values.Memo}
                onChange={handleChange('Memo')}
                onBlur={handleBlur('Memo')}
                required={false}
              />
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
                        'Payment'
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

export default PaidForm
