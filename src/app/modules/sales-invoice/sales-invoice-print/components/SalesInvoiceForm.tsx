import { FC, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { KTCardBody, QUERIES, isNotEmpty, toAbsoluteUrl } from '../../../../../_metronic/helpers'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import moment from 'moment'
import { useAuth } from '@/app/modules/auth'
import { FormattedNumber, IntlProvider } from 'react-intl'
import * as Yup from 'yup'
import { getSalesInvoiceById } from '../../core/_requests'
import { useQuery } from 'react-query'
import { SalesInvoice } from '../../core/_models'
import { getReportTransactionCloseds } from '@/app/modules/report-transaction/core/_requests'
import { Summary } from '@/app/modules/report-transaction/core/_models'
import { useSalesInvoicePrint } from '../../core/RequestProvider'

const SalesInvoiceForm: FC = () => {
  const { id } = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const { currentUser } = useAuth()
  const [summary, setSummary] = useState<Summary>()
  const [salesInvoice, setSalesInvoice] = useState<SalesInvoice>()
  const { setContentRef, isDetail, setDetail } = useSalesInvoicePrint()

  const contentRef = useRef(null);

  const sumAdditional = salesInvoice?.additional?.reduce((accumulator, currentValue) => accumulator + currentValue?.vat!, 0)
  const sumDiscount = salesInvoice?.discount?.reduce((accumulator, currentValue) => accumulator + currentValue?.vat!, 0)

  const sumGrandTotal = (summary?.total_revenue_share_to_outlet ?? 0) + (summary?.total_service_share_to_outlet ?? 0)

  const { data: response } = useQuery(
    `${QUERIES.SALES_INVOICE_LIST}-invoice-${id}`,
    () => {
      return getSalesInvoiceById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  useEffect(() => {
    if (contentRef?.current) {
      setContentRef(contentRef)
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contentRef?.current]);

  useEffect(() => {
    setDetail(true)

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setSalesInvoice(data!)
      const summaryData = {
        total_tax: data?.tax,
        total_service: data?.service_fee,
        total_revenue_onhand: data?.revenue,
        total_revenue_exclude_tax_service: data?.revenue_excluded_tax_service,
        total_subtotal: data?.revenue,
        total_grandtotal: data?.grand_total,
        total_revenue_share_to_outlet: data?.revenue_share_outlet,
        total_revenue_share_to_partner: data?.revenue_share_partner,
        total_service_share_to_outlet: data?.service_share_outlet,
        total_service_share_to_partner: data?.service_share_partner
      }
      setSummary(summaryData)
      // getClosedShiftList(data!)
    }
  }, [response])

  const getClosedShiftList = async (salesInvoice: SalesInvoice) => {

    try {
      const res = await getReportTransactionCloseds({
        set_outlet_guid: true,
        outlet_guid: [salesInvoice?.outlet?.id!],
        start_date: moment(salesInvoice.invoice_date).toDate(),
        end_date: moment(salesInvoice.invoice_due_date).toDate()
      })

      setSummary(res?.response?.data?.summary ? res?.response?.data?.summary[0] : null!)

    } catch (error) { }
  }

  let daysBetween = moment(salesInvoice?.invoice_due_date).diff(moment(), 'days')

  return (
    <div
      ref={contentRef}
    >
      <KTCardBody
        className='py-4'>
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
                        src={toAbsoluteUrl('/media/logos/logo-alaya.png')}
                        className='w-150px'
                      />
                    </a>
                    {/*end::Logo*/}
                    {/*begin::Label*/}
                    {/* <div className='fw-bold fs-1 text-gray-800 mb-8'>
                    Laporan Tutup Kasir Keseluruhan
                  </div> */}
                    {/*end::Label*/}
                  </div>
                  {/*end::Top*/}
                  {/*begin::Wrapper*/}
                  <div className='m-0'>
                    <div className='fw-bold fs-3 text-gray-800 mb-8'>Invoice #{salesInvoice?.invoice_number}</div>
                    {/*begin::Row*/}
                    <div className='row g-5 mb-12'>
                      {/*end::Col*/}
                      <div className='col-sm-6'>
                        {/*end::Label*/}
                        <div className='fw-semibold fs-7 text-gray-600 mb-1'>Issue Date:</div>
                        {/*end::Label*/}
                        {/*end::Col*/}
                        <div className='fw-bold fs-6 text-gray-800'>{moment(salesInvoice?.transaction_start_date).format('DD MMMM yyyy')}</div>
                        {/*end::Col*/}
                      </div>
                      <div className='col-sm-6'>
                        {/*end::Label*/}
                        <div className='fw-semibold fs-7 text-gray-600 mb-1'>Due Date:</div>
                        {/*end::Label*/}
                        {/*end::Col*/}
                        <div className='fw-bold fs-6 text-gray-800 d-flex'>
                          <span className="pe-2">{moment(salesInvoice?.invoice_due_date).format('DD MMMM yyyy')}</span>
                          <span className={`fs-7 text-${daysBetween < 0 ? 'danger' : 'info'} d-flex align-items-center`}>
                            <span className={`bullet bullet-dot bg-text-${daysBetween < 0 ? 'danger' : 'info'} me-2`} />
                            {daysBetween < 0 ? 'Overdue' : 'Due in'} {Math.abs(daysBetween)} days
                          </span>
                        </div>
                        {/*end::Col*/}
                      </div>
                      {/*end::Col*/}
                    </div>
                    {/*end::Row*/}
                    {/*begin::Row*/}
                    <div className='row g-5 mb-12'>
                      {/*end::Col*/}
                      <div className='col-sm-6'>
                        {/*end::Label*/}
                        <div className='fw-semibold fs-7 text-gray-600 mb-1'>Issue For:</div>
                        {/*end::Label*/}
                        {/*end::Col*/}
                        <div className='fw-bold fs-6 text-gray-800'>{salesInvoice?.outlet?.name}</div>
                        <div className='fw-semibold fs-7 text-gray-600'>{salesInvoice?.outlet?.address || '-'}</div>
                        {/*end::Col*/}
                      </div>
                      {/*end::Col*/}
                    </div>
                    {/*end::Row*/}

                    {/*begin::Label*/}
                    {(salesInvoice?.additional ?? []).length > 0 && <div className='fw-bold fs-3 text-gray-800 mt-12'>Additional</div>}
                    {/*end::Label*/}

                    {/*begin::Content*/}
                    {(salesInvoice?.additional ?? []).length > 0 && <div className='flex-grow-1'>
                      {/*begin::Table*/}
                      <div className='table-responsive border-bottom mb-9'>
                        <table className='table mb-3'>
                          <thead>
                            <tr className='border-bottom fs-6 fw-bold text-muted'>
                              <th className='min-w-175px pb-2'>Item</th>
                              <th className='min-w-70px text-end pb-2'>Item Amount</th>
                              <th className='min-w-80px text-end pb-2'>Tax</th>
                              <th className='min-w-100px text-end pb-2'>Subtotal</th>
                            </tr>
                          </thead>
                          <tbody>
                            {salesInvoice?.additional?.map(additional => (
                              <tr
                                key={additional.id}
                                className='fw-bold text-gray-700 fs-5 text-end'>
                                <td className='d-flex align-items-center pt-6'>
                                  <i className='fa fa-genderless text-primary fs-2 me-2' />
                                  {additional.item}
                                </td>
                                <td className='pt-6'>
                                  Rp. <IntlProvider locale='id'>
                                    <FormattedNumber
                                      value={
                                        additional.amount || 0
                                      }
                                    />
                                  </IntlProvider>
                                </td>
                                <td className='pt-6'>
                                  Rp. <IntlProvider locale='id'>
                                    <FormattedNumber
                                      value={
                                        additional.tax || 0
                                      }
                                    />
                                  </IntlProvider>
                                </td>
                                <td className='pt-6 text-dark fw-bolder'>
                                  Rp. <IntlProvider locale='id'>
                                    <FormattedNumber
                                      value={
                                        additional.vat || 0
                                      }
                                    />
                                  </IntlProvider>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      {/*end::Table*/}
                    </div>}
                    {/*end::Content*/}

                    {/*begin::Label*/}
                    {(salesInvoice?.discount ?? []).length > 0 && <div className='fw-bold fs-3 text-gray-800 mt-12'>Discount</div>}
                    {/*end::Label*/}

                    {/*begin::Content*/}
                    {(salesInvoice?.discount ?? []).length > 0 && <div className='flex-grow-1'>
                      {/*begin::Table*/}
                      <div className='table-responsive border-bottom mb-9'>
                        <table className='table mb-3'>
                          <thead>
                            <tr className='border-bottom fs-6 fw-bold text-muted'>
                              <th className='min-w-175px pb-2'>Item</th>
                              <th className='min-w-70px text-end pb-2'>Item Amount</th>
                              <th className='min-w-80px text-end pb-2'>Tax</th>
                              <th className='min-w-100px text-end pb-2'>Subtotal</th>
                            </tr>
                          </thead>
                          <tbody>
                            {salesInvoice?.discount?.map(discount => (
                              <tr
                                key={discount.id}
                                className='fw-bold text-gray-700 fs-5 text-end'>
                                <td className='d-flex align-items-center pt-6'>
                                  <i className='fa fa-genderless text-primary fs-2 me-2' />
                                  {discount.item}
                                </td>
                                <td className='pt-6'>
                                  Rp. <IntlProvider locale='id'>
                                    <FormattedNumber
                                      value={
                                        discount.amount || 0
                                      }
                                    />
                                  </IntlProvider>
                                </td>
                                <td className='pt-6'>
                                  Rp. <IntlProvider locale='id'>
                                    <FormattedNumber
                                      value={
                                        discount.tax || 0
                                      }
                                    />
                                  </IntlProvider>
                                </td>
                                <td className='pt-6 text-dark fw-bolder'>
                                  Rp. <IntlProvider locale='id'>
                                    <FormattedNumber
                                      value={
                                        discount.vat || 0
                                      }
                                    />
                                  </IntlProvider>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      {/*end::Table*/}
                    </div>}
                    {/*end::Content*/}

                    {/*begin::Label*/}
                    <div className='fw-bold fs-3 text-gray-800 mt-12'>Description</div>
                    {/*end::Label*/}

                    {/*begin::Content*/}
                    <div className='flex-grow-1'>
                      {/*begin::Table*/}
                      <div className='table-responsive border-bottom mb-9'>
                        <table className='table mb-3'>
                          <thead>
                            <tr className='border-bottom fs-6 fw-bold text-muted'>
                              <th className='min-w-175px pb-2'>Transaction</th>
                              <th className='min-w-70px text-end pb-2'>Qty</th>
                              <th className='min-w-80px text-end pb-2'></th>
                              <th className='min-w-100px text-end pb-2'>Amount</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr
                              key={salesInvoice?.id}
                              className='fw-bold text-gray-700 fs-5 text-end'>
                              <td className='d-flex align-items-center pt-6'>
                                <i className='fa fa-genderless text-primary fs-2 me-2' />
                                {moment(salesInvoice?.invoice_date).format('DD')} - {moment(salesInvoice?.invoice_due_date).format('DD MMMM yyyy')}
                              </td>
                              <td className='pt-6'>{summary ? summary?.total_treatment : 0}</td>
                              <td className='pt-6'></td>
                              <td className='pt-6 text-dark fw-bolder'>
                                Rp. <IntlProvider locale='id'>
                                  <FormattedNumber
                                    value={
                                      summary ? summary?.total_subtotal! : 0
                                    }
                                  />
                                </IntlProvider>
                              </td>
                            </tr>
                            {/* {reportTransaction?.transaction_payment?.map(transaction_payment => (
                              <tr
                                key={transaction_payment.payment_method_guid}
                                className='fw-bold text-gray-700 fs-5 text-end'>
                                <td className='d-flex align-items-center pt-6'>
                                  <i className='fa fa-genderless text-primary fs-2 me-2' />
                                  {transaction_payment.payment_method_name}
                                </td>
                                <td className='pt-6'></td>
                                <td className='pt-6'></td>
                                <td className='pt-6 text-dark fw-bolder'>
                                  Rp. <IntlProvider locale='id'>
                                    <FormattedNumber
                                      value={
                                        transaction_payment.total_payment_amount || 0
                                      }
                                    />
                                  </IntlProvider>
                                </td>
                              </tr>
                            ))} */}
                          </tbody>
                        </table>
                      </div>
                      {/*end::Table*/}
                    </div>
                    {/*end::Content*/}

                  </div>
                  {/*end::Wrapper*/}
                </div>
                {/*end::Invoice 2 content*/}
              </div>
              {/*end::Content*/}
              {/*begin::Sidebar*/}
              <div className='m-0 mt-20'>
                {/*begin::Invoice 2 sidebar*/}
                <div className='d-print-none border border-dashed border-gray-300 card-rounded w-md-350px p-9 bg-lighten'>
                  {/*begin::Title*/}
                  <h6 className='mb-8 fw-bolder text-gray-600 text-hover-primary'>DETAILS</h6>
                  {/*end::Title*/}
                  {/*begin::Item*/}
                  <div className='mb-6'>
                    <div className='fw-semibold text-gray-600 fs-7'>
                      Outlet Name:
                    </div>
                    <div className='fw-bold text-gray-800 fs-6'>
                      {salesInvoice?.outlet?.name ?? ''}
                    </div>
                  </div>
                  {/*end::Item*/}
                  {/*begin::Item*/}
                  <div className='mb-6'>
                    <div className='fw-semibold text-gray-600 fs-7'>
                      Address Outlet:
                    </div>
                    <div className='fw-bold text-gray-800 fs-6'>
                      {salesInvoice?.outlet?.address ?? '-'}
                    </div>
                  </div>
                  <div className='mb-6'>
                    <div className='fw-semibold text-gray-600 fs-7'>
                      Organization Name:
                    </div>
                    <div className='fw-bold text-gray-800 fs-6'>
                      {salesInvoice?.outlet?.organization?.name ?? '-'}
                    </div>
                  </div>
                  <div className='mb-6'>
                    <div className='fw-semibold text-gray-600 fs-7'>
                      Bank:
                    </div>
                    <div className='fw-bold text-gray-800 fs-6'>
                      {salesInvoice?.outlet?.organization?.bank_name ?? '-'}
                    </div>
                  </div>
                  <div className='mb-6'>
                    <div className='fw-semibold text-gray-600 fs-7'>
                      Bank Account:
                    </div>
                    <div className='fw-bold text-gray-800 fs-6'>
                      {salesInvoice?.outlet?.organization?.bank_account ?? '-'}
                    </div>
                  </div>
                  {/*end::Item*/}
                  {/*begin::Item*/}
                  {/* <div className='mb-6'>
                  <div className='fw-semibold text-gray-600 fs-7'>
                    Print Date:
                  </div>
                  <div className='fw-bold text-gray-800 fs-6'>
                    {moment().format('DD MMMM yyyy HH:mm')}
                  </div>
                </div> */}
                  {/*end::Item*/}
                  {/*begin::Item*/}
                  <div className='m-0'>
                    <div className='fw-semibold text-gray-600 fs-7'>Printed by:</div>
                    <div className='fw-bold text-gray-800 fs-6'>{currentUser?.detail_data?.fullname ?? ''}</div>
                  </div>
                  {/*end::Item*/}
                </div>
                {/*end::Invoice 2 sidebar*/}
                {/*begin::Section*/}
                <div className='d-print-none border border-dashed border-gray-300 card-rounded min-w-md-350px p-9 bg-lighten mt-8'>
                  {/*begin::Title*/}
                  <h6 className='mb-8 fw-bolder text-gray-600 text-hover-primary'>SUMMARY</h6>
                  {/*end::Title*/}
                  {/*begin::Item*/}
                  <div className='d-flex flex-stack mb-3'>
                    {/*begin::Accountname*/}
                    <div className='fw-semibold pe-10 text-gray-600 fs-7'>Revenue</div>
                    {/*end::Accountname*/}
                    {/*begin::Label*/}
                    <div className='text-end fw-bold fs-6 text-gray-800'>
                      Rp. <IntlProvider locale='id'>
                        <FormattedNumber
                          value={
                            summary?.total_revenue_onhand || 0
                          }
                        />
                      </IntlProvider>
                    </div>
                    {/*end::Label*/}
                  </div>
                  {/*end::Item*/}
                  {/*begin::Item*/}
                  <div className='d-flex flex-stack mb-3'>
                    {/*begin::Code*/}
                    <div className='fw-semibold pe-10 text-gray-600 fs-7'>Tax</div>
                    {/*end::Code*/}
                    {/*begin::Label*/}
                    <div className='text-end fw-bold fs-6 text-gray-800'>
                      Rp. <IntlProvider locale='id'>
                        <FormattedNumber
                          value={
                            summary?.total_tax || 0
                          }
                        />
                      </IntlProvider>
                    </div>
                    {/*end::Label*/}
                  </div>
                  {/*end::Item*/}
                  {/*begin::Item*/}
                  <div className='d-flex flex-stack mb-3'>
                    {/*begin::Code*/}
                    <div className='fw-semibold pe-10 text-gray-600 fs-7'>Service Charge</div>
                    {/*end::Code*/}
                    {/*begin::Label*/}
                    <div className='text-end fw-bold fs-6 text-gray-800'>
                      Rp. <IntlProvider locale='id'>
                        <FormattedNumber
                          value={
                            summary?.total_service || 0
                          }
                        />
                      </IntlProvider>
                    </div>
                    {/*end::Label*/}
                  </div>
                  {/*end::Item*/}
                  <div
                    className='d-flex flex-stack mb-3 border-bottom-dashed w-100 pb-3'
                    style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1 }}>
                    {/*begin::Code*/}
                    <div className='fw-semibold pe-10 text-gray-600 fs-7'>Revenue Exclude Tax and Service</div>
                    {/*end::Code*/}
                    {/*begin::Label*/}
                    <div className='text-end fw-bold fs-6 text-gray-800'>
                      Rp. <IntlProvider locale='id'>
                        <FormattedNumber
                          value={
                            summary?.total_revenue_exclude_tax_service || 0
                          }
                        />
                      </IntlProvider>
                    </div>
                    {/*end::Label*/}
                  </div>
                  { isDetail && <div>
                    <div className='d-flex flex-stack mb-3'>
                      {/*begin::Code*/}
                      <div className='fw-semibold pe-10 text-gray-600 fs-7'>Revenue Share to Outlet</div>
                      {/*end::Code*/}
                      {/*begin::Label*/}
                      <div className='text-end fw-bold fs-6 text-gray-800'>
                        Rp. <IntlProvider locale='id'>
                          <FormattedNumber
                            value={
                              summary?.total_revenue_share_to_outlet || 0
                            }
                          />
                        </IntlProvider>
                      </div>
                      {/*end::Label*/}
                    </div>
                    <div className='d-flex flex-stack mb-3'>
                      {/*begin::Code*/}
                      <div className='fw-semibold pe-10 text-gray-600 fs-7'>Revenue Share to Hotel</div>
                      {/*end::Code*/}
                      {/*begin::Label*/}
                      <div className='text-end fw-bold fs-6 text-gray-800'>
                        Rp. <IntlProvider locale='id'>
                          <FormattedNumber
                            value={
                              summary?.total_revenue_share_to_partner || 0
                            }
                          />
                        </IntlProvider>
                      </div>
                      {/*end::Label*/}
                    </div>
                    <div className='d-flex flex-stack mb-3'>
                      {/*begin::Code*/}
                      <div className='fw-semibold pe-10 text-gray-600 fs-7'>Service Charge to Outlet</div>
                      {/*end::Code*/}
                      {/*begin::Label*/}
                      <div className='text-end fw-bold fs-6 text-gray-800'>
                        Rp. <IntlProvider locale='id'>
                          <FormattedNumber
                            value={
                              summary?.total_service_share_to_outlet || 0
                            }
                          />
                        </IntlProvider>
                      </div>
                      {/*end::Label*/}
                    </div>
                    <div
                      className='d-flex flex-stack mb-3 border-bottom-dashed w-100 pb-3'
                      style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1 }}>
                      {/*begin::Code*/}
                      <div className='fw-semibold pe-10 text-gray-600 fs-7'>Service Charge to Hotel</div>
                      {/*end::Code*/}
                      {/*begin::Label*/}
                      <div className='text-end fw-bold fs-6 text-gray-800'>
                        Rp. <IntlProvider locale='id'>
                          <FormattedNumber
                            value={
                              summary?.total_service_share_to_partner || 0
                            }
                          />
                        </IntlProvider>
                      </div>
                      {/*end::Label*/}
                    </div>
                  </div>}
                  {/*begin::Item*/}
                  {/* <div className='d-flex flex-stack mb-3'> */}
                    {/*begin::Code*/}
                    {/* <div className='fw-semibold pe-10 text-gray-600 fs-7'>Total Additional</div> */}
                    {/*end::Code*/}
                    {/*begin::Label*/}
                    {/* <div className='text-end fw-bold fs-6 text-gray-800'>
                      Rp. <IntlProvider locale='id'>
                        <FormattedNumber
                          value={
                            sumAdditional || 0
                          }
                        />
                      </IntlProvider>
                    </div> */}
                    {/*end::Label*/}
                  {/* </div> */}
                  {/*end::Item*/}
                  {/*begin::Item*/}
                  {/* <div
                    className='d-flex flex-stack mb-3 border-bottom-dashed w-100 pb-3'
                    style={{ borderColor: '#ccc', borderWidth: '1px', flex: 1 }}> */}
                    {/*begin::Code*/}
                    {/* <div className='fw-semibold pe-10 text-gray-600 fs-7'>Total Discount</div> */}
                    {/*end::Code*/}
                    {/*begin::Label*/}
                    {/* <div className='text-end fw-bold fs-6 text-gray-800'>
                      Rp. <IntlProvider locale='id'>
                        <FormattedNumber
                          value={
                            sumDiscount || 0
                          }
                        />
                      </IntlProvider>
                    </div> */}
                    {/*end::Label*/}
                  {/* </div> */}
                  {/*end::Item*/}
                  {/*begin::Item*/}
                  <div className='d-flex flex-stack  mb-3'>
                    {/*begin::Code*/}
                    <div className='fw-semibold pe-10 text-gray-600 fs-7'>Grand Total</div>
                    {/*end::Code*/}
                    {/*begin::Label*/}
                    <div className='text-end fw-bold fs-6 text-gray-800'>
                      Rp. <IntlProvider locale='id'>
                        <FormattedNumber
                          value={
                            sumGrandTotal || 0
                          }
                        />
                      </IntlProvider>
                    </div>
                    {/*end::Label*/}
                  </div>
                  {/*end::Item*/}
                </div>
                {/*end::Section*/}
              </div>
              {/*end::Sidebar*/}
            </div>
            {/*end::Layout*/}
          </div>
          {/*end::Body*/}
        </div>
      </KTCardBody>
    </div>
  )
}

export { SalesInvoiceForm }


