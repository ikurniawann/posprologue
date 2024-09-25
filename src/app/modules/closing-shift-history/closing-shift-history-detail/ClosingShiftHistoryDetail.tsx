import {KTCardBody, QUERIES, isNotEmpty, toAbsoluteUrl} from '@/_metronic/helpers'
import {useQuery} from 'react-query'
import {useNavigate, useParams} from 'react-router-dom'
import {useEffect, useMemo, useState} from 'react'
import moment from 'moment'
import {IntlProvider, FormattedNumber} from 'react-intl'
import {ClosingShiftHistoryItemTable} from './closing-shift-history-item-table/ClosingShiftHistoryItemTable'
import {getClosingShiftHistory} from '../closing-shift-history-list/core/_requests'
import {ClosingShiftHistory} from '../closing-shift-history-list/core/_models'
import {getReportTransactionCloseds} from '../../report-transaction/core/_requests'
import {
  List,
  ReportTransactionClosed,
  Summary,
  initialFilterClosed,
} from '../../report-transaction/core/_models'
import {useDetailResponse} from '../closing-shift-history-list/core/DetailResponseProvider'
import {useAuth} from '../../auth'

const ClosingShiftHistoryDetail = () => {
  const {currentUser} = useAuth()
  const {id} = useParams()
  const navigate = useNavigate()
  const enabledQuery: boolean = isNotEmpty(id)

  const {data: response} = useDetailResponse()

  const transactionDetail = useMemo(() => {
    return response
  }, [response])

  // useEffect(() => {
  //   getDetailReport()
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [])

  // const getDetailReport = async () => {
  //   const start = moment(start_date!).format('YYYY-MM-DD') + 'T00:00:00.000Z'
  //   const end = moment(end_date!).format('YYYY-MM-DD') + 'T23:59:00.000Z'
  //   const result = await getReportTransactionCloseds({
  //     ...initialFilterClosed,
  //     shift_guid: id,
  //     set_shift_guid: Boolean(id),
  //     start_date: start,
  //     end_date: end,
  //   })
  //   const data = result?.response?.data!
  //   if (data) {
  //     setReportShiftSummary(data?.summary ? data?.summary![0] : null!)
  //     setReportShiftDetail(data?.list ? data?.list![0] : null!)
  //   }
  // }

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
          <div className='card-body'>
            {/*begin::Layout*/}
            <div className='d-flex flex-column flex-xl-row'>
              {/*begin::Content*/}
              <div className='flex-lg-row-fluid mb-10 mb-xl-0'>
                {/*begin::Invoice 2 content*/}
                <div className='mt-n1'>
                  {/*begin::Top*/}
                  <div className='d-flex flex-stack pb-12'>
                    {/*begin::Logo*/}
                    <div className='d-flex flex-column gap-4'>
                      <a href='#'>
                        <img
                          alt='Logo'
                          src={toAbsoluteUrl('/media/logos/logo-twothirds.png')}
                          className='w-150px'
                        />
                      </a>
                      <span>
                        {transactionDetail?.outlet?.brand_name || ''}{' '}
                        {transactionDetail?.outlet?.sub_brand_name
                          ? `- ${transactionDetail?.outlet?.sub_brand_name}`
                          : ''}
                      </span>
                    </div>
                    {/*end::Logo*/}
                    {/*begin::Label*/}
                    <div className='fw-bold fs-4 text-gray-800 mb-8'>
                      <div className='col-sm-12'>
                        {/*end::Label*/}
                        <div className='fw-bold fs-1 text-gray-800 mb-1 d-flex justify-content-end'>
                          CLOSING SHIFT
                        </div>
                        {/*end::Label*/}
                        <div className='fw-semibold fs-5 text-gray-600 d-flex justify-content-end'>
                          Start Date :{' '}
                          {moment(transactionDetail?.start_date_transaction)?.format(
                            'D MMMM YYYY HH:mm'
                          )}
                        </div>
                        <div className='fw-semibold fs-5 text-gray-600 d-flex justify-content-end'>
                          End Date :{' '}
                          {moment(transactionDetail?.end_date_transaction)?.format(
                            'D MMMM YYYY HH:mm'
                          )}
                        </div>
                        {/*end::Col*/}
                      </div>
                    </div>
                    {/*end::Label*/}
                  </div>
                  <div className='row align-items-center justify-content-between'>
                    <div className='col d-flex flex-column text-gray-600 d-flex'>
                      <span className='text-black fs-5 fw-semibold'>
                        {transactionDetail?.outlet?.outlet_name || ''}
                      </span>
                      <span className='text-black fw-semibold'>
                        {transactionDetail?.outlet?.outlet_address || ''}
                      </span>
                    </div>
                    <div className='col'>
                      <div className='d-flex flex-column text-end'>
                        <span className='text-muted'>Employee</span>
                        <span className='fs-4 fw-bold text-black'>
                          {transactionDetail?.transaction_detail
                            ?.reduce((list: any[], item) => {
                              list.push(item?.employee?.name)
                              return list
                            }, [])
                            ?.join(',') || ''}
                        </span>
                      </div>
                      <div className='d-flex flex-column text-end'>
                        <span className='text-muted'>Closing Date</span>
                        <span className='fs-4 fw-bold text-black'>
                          {Boolean(transactionDetail?.end_date_transaction)
                            ? moment(transactionDetail?.end_date_transaction).format('DD MMMM yyyy')
                            : ''}
                        </span>
                      </div>
                    </div>
                  </div>
                  {/*end::Top*/}
                  {/*begin::Wrapper*/}
                  <div className='row px-0 m-0'>
                    {/*begin::Label*/}
                    {/*end::Label*/}
                    {transactionDetail && (
                      <div className='col-lg-8'>
                        <div className='fw-bold fs-3 text-gray-800 mt-12 mb-3'>Product List</div>
                        <ClosingShiftHistoryItemTable
                          transactionDetail={transactionDetail?.transaction_detail || []}
                        />
                      </div>
                    )}
                    <div className='col-lg-4'>
                      <div>
                        <div className='fw-bold fs-3 text-gray-800 mt-12 mb-3'>Summary</div>
                        <div className='w-100'>
                          <div className='d-print-none border border-dashed border-gray-300 card-rounded min-w-md-350px p-9 bg-lighten'>
                            <div className='d-flex flex-stack mb-3'>
                              <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                                Total Items
                              </div>
                              <div className='text-end fw-bold fs-6 text-gray-800'>
                                {transactionDetail?.summary?.total_items || 0}
                              </div>
                            </div>
                            <div className='d-flex flex-stack mb-3'>
                              <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                                Total Transaction
                              </div>
                              <div className='text-end fw-bold fs-6 text-gray-800'>
                                {transactionDetail?.summary?.total_transaction || 0}
                              </div>
                            </div>
                            <div className='d-flex flex-stack mb-3'>
                              <div className='fw-semibold pe-10 text-gray-600 fs-7'>Subtotal</div>
                              <div className='text-end fw-bold fs-6 text-gray-800'>
                                <IntlProvider locale='id'>
                                  Rp{' '}
                                  <FormattedNumber
                                    value={transactionDetail?.summary?.total_sub_total || 0}
                                  />
                                </IntlProvider>
                              </div>
                            </div>
                            <div className='d-flex flex-stack mb-3'>
                              <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                                Discount Transaction
                              </div>
                              <div className='text-end fw-bold fs-6 text-gray-800'>
                                <IntlProvider locale='id'>
                                  Rp{' '}
                                  <FormattedNumber
                                    value={transactionDetail?.summary?.total_discount || 0}
                                  />
                                </IntlProvider>
                              </div>
                            </div>
                            <div className='d-flex flex-stack mb-3'>
                              <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                                Revenue Exclude Tax Service
                              </div>
                              <div className='text-end fw-bold fs-6 text-gray-800'>
                                <IntlProvider locale='id'>
                                  Rp{' '}
                                  <FormattedNumber
                                    value={
                                      transactionDetail?.summary?.total_revenue_exclude_tax || 0
                                    }
                                  />
                                </IntlProvider>
                              </div>
                            </div>
                            <div className='d-flex flex-stack mb-3'>
                              <div className='fw-semibold pe-10 text-gray-600 fs-7'>Tax</div>
                              <div className='text-end fw-bold fs-6 text-gray-800'>
                                <IntlProvider locale='id'>
                                  Rp{' '}
                                  <FormattedNumber
                                    value={transactionDetail?.summary?.total_tax || 0}
                                  />
                                </IntlProvider>
                              </div>
                            </div>
                            <div className='d-flex flex-stack mb-3'>
                              <div className='fw-semibold pe-10 text-gray-600 fs-7'>Services</div>
                              <div className='text-end fw-bold fs-6 text-gray-800'>
                                <IntlProvider locale='id'>
                                  Rp{' '}
                                  <FormattedNumber
                                    value={transactionDetail?.summary?.total_service || 0}
                                  />
                                </IntlProvider>
                              </div>
                            </div>
                            <div className='d-flex flex-stack mb-3'>
                              <div className='fw-semibold pe-10 text-gray-600 fs-7'>Rounding</div>
                              <div className='text-end fw-bold fs-6 text-gray-800'>
                                <IntlProvider locale='id'>
                                  Rp <FormattedNumber value={0} />
                                </IntlProvider>
                              </div>
                            </div>
                            <div className='d-flex flex-stack mb-3'>
                              <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                                Grand Total
                              </div>
                              <div className='text-end fw-bold fs-6 text-gray-800'>
                                <IntlProvider locale='id'>
                                  Rp{' '}
                                  <FormattedNumber
                                    value={transactionDetail?.summary?.total_grand_total || 0}
                                  />
                                </IntlProvider>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className='fw-bold fs-3 text-gray-800 mt-12 mb-3'>Payment Method</div>
                        <div className='w-100'>
                          <div className='d-print-none border border-dashed border-gray-300 card-rounded min-w-md-350px p-9 bg-lighten'>
                            {transactionDetail?.payment_method?.map((method) => {
                              return (
                                <div className='d-flex flex-stack mb-3'>
                                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                                    {method?.payment_name || ''}
                                  </div>
                                  <div className='text-end fw-bold fs-6 text-gray-800'>
                                    <IntlProvider locale='id'>
                                      Rp <FormattedNumber value={method?.total_amount || 0} />
                                    </IntlProvider>
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      </div>
                      <div>
                        <div className='fw-bold fs-3 text-gray-800 mt-12 mb-3'>
                          Transaction Type
                        </div>
                        <div className='w-100'>
                          <div className='d-print-none border border-dashed border-gray-300 card-rounded min-w-md-350px p-9 bg-lighten'>
                            {transactionDetail?.total_transaction?.map((trx) => {
                              return (
                                <div className='d-flex flex-stack mb-3'>
                                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                                    {trx?.sales_type || ''}
                                  </div>
                                  <div className='text-end fw-bold fs-6 text-gray-800'>
                                    <IntlProvider locale='id'>
                                      Rp <FormattedNumber value={trx?.total_grandtotal || 0} />
                                    </IntlProvider>
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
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

export default ClosingShiftHistoryDetail
