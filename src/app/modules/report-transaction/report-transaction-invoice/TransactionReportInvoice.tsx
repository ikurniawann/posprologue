import {FC, useEffect, useRef, useState} from 'react'
import {KTCardBody, toAbsoluteUrl} from '../../../../_metronic/helpers'
import {useReportTransaction} from '../core/RequestProvider'
import {useAuth} from '../../auth'
import {FilterReportTransaction, ReportTransaction, initialFilter} from '../core/_models'
import {getReportTransactions} from '../core/_requests'
import moment from 'moment'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {useQueryClient} from 'react-query'

const TransactionReportInvoice = () => {
  const {currentUser} = useAuth()
  const {
    setContentRef,
    start,
    end,
    isDetail,
    setDetail,
    setReportTransactionResponse,
    reportTransactionResponse,
    isInit,
  } = useReportTransaction()
  const [reportTransaction, setReportTransaction] = useState<ReportTransaction>()
  const [filterReportTransaction] = useState<FilterReportTransaction>(initialFilter)

  const contentRef = useRef(null)

  const guidEmployeeList = reportTransaction?.transaction_product?.map(
    (transaction_product) => transaction_product.pic_employee_guid
  )

  const uniqueEmployeeGuidList = Array.from(new Set(guidEmployeeList))
  // const queryClient = useQueryClient()

  const getTransactionReport = async () => {
    // queryClient.invalidateQueries()
    filterReportTransaction!.outlet_guid = currentUser?.detail_data?.outlet?.outlet_id!
    try {
      const res = await getReportTransactions(
        {
          ...filterReportTransaction,
          start_date: moment(filterReportTransaction.start_date)
            .local()
            .format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
          end_date: moment(filterReportTransaction!.end_date)
            .local()
            .format('yyyy-MM-DD[T]HH:mm:ss[Z]'),
        }!
      )
      setReportTransaction(res?.response?.data!)
      setReportTransactionResponse(res?.response?.data!)
    } catch (error) {}
  }

  useEffect(() => {
    setReportTransaction(reportTransactionResponse!)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reportTransactionResponse])

  useEffect(() => {
    if (contentRef?.current) {
      setContentRef(contentRef)
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contentRef?.current])

  useEffect(() => {
    setDetail(true)

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div ref={contentRef}>
      {((start && end) || isInit) && (
        <KTCardBody className='py-4'>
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
                      {/* <div className='fw-bold fs-1 text-gray-800 mb-8'>
                      Closing Shift Report
                    </div> */}
                      {/*end::Label*/}
                    </div>
                    {/*end::Top*/}
                    {/*begin::Wrapper*/}
                    <div className='m-0'>
                      {/*begin::Row*/}
                      <div className='row g-5 mb-12'>
                        {/*end::Col*/}
                        <div className='fw-bold fs-1 text-gray-800 mb-8'>Closing Shift Report</div>
                        <div className='col-sm-6'>
                          {/*end::Label*/}
                          <div className='fw-semibold fs-7 text-gray-600 mb-1'>Report Date:</div>
                          {/*end::Label*/}
                          {/*end::Col*/}
                          <div className='fw-bold fs-6 text-gray-800'>
                            {start
                              ? moment(start).format('DD MMMM yyyy HH:mm')
                              : moment().format('DD MMMM yyyy') + ' 00:00'}{' '}
                            -{' '}
                            {end
                              ? moment(end).format('DD MMMM yyyy HH:mm')
                              : moment().format('DD MMMM yyyy') + ' 23:59'}
                          </div>
                          {/*end::Col*/}
                        </div>
                        {/*end::Col*/}
                      </div>
                      {/*end::Row*/}

                      {/*begin::Label*/}
                      <div className='fw-bold fs-3 text-gray-800'>Treatment</div>
                      {/*end::Label*/}

                      {/*begin::Content*/}
                      <div className='flex-grow-1'>
                        {/*begin::Table*/}
                        <div className='table-responsive border-bottom mb-9'>
                          <table className='table mb-3'>
                            <thead>
                              <tr className='border-bottom fs-6 fw-bold text-muted'>
                                <th className='min-w-175px pb-2'>Therapist Name / Variant</th>
                                <th className='min-w-70px text-end pb-2'></th>
                                <th className='min-w-80px text-end pb-2'>Quantity</th>
                                <th className='min-w-100px text-end pb-2'>Subtotal</th>
                              </tr>
                            </thead>
                            <tbody>
                              {uniqueEmployeeGuidList?.map((guid, index) => {
                                const transaction_product =
                                  reportTransaction?.transaction_product?.find(
                                    (transaction_product) =>
                                      transaction_product.pic_employee_guid === guid
                                  )
                                const products = reportTransaction?.transaction_product?.filter(
                                  (transaction_product) =>
                                    transaction_product.pic_employee_guid === guid
                                )

                                return (
                                  <tr key={guid + '-main-' + index} className='fs-5'>
                                    <td className='d-flex align-items-start pt-6 text-gray-600'>
                                      <i className='fa fa-genderless text-primary fs-2 me-2' />
                                      <div className='d-flex flex-column'>
                                        <div className='d-flex justify-content-start align-items-start fw-bold text-gray-700 mb-1'>
                                          {transaction_product?.pic_employee_name}
                                        </div>
                                        <div className='ms-5'>
                                          {products?.map((product, index) => (
                                            <div
                                              key={product.pic_employee_guid + '-name-' + index}
                                              className='mb-3'
                                            >
                                              {product.sku_product_name +
                                                ` (${product.sku_product_variant})`}
                                            </div>
                                          ))}
                                        </div>
                                      </div>
                                    </td>
                                    <td className='pt-6'></td>
                                    <td className='pt-6 text-end'>
                                      <div className='d-flex flex-column'>
                                        <div
                                          className='d-flex justify-content-start align-items-start fw-bold text-gray-700 mb-1'
                                          style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                                        >
                                          Empty
                                        </div>
                                        {products?.map((product, index) => (
                                          <div
                                            key={product.pic_employee_guid + '-qty-' + index}
                                            className='ms-5 mb-3'
                                          >
                                            {product.total_qty}
                                          </div>
                                        ))}
                                      </div>
                                    </td>
                                    <td className='pt-6 text-dark fw-bolder text-end'>
                                      <div className='d-flex flex-column'>
                                        <div
                                          className='d-flex justify-content-start align-items-start fw-bold text-gray-700 mb-1'
                                          style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                                        >
                                          Empty
                                        </div>
                                        {products?.map((product, index) => (
                                          <div
                                            key={product.pic_employee_guid + '-subtotal-' + index}
                                            className='ms-5 mb-3'
                                          >
                                            Rp.{' '}
                                            <IntlProvider locale='id'>
                                              <FormattedNumber
                                                value={product.total_subtotal || 0}
                                              />
                                            </IntlProvider>
                                          </div>
                                        ))}
                                      </div>
                                    </td>
                                  </tr>
                                )
                              })}
                            </tbody>
                          </table>
                        </div>
                        {/*end::Table*/}
                      </div>
                      {/*end::Content*/}

                      {/*begin::Label*/}
                      <div className='fw-bold fs-3 text-gray-800 mt-12'>Method Payment</div>
                      {/*end::Label*/}

                      {/*begin::Content*/}
                      <div className='flex-grow-1'>
                        {/*begin::Table*/}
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
                              {reportTransaction?.transaction_payment?.map(
                                (transaction_payment) => (
                                  <tr
                                    key={transaction_payment.payment_method_guid}
                                    className='fw-bold text-gray-700 fs-5 text-end'
                                  >
                                    <td className='d-flex align-items-center pt-6'>
                                      <i className='fa fa-genderless text-primary fs-2 me-2' />
                                      {transaction_payment.payment_method_name}
                                    </td>
                                    <td className='pt-6'></td>
                                    <td className='pt-6'></td>
                                    <td className='pt-6 text-dark fw-bolder'>
                                      Rp.{' '}
                                      <IntlProvider locale='id'>
                                        <FormattedNumber
                                          value={transaction_payment.total_payment_amount || 0}
                                        />
                                      </IntlProvider>
                                    </td>
                                  </tr>
                                )
                              )}
                            </tbody>
                          </table>
                        </div>
                        {/*end::Table*/}
                      </div>
                      {/*end::Content*/}

                      {/*begin::Label*/}
                      <div className='fw-bold fs-3 text-gray-800 mt-12'>Book Order Type</div>
                      {/*end::Label*/}

                      {/*begin::Content*/}
                      <div className='flex-grow-1'>
                        {/*begin::Table*/}
                        {/*begin::Item*/}
                        <div className='d-flex flex-stack mt-3 mb-3'>
                          {/*begin::Accountname*/}
                          <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                            <div className='timeline-badge d-flex align-items-center'>
                              <i className='fa fa-genderless text-primary fs-1 me-3'></i>
                              Walk In
                            </div>
                          </div>
                          {/*end::Accountname*/}
                          {/*begin::Label*/}
                          <div className='text-end fw-bold fs-6 text-gray-800'>
                            {reportTransaction?.transaction_summary?.total_walk_in ?? 0}
                          </div>
                          {/*end::Label*/}
                        </div>
                        {/*end::Item*/}
                        {/*begin::Item*/}
                        <div className='d-flex flex-stack mb-3'>
                          {/*begin::Accountname*/}
                          <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                            <div className='timeline-badge d-flex align-items-center'>
                              <i className='fa fa-genderless text-primary fs-1 me-3'></i>
                              Cabin
                            </div>
                          </div>
                          {/*end::Accountname*/}
                          {/*begin::Label*/}
                          <div className='text-end fw-bold fs-6 text-gray-800'>
                            {reportTransaction?.transaction_summary?.total_cabin ?? 0}
                          </div>
                          {/*end::Label*/}
                        </div>
                        {/*end::Item*/}
                        {/*begin::Item*/}
                        <div className='d-flex flex-stack mb-3'>
                          {/*begin::Accountname*/}
                          <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                            <div className='timeline-badge d-flex align-items-center'>
                              <i className='fa fa-genderless text-primary fs-1 me-3'></i>
                              In Room
                            </div>
                          </div>
                          {/*end::Accountname*/}
                          {/*begin::Label*/}
                          <div className='text-end fw-bold fs-6 text-gray-800'>
                            {reportTransaction?.transaction_summary?.total_in_room ?? 0}
                          </div>
                          {/*end::Label*/}
                        </div>
                        {/*end::Item*/}
                        {/*end::Table*/}
                      </div>
                      {/*end::Content*/}

                      {/*begin::Label*/}
                      <div className='fw-bold fs-3 text-gray-800 mt-12'>Gender</div>
                      {/*end::Label*/}

                      {/*begin::Content*/}
                      <div className='flex-grow-1'>
                        {/*begin::Table*/}
                        {/*begin::Item*/}
                        <div className='d-flex flex-stack mb-3'>
                          {/*begin::Accountname*/}
                          <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                            <div className='timeline-badge d-flex align-items-center'>
                              <i className='fa fa-genderless text-primary fs-1 me-3'></i>
                              Male
                            </div>
                          </div>
                          {/*end::Accountname*/}
                          {/*begin::Label*/}
                          <div className='text-end fw-bold fs-6 text-gray-800'>
                            {reportTransaction?.transaction_summary?.total_gender_male ?? 0}
                          </div>
                          {/*end::Label*/}
                        </div>
                        {/*end::Item*/}
                        {/*begin::Item*/}
                        <div className='d-flex flex-stack mb-3'>
                          {/*begin::Accountname*/}
                          <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                            <div className='timeline-badge d-flex align-items-center'>
                              <i className='fa fa-genderless text-primary fs-1 me-3'></i>
                              Female
                            </div>
                          </div>
                          {/*end::Accountname*/}
                          {/*begin::Label*/}
                          <div className='text-end fw-bold fs-6 text-gray-800'>
                            {reportTransaction?.transaction_summary?.total_gender_female ?? 0}
                          </div>
                          {/*end::Label*/}
                        </div>
                        {/*end::Item*/}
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
                  <div className='m-0 mt-20'>
                    {/*begin::Invoice 2 sidebar*/}
                    <div className='d-print-none border border-dashed border-gray-300 card-rounded w-md-350px p-9 bg-lighten'>
                      {/*begin::Title*/}
                      <h6 className='mb-8 fw-bolder text-gray-600 text-hover-primary'>DETAILS</h6>
                      {/*end::Title*/}
                      {/*begin::Item*/}
                      <div className='mb-6'>
                        <div className='fw-semibold text-gray-600 fs-7'>Outlet Name:</div>
                        <div className='fw-bold text-gray-800 fs-6'>
                          {reportTransaction?.outlet?.outlet_name ?? '-'}
                        </div>
                      </div>
                      {/*end::Item*/}
                      {/*begin::Item*/}
                      <div className='mb-6'>
                        <div className='fw-semibold text-gray-600 fs-7'>Address Outlet:</div>
                        <div className='fw-bold text-gray-800 fs-6'>
                          {reportTransaction?.outlet?.outlet_address ?? '-'}
                        </div>
                      </div>
                      {/*end::Item*/}
                      {/*begin::Item*/}
                      <div className='mb-6'>
                        <div className='fw-semibold text-gray-600 fs-7'>Print Date:</div>
                        <div className='fw-bold text-gray-800 fs-6'>
                          {moment().format('DD MMMM yyyy HH:mm')}
                        </div>
                      </div>
                      {/*end::Item*/}
                      {/*begin::Item*/}
                      <div className='m-0'>
                        <div className='fw-semibold text-gray-600 fs-7'>Printed by:</div>
                        <div className='fw-bold text-gray-800 fs-6'>
                          {currentUser?.detail_data?.fullname ?? ''}
                        </div>
                      </div>
                      {/*end::Item*/}
                    </div>
                    {/*end::Invoice 2 sidebar*/}
                    {/*begin::Section*/}
                    <div className='d-print-none border border-dashed border-gray-300 card-rounded min-w-md-350px p-9 bg-lighten mt-8'>
                      {/*begin::Title*/}
                      <h6 className='mb-8 fw-bolder text-gray-600 text-hover-primary'>Summary</h6>
                      {/*end::Title*/}
                      {/*begin::Item*/}
                      <div className='d-flex flex-stack mb-3'>
                        {/*begin::Accountname*/}
                        <div className='fw-semibold pe-10 text-gray-600 fs-7'>Total Items</div>
                        {/*end::Accountname*/}
                        {/*begin::Label*/}
                        <div className='text-end fw-bold fs-6 text-gray-800'>
                          {reportTransaction?.transaction_product?.length}
                        </div>
                        {/*end::Label*/}
                      </div>
                      {/*end::Item*/}
                      {/*begin::Item*/}
                      <div className='d-flex flex-stack mb-3'>
                        {/*begin::Accountname*/}
                        <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                          Total Transaction
                        </div>
                        {/*end::Accountname*/}
                        {/*begin::Label*/}
                        <div className='text-end fw-bold fs-6 text-gray-800'>
                          {reportTransaction?.transaction_summary?.total_treatment ?? 0}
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
                          Rp.{' '}
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={reportTransaction?.transaction_summary?.total_subtotal || 0}
                            />
                          </IntlProvider>
                        </div>
                        {/*end::Number*/}
                      </div>
                      {/*end::Item*/}
                      {/*begin::Item*/}
                      <div className='d-flex flex-stack mb-3'>
                        {/*begin::Code*/}
                        <div className='fw-semibold pe-10 text-gray-600 fs-7'>Discount</div>
                        {/*end::Code*/}
                        {/*begin::Label*/}
                        <div className='text-end fw-bold fs-6 text-gray-800'>
                          Rp.{' '}
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={
                                reportTransaction?.transaction_summary?.total_discount_product || 0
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
                          Rp.{' '}
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={reportTransaction?.transaction_summary?.total_tax || 0}
                            />
                          </IntlProvider>
                        </div>
                        {/*end::Label*/}
                      </div>
                      {/*end::Item*/}
                      {/*begin::Item*/}
                      <div className='d-flex flex-stack mb-3'>
                        {/*begin::Code*/}
                        <div className='fw-semibold pe-10 text-gray-600 fs-7'>Service</div>
                        {/*end::Code*/}
                        {/*begin::Label*/}
                        <div className='text-end fw-bold fs-6 text-gray-800'>
                          Rp.{' '}
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={reportTransaction?.transaction_summary?.total_service || 0}
                            />
                          </IntlProvider>
                        </div>
                        {/*end::Label*/}
                      </div>
                      {/*end::Item*/}
                      {/*begin::Item*/}
                      <div className='d-flex flex-stack  mb-3'>
                        {/*begin::Code*/}
                        <div className='fw-semibold pe-10 text-gray-600 fs-7'>Grand Total</div>
                        {/*end::Code*/}
                        {/*begin::Label*/}
                        <div className='text-end fw-bold fs-6 text-gray-800'>
                          Rp.{' '}
                          <IntlProvider locale='id'>
                            <FormattedNumber
                              value={reportTransaction?.transaction_summary?.total_grandtotal || 0}
                            />
                          </IntlProvider>
                        </div>
                        {/*end::Label*/}
                      </div>
                      {isDetail && (
                        <div>
                          <div className='d-flex flex-stack mb-3'>
                            {/*begin::Code*/}
                            <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                              Revenue exclude tax and service
                            </div>
                            {/*end::Code*/}
                            {/*begin::Label*/}
                            <div className='text-end fw-bold fs-6 text-gray-800'>
                              Rp.{' '}
                              <IntlProvider locale='id'>
                                <FormattedNumber
                                  value={
                                    reportTransaction?.transaction_summary
                                      ?.total_revenue_exclude_tax_service || 0
                                  }
                                />
                              </IntlProvider>
                            </div>
                            {/*end::Label*/}
                          </div>
                          <div className='d-flex flex-stack mb-3'>
                            {/*begin::Code*/}
                            <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                              Revenue share to Outlet
                            </div>
                            {/*end::Code*/}
                            {/*begin::Label*/}
                            <div className='text-end fw-bold fs-6 text-gray-800'>
                              Rp.{' '}
                              <IntlProvider locale='id'>
                                <FormattedNumber
                                  value={
                                    reportTransaction?.transaction_summary?.revenue_share_outlet ||
                                    0
                                  }
                                />
                              </IntlProvider>
                            </div>
                            {/*end::Label*/}
                          </div>
                          <div className='d-flex flex-stack mb-3'>
                            {/*begin::Code*/}
                            <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                              Revenue share to Hotel
                            </div>
                            {/*end::Code*/}
                            {/*begin::Label*/}
                            <div className='text-end fw-bold fs-6 text-gray-800'>
                              Rp.{' '}
                              <IntlProvider locale='id'>
                                <FormattedNumber
                                  value={
                                    reportTransaction?.transaction_summary?.revenue_share_partner ||
                                    0
                                  }
                                />
                              </IntlProvider>
                            </div>
                            {/*end::Label*/}
                          </div>
                          <div className='d-flex flex-stack mb-3'>
                            {/*begin::Code*/}
                            <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                              Service share to Outlet
                            </div>
                            {/*end::Code*/}
                            {/*begin::Label*/}
                            <div className='text-end fw-bold fs-6 text-gray-800'>
                              Rp.{' '}
                              <IntlProvider locale='id'>
                                <FormattedNumber
                                  value={
                                    reportTransaction?.transaction_summary?.service_share_outlet ||
                                    0
                                  }
                                />
                              </IntlProvider>
                            </div>
                            {/*end::Label*/}
                          </div>
                          <div className='d-flex flex-stack'>
                            {/*begin::Code*/}
                            <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                              Service share to Hotel
                            </div>
                            {/*end::Code*/}
                            {/*begin::Label*/}
                            <div className='text-end fw-bold fs-6 text-gray-800'>
                              Rp.{' '}
                              <IntlProvider locale='id'>
                                <FormattedNumber
                                  value={
                                    reportTransaction?.transaction_summary?.service_share_partner ||
                                    0
                                  }
                                />
                              </IntlProvider>
                            </div>
                            {/*end::Label*/}
                          </div>
                        </div>
                      )}
                      {/*end::Item*/}
                    </div>
                    {/*end::Section*/}
                  </div>
                </div>
                {/*end::Sidebar*/}
              </div>
              {/*end::Layout*/}
            </div>
            {/*end::Body*/}
          </div>
        </KTCardBody>
      )}
    </div>
  )
}

export {TransactionReportInvoice}
