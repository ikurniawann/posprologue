import {KTCardBody, QUERIES, isNotEmpty, toAbsoluteUrl} from '@/_metronic/helpers'
import {useQuery} from 'react-query'
import {useParams} from 'react-router-dom'
import {useEffect, useState} from 'react'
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

const ClosingShiftHistoryDetail = () => {
  const {id, start_date, end_date} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)

  const [transactionDetail, setTransactionDetail] = useState<ClosingShiftHistory[]>()
  const [reportShiftSummary, setReportShiftSummary] = useState<Summary>()
  const [reportShiftDetail, setReportShiftDetail] = useState<List>()

  const {data: response} = useQuery(
    `${QUERIES.TRANSACTION_HISTORY_LIST}-transaction-${id}`,
    () => {
      return getClosingShiftHistory({
        shift_guid: id,
        set_transaction_number: false,
        transaction_number: '',
        limit_data: 100,
        offset_page: 1,
      })
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  useEffect(() => {
    setTransactionDetail(response?.response?.data!)
  }, [response])

  useEffect(() => {
    getDetailReport()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const getDetailReport = async () => {
    const start = moment(start_date!).format('YYYY-MM-DD') + 'T00:00:00.000Z'
    const end = moment(end_date!).format('YYYY-MM-DD') + 'T23:59:00.000Z'
    const result = await getReportTransactionCloseds({
      ...initialFilterClosed,
      shift_guid: id,
      set_shift_guid: Boolean(id),
      start_date: start,
      end_date: end,
    })
    const data = result?.response?.data!
    if (data) {
      setReportShiftSummary(data?.summary ? data?.summary![0] : null!)
      setReportShiftDetail(data?.list ? data?.list![0] : null!)
    }
  }

  return (
    <>
      <KTCardBody className='py-4'>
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
                        <div className='fw-bold fs-1 text-gray-800 mb-1 d-flex justify-content-end'>
                          Closing Shift Periode
                        </div>
                        {/*end::Label*/}
                        <div className='fw-semibold fs-5 text-gray-600 d-flex justify-content-end'>
                          Outlet Name : {reportShiftDetail?.outlet_name || ''}
                        </div>
                        <div className='fw-semibold fs-5 text-gray-600 d-flex justify-content-end'>
                          Start Date :{' '}
                          {moment(reportShiftDetail?.start_date_transaction)?.format(
                            'D MMMM YYYY HH:mm'
                          )}
                        </div>
                        <div className='fw-semibold fs-5 text-gray-600 d-flex justify-content-end'>
                          End Date :{' '}
                          {moment(reportShiftDetail?.end_date_transaction)?.format(
                            'D MMMM YYYY HH:mm'
                          )}
                        </div>
                        {/*end::Col*/}
                      </div>
                    </div>
                    {/*end::Label*/}
                  </div>
                  {/*end::Top*/}
                  {/*begin::Wrapper*/}
                  <div className='row m-0 p-lg-10 me-xl-18'>
                    {/*begin::Label*/}
                    {/*end::Label*/}
                    {transactionDetail && (
                      <div className='col-lg-10'>
                        <div className='fw-bold fs-3 text-gray-800 mt-12 mb-3'>Transaction</div>
                        <ClosingShiftHistoryItemTable transactionDetail={transactionDetail!} />
                      </div>
                    )}
                    <div className='col-lg-2'>
                      <div className='fw-bold fs-3 text-gray-800 mt-12 mb-3'>Summary</div>
                      {/*begin::Row*/}
                      <div className='col-sm-4'>
                        <div className='d-print-none border border-dashed border-gray-300 card-rounded min-w-md-350px p-9 bg-lighten'>
                          {/*begin::Item*/}
                          <div className='d-flex flex-stack mb-3'>
                            {/*begin::Accountname*/}
                            <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                              Gross Revenue
                            </div>
                            {/*end::Accountname*/}
                            {/*begin::Label*/}
                            <div className='text-end fw-bold fs-6 text-gray-800'>
                              <IntlProvider locale='id'>
                                Rp{' '}
                                <FormattedNumber
                                  value={reportShiftSummary?.total_revenue_onhand || 0}
                                />
                              </IntlProvider>
                            </div>
                            {/*end::Label*/}
                          </div>
                          {/*end::Item*/}
                          {/*begin::Item*/}
                          <div className='d-flex flex-stack mb-3'>
                            {/*begin::Accountname*/}
                            <div className='fw-semibold pe-10 text-gray-600 fs-7'>Transactions</div>
                            {/*end::Accountname*/}
                            {/*begin::Label*/}
                            <div className='text-end fw-bold fs-6 text-gray-800'>
                              {reportShiftSummary?.total_transaction || 0}
                            </div>
                            {/*end::Label*/}
                          </div>
                          {/*end::Item*/}
                          {/*begin::Item*/}
                          <div className='d-flex flex-stack mb-3'>
                            {/*begin::Accountname*/}
                            <div className='fw-semibold pe-10 text-gray-600 fs-7'>Treatment</div>
                            {/*end::Accountname*/}
                            {/*begin::Label*/}
                            <div className='text-end fw-bold fs-6 text-gray-800'>
                              {reportShiftSummary?.total_treatment || 0}
                            </div>
                            {/*end::Label*/}
                          </div>
                          {/*end::Item*/}
                          {/*begin::Item*/}
                          <div className='d-flex flex-stack mb-3'>
                            {/*begin::Accountname*/}
                            <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                              Discount Product
                            </div>
                            {/*end::Accountname*/}
                            {/*begin::Label*/}
                            <div className='text-end fw-bold fs-6 text-gray-800'>
                              {reportShiftSummary?.total_discount_product}
                            </div>
                            {/*end::Label*/}
                          </div>
                          {/*end::Item*/}
                          {/*begin::Item*/}
                          <div className='d-flex flex-stack mb-3'>
                            {/*begin::Accountname*/}
                            <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                              Discount Transaction
                            </div>
                            {/*end::Accountname*/}
                            {/*begin::Label*/}
                            <div className='text-end fw-bold fs-6 text-gray-800'>
                              {reportShiftSummary?.total_discount_transaction || 0}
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
                                <FormattedNumber value={reportShiftSummary?.total_subtotal || 0} />
                              </IntlProvider>
                            </div>
                            {/*end::Number*/}
                          </div>
                          {/*end::Item*/}
                          {/*begin::Item*/}
                          <div className='d-flex flex-stack mb-3'>
                            {/*begin::Accountnumber*/}
                            <div className='fw-semibold pe-10 text-gray-600 fs-7'>Tax</div>
                            {/*end::Accountnumber*/}
                            {/*begin::Number*/}
                            <div className='text-end fw-bold fs-6 text-gray-800'>
                              <IntlProvider locale='id'>
                                Rp <FormattedNumber value={reportShiftSummary?.total_tax || 0} />
                              </IntlProvider>
                            </div>
                            {/*end::Number*/}
                          </div>
                          {/*end::Item*/}
                          {/*begin::Item*/}
                          <div className='d-flex flex-stack mb-3'>
                            {/*begin::Accountnumber*/}
                            <div className='fw-semibold pe-10 text-gray-600 fs-7'>Services</div>
                            {/*end::Accountnumber*/}
                            {/*begin::Number*/}
                            <div className='text-end fw-bold fs-6 text-gray-800'>
                              <IntlProvider locale='id'>
                                Rp{' '}
                                <FormattedNumber value={reportShiftSummary?.total_service || 0} />
                              </IntlProvider>
                            </div>
                            {/*end::Number*/}
                          </div>
                          {/*end::Item*/}
                          {/*begin::Item*/}
                          <div className='d-flex flex-stack mb-3'>
                            {/*begin::Accountnumber*/}
                            <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                              Revenue Exclude Tax Service
                            </div>
                            {/*end::Accountnumber*/}
                            {/*begin::Number*/}
                            <div className='text-end fw-bold fs-6 text-gray-800'>
                              <IntlProvider locale='id'>
                                Rp{' '}
                                <FormattedNumber
                                  value={reportShiftSummary?.total_revenue_exclude_tax_service || 0}
                                />
                              </IntlProvider>
                            </div>
                            {/*end::Number*/}
                          </div>
                          {/*end::Item*/}
                          {/*begin::Item*/}
                          <div className='d-flex flex-stack mb-3'>
                            {/*begin::Code*/}
                            <div className='fw-semibold pe-10 text-gray-600 fs-7'>Rounding</div>
                            {/*end::Code*/}
                            {/*begin::Label*/}
                            <div className='text-end fw-bold fs-6 text-gray-800'>
                              <IntlProvider locale='id'>
                                Rp{' '}
                                <FormattedNumber value={reportShiftSummary?.total_rounding || 0} />
                              </IntlProvider>
                            </div>
                            {/*end::Label*/}
                          </div>
                          {/*end::Item*/}
                          {/*begin::Item*/}
                          <div className='d-flex flex-stack mb-3'>
                            {/*begin::Code*/}
                            <div className='fw-semibold pe-10 text-gray-600 fs-7'>Grand Total</div>
                            {/*end::Code*/}
                            {/*begin::Label*/}
                            <div className='text-end fw-bold fs-6 text-gray-800'>
                              <IntlProvider locale='id'>
                                Rp{' '}
                                <FormattedNumber
                                  value={reportShiftSummary?.total_grandtotal || 0}
                                />
                              </IntlProvider>
                            </div>
                            {/*end::Label*/}
                          </div>
                          {/*end::Item*/}
                          {/*begin::Item*/}
                          <div className='d-flex flex-stack mb-3'>
                            {/*begin::Code*/}
                            <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                              Revenue Share To Outlet
                            </div>
                            {/*end::Code*/}
                            {/*begin::Label*/}
                            <div className='text-end fw-bold fs-6 text-gray-800'>
                              <IntlProvider locale='id'>
                                Rp{' '}
                                <FormattedNumber
                                  value={reportShiftSummary?.total_revenue_share_to_outlet || 0}
                                />
                              </IntlProvider>
                            </div>
                            {/*end::Label*/}
                          </div>
                          {/*end::Item*/}
                          {/*begin::Item*/}
                          <div className='d-flex flex-stack mb-3'>
                            {/*begin::Code*/}
                            <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                              Revenue Share To Hotel
                            </div>
                            {/*end::Code*/}
                            {/*begin::Label*/}
                            <div className='text-end fw-bold fs-6 text-gray-800'>
                              <IntlProvider locale='id'>
                                Rp{' '}
                                <FormattedNumber
                                  value={reportShiftSummary?.total_revenue_share_to_partner || 0}
                                />
                              </IntlProvider>
                            </div>
                            {/*end::Label*/}
                          </div>
                          {/*end::Item*/}
                          {/*begin::Item*/}
                          <div className='d-flex flex-stack mb-3'>
                            {/*begin::Code*/}
                            <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                              Service Share To Outlet
                            </div>
                            {/*end::Code*/}
                            {/*begin::Label*/}
                            <div className='text-end fw-bold fs-6 text-gray-800'>
                              <IntlProvider locale='id'>
                                Rp{' '}
                                <FormattedNumber
                                  value={reportShiftSummary?.total_service_share_to_outlet || 0}
                                />
                              </IntlProvider>
                            </div>
                            {/*end::Label*/}
                          </div>
                          {/*end::Item*/}
                          {/*begin::Item*/}
                          <div className='d-flex flex-stack mb-3'>
                            {/*begin::Code*/}
                            <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                              Service Share To Hotel
                            </div>
                            {/*end::Code*/}
                            {/*begin::Label*/}
                            <div className='text-end fw-bold fs-6 text-gray-800'>
                              <IntlProvider locale='id'>
                                Rp{' '}
                                <FormattedNumber
                                  value={reportShiftSummary?.total_service_share_to_partner || 0}
                                />
                              </IntlProvider>
                            </div>
                            {/*end::Label*/}
                          </div>
                          {/*end::Item*/}
                        </div>
                      </div>
                      {/*end::Row*/}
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
