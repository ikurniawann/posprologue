import { FC, useEffect, useMemo } from 'react'
import { ModalProvider } from '../../../order/core/_ModalProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider, useQueryResponseData, useQueryResponseLoading } from '../core/QueryResponseProvider'
import { TableLoading } from '@/_metronic/partials/content/table-loading/TableLoading'

const PaymentForm: FC = () => {

  const paymentChannels = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const data = useMemo(() => paymentChannels, [paymentChannels])

  useEffect(() => {
    console.log(paymentChannels)
  }, [])

  return (
    <ModalProvider>
      <QueryRequestProvider>
        <QueryResponseProvider>
          <div className='row'>
            <div className='col-6'>
              <div className='mb-5'>
                <label htmlFor='name' className='form-label'>
                  Cash
                </label>
                <input
                  type='text'
                  id='note'
                  className='form-control form-control-solid'
                  placeholder='50.000'
                />
              </div>
              <div className='col-12 mb-5'>
                <button className='btn btn-primary w-100'>Cash</button>
              </div>
            </div>
            <div className='col-6'>
              <div className='mb-10'>
                <label htmlFor='name' className='form-label fs-3'>
                  Other Payment
                </label>
                {/* <div className='col-12 mb-5'>
              <button className='btn btn-primary w-100'>Cash</button>
            </div> */}
                <div className='col-12 mb-5'>
                  <button className='btn btn-primary w-100'>QRIS / Transfer Bank</button>
                </div>
                <div className='col-12 mb-5'>
                  <button className='btn btn-primary w-100'>Charge in Room</button>
                </div>
                <div className='col-12 mb-5'>
                  <button className='btn btn-primary w-100'>Debit / Credit (EDC)</button>
                </div>
                <div className='col-12 mb-5'>
                  <button className='btn btn-primary w-100'>Redeem Voucher</button>
                </div>
                <div className='col-12 mb-5'>
                  <button className='btn btn-primary w-100'>Complimentary Voucher</button>
                </div>
              </div>
            </div>
          </div>
          {isLoading && <TableLoading />}
        </QueryResponseProvider>
      </QueryRequestProvider>
    </ModalProvider>
  )
}

export default PaymentForm
