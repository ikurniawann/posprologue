import {KTCardBody, QUERIES, isNotEmpty, toAbsoluteUrl} from '@/_metronic/helpers'
import {getTransactionById} from '../transaction-history-list/core/_requests'
import {useQuery} from 'react-query'
import {useNavigate, useParams} from 'react-router-dom'
import {HistoryItemTable} from './history-item-table/HistoryItemTable'
import {useEffect, useState} from 'react'
import {TransactionDetail} from '../transaction-history-list/core/_models'
import moment from 'moment'
import {IntlProvider, FormattedNumber} from 'react-intl'

const TransactionHistoryDetail = () => {
  const {id} = useParams()
  const navigate = useNavigate()
  const enabledQuery: boolean = isNotEmpty(id)

  const [transactionDetail, setTransactionDetail] = useState<TransactionDetail>()

  const {data: response} = useQuery(
    `${QUERIES.TRANSACTION_HISTORY_LIST}-transaction-${id}`,
    () => {
      return getTransactionById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const sumPayment = transactionDetail?.transaction_payment?.reduce(
    (accumulator, currentValue) => accumulator + currentValue?.amount!,
    0
  )

  useEffect(() => {
    setTransactionDetail(response?.response?.data!)
  }, [response])

  const handleBack = () => {
    navigate(-1)
  }

  return (
    <>
      <KTCardBody className='py-4'>
        <div className='pb-5'>
          <button className='btn btn-outline' type='button' onClick={handleBack}>
            <i className='bi bi-arrow-left me-3'></i>
            <span>Back</span>
          </button>
        </div>
        <div className='card'>
          {/*begin::Body*/}
          <div className='card-body p-lg-20'>
            {/*begin::Layout*/}
            <div className='d-flex flex-column flex-xl-row'>
              {/*begin::Content*/}
              <div className='flex-lg-row-fluid me-xl-18 mb-10 mb-xl-0'>
                {/*begin::Invoice 2 content*/}
                <div className='mt-n1'>
                  {/*begin::Top*/}
                  <div className='d-flex flex-stack pb-12'>
                    {/*begin::Logo*/}
                    <a href='#'>
                      <img
                        alt='Logo'
                        src={toAbsoluteUrl('/media/logos/logo-twothirds.png')}
                        className='w-150px'
                      />
                    </a>
                    {/*end::Logo*/}
                    {/*begin::Label*/}
                    <div className='fw-bold fs-4 text-gray-800 mb-8'>
                      <div className='col-sm-12'>
                        {/*end::Label*/}
                        <div className='fw-bold fs-1 text-gray-800 mb-1'>
                          #{transactionDetail?.transaction_number}
                        </div>
                        {/*end::Label*/}
                        {/*end::Col*/}
                        <div className='fw-semibold fs-5 text-gray-600'>
                          {moment(transactionDetail?.created_at)?.format('D MMMM YYYY HH:mm:ss')}
                        </div>
                        {/*end::Col*/}
                      </div>
                    </div>
                    {/*end::Label*/}
                  </div>
                  {/*end::Top*/}
                  {/*begin::Wrapper*/}
                  <div className='m-0'>
                    {/*begin::Row*/}
                    <div className='row g-5 mb-3'>
                      {/*end::Col*/}
                      <div className='col-sm-6'>
                        {/*end::Label*/}
                        <div className='fw-semibold fs-6 text-gray-600 mb-1'>Outlet Name:</div>
                        {/*end::Label*/}
                        {/*end::Col*/}
                        <div className='fw-bold fs-5 text-gray-800'>
                          {transactionDetail?.outlet?.outlet_name}
                        </div>
                        {/*end::Col*/}
                      </div>
                      {/*end::Col*/}
                      {/*end::Col*/}
                      <div className='col-sm-6'>
                        {/*end::Label*/}
                        <div className='fw-semibold fs-6 text-gray-600 mb-1 d-flex justify-content-end'>
                          Customer Name:
                        </div>
                        {/*end::Label*/}
                        {/*end::Col*/}
                        <div className='fw-bold fs-5 text-gray-800 d-flex justify-content-end'>
                          {transactionDetail?.customer?.customer_name}
                        </div>
                        {/*end::Col*/}
                      </div>
                      {/*end::Col*/}
                    </div>
                    <div className='row g-5 mb-3'>
                      {/*end::Col*/}
                      <div className='col-sm-6'>
                        {/*end::Label*/}
                        <div className='fw-semibold fs-6 text-gray-600 mb-1'>Outlet Address:</div>
                        {/*end::Label*/}
                        {/*end::Col*/}
                        <div className='fw-bold fs-5 text-gray-800'>
                          {transactionDetail?.outlet?.outlet_address}
                        </div>
                        {/*end::Col*/}
                      </div>
                      {/*end::Col*/}
                    </div>
                    <div className='row g-5 mb-3'>
                      {/*end::Col*/}
                      <div className='col-sm-6'>
                        {/*end::Label*/}
                        <div className='fw-semibold fs-7 text-gray-600 mb-3'>Outlet Area:</div>
                        {/*end::Label*/}
                        {/*end::Col*/}
                        <div className='fw-bold fs-5 text-gray-800'>
                          {transactionDetail?.outlet?.outlet_area}
                        </div>
                        {/*end::Col*/}
                      </div>
                      {/*end::Col*/}
                    </div>
                    <div className='row g-5 mb-12'>
                      {/*end::Col*/}
                      <div className='col-sm-6'>
                        {/*end::Label*/}
                        <div className='fw-semibold fs-7 text-gray-600 mb-3'>Brand - Subrand:</div>
                        {/*end::Label*/}
                        {/*end::Col*/}
                        <div className='fw-bold fs-5 text-gray-800'>
                          {transactionDetail?.outlet?.brand_name} -{' '}
                          {transactionDetail?.outlet?.sub_brand_name}
                        </div>
                        {/*end::Col*/}
                      </div>
                      {/*end::Col*/}
                    </div>
                    {/*end::Row*/}

                    {/*begin::Label*/}
                    <div className='fw-bold fs-3 text-gray-800 mt-12'>Transaction</div>
                    {/*end::Label*/}

                    {transactionDetail && (
                      <HistoryItemTable transactionDetail={transactionDetail!} />
                    )}

                    {/*begin::Label*/}
                    {/* <div className='fw-bold fs-3 text-gray-800 mt-12'>Method Payment</div> */}
                    {/*end::Label*/}

                    {/*begin::Content*/}
                    {/* <div className='flex-grow-1'>
                      <div className='table-responsive border-bottom mb-9'>
                        <table className='table mb-3'>
                          <thead>
                            <tr className='border-bottom fs-6 fw-bold text-muted'>
                              <th className='min-w-175px pb-2'>Description</th>
                              <th className='min-w-70px text-end pb-2'></th>
                              <th className='min-w-80px text-end pb-2'></th>
                              <th className='min-w-100px text-end pb-2'>Amount</th>
                            </tr>
                          </thead>
                          <tbody>
                            {transactionDetail?.transaction_payment?.map(payment => (
                              <tr className='fw-bold text-gray-700 fs-5 text-end'>
                                <td className='d-flex align-items-center pt-6'>
                                  <i className='fa fa-genderless text-primary fs-2 me-2' />
                                  {payment.payment_channel_name}
                                </td>
                                <td className='pt-6'></td>
                                <td className='pt-6'></td>
                                <td className='pt-6 text-dark fw-bolder'>{payment.amount}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div> */}
                    {/*end::Content*/}
                    {/*begin::Sidebar*/}
                    <div className='m-0 mt-12'>
                      {/*begin::Section*/}
                      <div className='row'>
                        <div className='col-sm-8'>
                          {/*end::Label*/}
                          <div className='fw-semibold fs-6 text-gray-600 mb-1'>Remarks:</div>
                          {/*end::Label*/}
                          {/*end::Col*/}
                          <div className='fw-bold fs-5 text-gray-800'>
                            {transactionDetail?.remarks}
                          </div>
                          {/*end::Col*/}
                        </div>
                        <div className='col-sm-4'>
                          <div className='d-print-none border border-dashed border-gray-300 card-rounded min-w-md-350px p-9 bg-lighten'>
                            {/*begin::Item*/}
                            <div className='d-flex flex-stack mb-3'>
                              {/*begin::Accountname*/}
                              <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                                Total Items
                              </div>
                              {/*end::Accountname*/}
                              {/*begin::Label*/}
                              <div className='text-end fw-bold fs-6 text-gray-800'>
                                {transactionDetail?.total_qty}
                              </div>
                              {/*end::Label*/}
                            </div>
                            {/*end::Item*/}
                            {/*begin::Item*/}
                            <div className='d-flex flex-stack mb-3'>
                              {/*begin::Accountname*/}
                              <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                                Product Discount
                              </div>
                              {/*end::Accountname*/}
                              {/*begin::Label*/}
                              <div className='text-end fw-bold fs-6 text-gray-800'>
                                {transactionDetail?.total_product_discount}
                              </div>
                              {/*end::Label*/}
                            </div>
                            {/*end::Item*/}
                            {/*begin::Item*/}
                            <div className='d-flex flex-stack mb-3'>
                              {/*begin::Accountnumber*/}
                              <div className='fw-semibold pe-10 text-gray-600 fs-7'>Subtotal</div>
                              {/*end::Accountnumber*/}
                              {/*begin::Number*/}
                              <div className='text-end fw-bold fs-6 text-gray-800'>
                                <IntlProvider locale='id'>
                                  Rp{' '}
                                  <FormattedNumber value={transactionDetail?.total_subtotal || 0} />
                                </IntlProvider>
                              </div>
                              {/*end::Number*/}
                            </div>
                            {/*end::Item*/}
                            {/*begin::Item*/}
                            <div className='d-flex flex-stack mb-3'>
                              {/*begin::Code*/}
                              <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                                Total Discount
                              </div>
                              {/*end::Code*/}
                              {/*begin::Label*/}
                              <div className='text-end fw-bold fs-6 text-gray-800'>
                                <IntlProvider locale='id'>
                                  Rp{' '}
                                  <FormattedNumber value={transactionDetail?.total_discount || 0} />
                                </IntlProvider>
                              </div>
                              {/*end::Label*/}
                            </div>
                            {/*end::Item*/}
                            {/*begin::Item*/}
                            <div className='d-flex flex-stack mb-3'>
                              {/*begin::Code*/}
                              <div className='fw-semibold pe-10 text-gray-600 fs-4'>
                                Grand Total
                              </div>
                              {/*end::Code*/}
                              {/*begin::Label*/}
                              <div className='text-end fw-bold fs-3 text-success'>
                                <IntlProvider locale='id'>
                                  Rp <FormattedNumber value={transactionDetail?.grandtotal || 0} />
                                </IntlProvider>
                              </div>
                              {/*end::Label*/}
                            </div>
                            {/*end::Item*/}
                            {/*begin::Item*/}
                            <div className='d-flex flex-stack mb-3'>
                              {/*begin::Code*/}
                              <div className='fw-semibold pe-10 text-gray-600 fs-4'>Payment</div>
                              {/*end::Code*/}
                              {/*begin::Label*/}
                              <div className='text-end fw-bold fs-3 text-primary'>
                                <IntlProvider locale='id'>
                                  Rp <FormattedNumber value={sumPayment || 0} />
                                </IntlProvider>
                              </div>
                              {/*end::Label*/}
                            </div>
                            {/*end::Item*/}
                            {/*begin::Item*/}
                            <div className='d-flex flex-stack mb-3'>
                              {/*begin::Code*/}
                              <div className='fw-semibold pe-10 text-gray-600 fs-4'>
                                Outstanding
                              </div>
                              {/*end::Code*/}
                              {/*begin::Label*/}
                              <div className='text-end fw-bold fs-3 text-danger'>
                                <IntlProvider locale='id'>
                                  Rp <FormattedNumber value={transactionDetail?.outstanding || 0} />
                                </IntlProvider>
                              </div>
                              {/*end::Label*/}
                            </div>
                            {/*end::Item*/}
                            {/*begin::Item*/}
                            <div className='d-flex flex-stack'>
                              {/*begin::Code*/}
                              <div className='fw-semibold pe-10 text-gray-600 fs-4'>
                                Status Transaction
                              </div>
                              {/*end::Code*/}
                              {/*begin::Label*/}
                              <div className='text-end fw-bold fs-3 text-gray-800'>
                                {transactionDetail?.status_transaction}
                              </div>
                              {/*end::Label*/}
                            </div>
                            {/*end::Item*/}
                          </div>
                        </div>
                      </div>
                      {/*end::Section*/}
                    </div>
                    {/*end::Sidebar*/}
                  </div>
                  {/*end::Wrapper*/}
                </div>
                {/*end::Invoice 2 content*/}
              </div>
              {/*end::Content*/}
            </div>
            {/*end::Layout*/}
          </div>
          {/*end::Body*/}
        </div>
      </KTCardBody>
    </>
  )
}

export default TransactionHistoryDetail
