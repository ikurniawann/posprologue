import {DATE_FORMAT, KTCardBody, QUERIES, isNotEmpty, toAbsoluteUrl} from '@/_metronic/helpers'
import {useSwal} from '@/app/core/SwalProvider'
import {capitalizeEachWord} from '@/app/utils'
import clsx from 'clsx'
import moment from 'moment'
import {useEffect, useState} from 'react'
import {Button} from 'react-bootstrap'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {useMutation, useQuery, useQueryClient} from 'react-query'
import {useNavigate, useParams} from 'react-router-dom'
import {toast} from 'react-toastify'
import {useAuth} from '../../auth'
import {TransactionDetail} from '../transaction-history-list/core/_models'
import {getIamAccessById, getTransactionById, voidTransaction} from '../transaction-history-list/core/_requests'
import {HistoryItemTable} from './history-item-table/HistoryItemTable'

const TransactionHistoryDetail = () => {
  const {currentUser} = useAuth()
  const {id} = useParams()
  const navigate = useNavigate()
  const enabledQuery: boolean = isNotEmpty(id)

  const [transactionDetail, setTransactionDetail] = useState<TransactionDetail>()
  const [iamAccess, setIamAccess] = useState<any>()

  const {swal} = useSwal()
  const queryClient = useQueryClient()

  const voidItem = useMutation(() => voidTransaction(id ?? ''), {
    // 💡 response of the mutation is passed to onSuccess
    onSuccess: () => {
      // ✅ update detail view directly
      queryClient.invalidateQueries([`${QUERIES.TRANSACTION_HISTORY_LIST}-transaction-${id}`])
      toast.update('voidTransaction', {
        type: toast.TYPE.SUCCESS,
        isLoading: false,
        render: 'Transaksi berhasil dibatalkan',
        hideProgressBar: false,
        autoClose: 3000,
      })
    },
  })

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

  const {data: responseIamAccess} = useQuery(
    `${QUERIES.TRANSACTION_HISTORY_LIST}-iam-access`,
    () => {
      return getIamAccessById('5f24f421-d351-4685-915a-9d48b7e516b5')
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

  useEffect(() => {
    setIamAccess(responseIamAccess?.response?.data?.has_access?.is_delete ?? false)
  }, [responseIamAccess])

  const handleBack = () => {
    navigate(-1)
  }

  const renderStatus = () => {
    let className = 'badge badge-info'

    switch (transactionDetail?.status_transaction?.toLowerCase()) {
      case 'awaiting payment':
        className = 'badge badge-info'
        break
      case 'partialy paid':
        className = 'badge badge-primary'
        break
      case 'completed':
        className = 'badge badge-success'
        break
      case 'canceled':
        className = 'badge badge-danger'
        break
      default:
        break
    }

    return (
      <span className={clsx(className, 'fs-3')}>
        {capitalizeEachWord(transactionDetail?.status_transaction || '')}
      </span>
    )
  }

  return (
    <>
      <KTCardBody className='py-4'>
        <div className='d-flex flex-stack pb-5'>
          <button className='btn btn-outline' type='button' onClick={handleBack}>
            <i className='bi bi-arrow-left me-3'></i>
            <span>Back</span>
          </button>
          {iamAccess &&
          transactionDetail?.status_transaction?.toLowerCase() !== 'canceled' ? (
            <Button
              className='btn btn-danger'
              onClick={() => {
                swal
                  ?.fire({
                    html: 'Apakah anda yakin ingin membatalkan transaksi ini?',
                    icon: 'warning',
                    buttonsStyling: false,
                    confirmButtonText: 'Ya, batalkan!',
                    cancelButtonText: 'Tidak',
                    showCancelButton: true,
                    customClass: {
                      confirmButton: 'btn fw-bold btn-danger',
                      cancelButton: 'btn fw-bold btn-active-light-primary',
                    },
                  })
                  .then(async (value) => {
                    if (value.isConfirmed) {
                      toast.loading('Loading...', {toastId: 'voidTransaction'})
                      await voidItem.mutateAsync()
                      // swal.fire({
                      //   title: 'Data berhasil dihapus',
                      //   icon: 'success',
                      //   buttonsStyling: false,
                      //   confirmButtonText: 'Ok, mengerti!',
                      //   customClass: {
                      //     confirmButton: 'btn fw-bold btn-primary',
                      //   },
                      // })
                    }
                  })
              }}
            >
              VOID
            </Button>
          ) : (
            <></>
          )}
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
                    <div className='d-flex flex-column gap-2'>
                      <a href='#'>
                        <img
                          alt='Logo'
                          src={toAbsoluteUrl('/media/logos/logo-twothirds.png')}
                          className='w-100px mb-3'
                        />
                      </a>
                      <span className='fs-5 fw-semibold text-muted'>
                        {transactionDetail?.outlet?.brand_name}
                        {transactionDetail?.outlet?.sub_brand_name
                          ? `- ${transactionDetail?.outlet?.sub_brand_name}`
                          : ''}
                      </span>
                    </div>
                    {/*end::Logo*/}
                    {/*begin::Label*/}
                    <div className='fw-bold fs-4 text-gray-800 mb-8'>
                      <div className='col-sm-12 d-flex flex-column gap-1 align-items-end text-right'>
                        <div>{renderStatus()}</div>
                        {/*end::Label*/}
                        <div className='fw-bold fs-1 text-gray-800'>
                          #{transactionDetail?.transaction_number}
                        </div>
                        {/*end::Label*/}
                        {/*end::Col*/}
                        <div className='fw-semibold fs-5 text-muted'>
                          {moment(transactionDetail?.created_at)?.format('D MMMM YYYY HH:mm:ss')}
                        </div>
                        {/*end::Col*/}
                        <div className='fw-semibold fs-5 text-muted'>
                          {transactionDetail?.employee?.employee_name}
                        </div>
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
                        <div className='fw-semibold fs-6 text-gray-600 mb-1'>Outlet</div>
                        {/*end::Label*/}
                        {/*end::Col*/}
                        <div className='fw-bold fs-3 text-gray-800'>
                          {transactionDetail?.outlet?.outlet_name}
                        </div>
                        <div className='fw-semibold'>
                          {transactionDetail?.outlet?.outlet_address}
                        </div>
                        <div className='fw-semibold'>{transactionDetail?.outlet?.outlet_area}</div>
                        {/*end::Col*/}
                      </div>
                      {/*end::Col*/}
                    </div>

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
                        <div className='col-md-8'>
                          {/*end::Label*/}
                          <div className='fw-semibold fs-6 text-gray-600 mb-1'>Notes:</div>
                          {/*end::Label*/}
                          {/*end::Col*/}
                          <div className='fw-bold fs-5 text-gray-800'>
                            {transactionDetail?.remarks}
                          </div>
                          {/*end::Col*/}
                        </div>
                        <div className='col-md-4'>
                          <div className='d-print-none border border-dashed border-gray-300 card-rounded min-w-md-350px p-9 bg-lighten'>
                            {/*begin::Item*/}
                            <div className='d-flex flex-stack mb-3'>
                              {/*begin::Accountname*/}
                              <div className='fw-semibold pe-10 text-gray-600 fs-5'>
                                Total Items
                              </div>
                              {/*end::Accountname*/}
                              {/*begin::Label*/}
                              <div className='text-end fw-bold fs-5 text-gray-800'>
                                {transactionDetail?.total_qty}
                              </div>
                              {/*end::Label*/}
                            </div>
                            {/*end::Item*/}
                            {/*begin::Item*/}
                            <div className='d-flex flex-stack mb-3'>
                              {/*begin::Accountnumber*/}
                              <div className='fw-semibold pe-10 text-gray-600 fs-5'>Disc. Product</div>
                              {/*end::Accountnumber*/}
                              {/*begin::Number*/}
                              <div className='text-end fw-bold fs-5 text-danger'>
                                <IntlProvider locale='id'>
                                  Rp{' '}
                                  <FormattedNumber value={transactionDetail?.total_product_discount || 0} />
                                </IntlProvider>
                              </div>
                              {/*end::Number*/}
                            </div>
                            {/*end::Item*/}
                            {/*begin::Item*/}
                            <div className='d-flex flex-stack mb-3'>
                              {/*begin::Accountname*/}
                              <div className='fw-semibold pe-10 text-gray-600 fs-5'>Disc. Transaction</div>
                              {/*end::Accountname*/}
                              {/*begin::Label*/}
                              <div className='text-end fw-bold fs-5 text-danger'>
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
                              {/*begin::Accountname*/}
                              <div className='fw-semibold pe-10 text-gray-600 fs-5'>Subtotal</div>
                              {/*end::Accountname*/}
                              {/*begin::Label*/}
                              <div className='text-end fw-bold fs-5 text-gray-800'>
                                <IntlProvider locale='id'>
                                  Rp{' '}
                                  <FormattedNumber value={transactionDetail?.revenue_exlcude_tax_service || 0} />
                                </IntlProvider>
                              </div>
                              {/*end::Label*/}
                            </div>
                            {/*end::Item*/}
                            {/*begin::Item*/}
                            <div className='d-flex flex-stack mb-3'>
                              {/*begin::Accountname*/}
                              <div className='fw-semibold pe-10 text-gray-600 fs-5'>Tax</div>
                              {/*end::Accountname*/}
                              {/*begin::Label*/}
                              <div className='text-end fw-bold fs-5 text-gray-800'>
                                <IntlProvider locale='id'>
                                  Rp{' '}
                                  <FormattedNumber value={transactionDetail?.additional_amount_tax || 0} />
                                </IntlProvider>
                              </div>
                              {/*end::Label*/}
                            </div>
                            {/*end::Item*/}
                            {/*begin::Item*/}
                            <div className='d-flex flex-stack mb-3'>
                              {/*begin::Accountname*/}
                              <div className='fw-semibold pe-10 text-gray-600 fs-5'>Service</div>
                              {/*end::Accountname*/}
                              {/*begin::Label*/}
                              <div className='text-end fw-bold fs-5 text-gray-800'>
                                <IntlProvider locale='id'>
                                  Rp{' '}
                                  <FormattedNumber value={transactionDetail?.additional_amount_service || 0} />
                                </IntlProvider>
                              </div>
                              {/*end::Label*/}
                            </div>
                            {/*end::Item*/}
                            {/*begin::Item*/}
                            <div className='d-flex flex-stack mb-3'>
                              {/*begin::Accountname*/}
                              <div className='fw-semibold pe-10 text-gray-600 fs-5'>Rounding</div>
                              {/*end::Accountname*/}
                              {/*begin::Label*/}
                              <div className='text-end fw-bold fs-5 text-gray-800'>
                                <IntlProvider locale='id'>
                                  Rp{' '}
                                  <FormattedNumber value={transactionDetail?.rounding || 0} />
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
                                  Rp <FormattedNumber value={transactionDetail?.total_amount || 0} />
                                </IntlProvider>
                              </div>
                              {/*end::Label*/}
                            </div>
                            {/*end::Item*/}
                            {/*begin::Item*/}
                            <div className='d-flex flex-stack mb-3'>
                              {/*begin::Code*/}
                              <div className='fw-semibold pe-10 text-gray-600 fs-4'>Charge</div>
                              {/*end::Code*/}
                              {/*begin::Label*/}
                              <div className='text-end fw-bold fs-3 text-gray-800'>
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
                              <div className='fw-semibold pe-10 text-gray-600 fs-4'>Method</div>
                              {/*end::Code*/}
                              {/*begin::Label*/}
                              {/* <div className='text-end fw-bold fs-3 text-gray-800'>
                                {transactionDetail?.transaction_payment
                                  ?.reduce((list: any[], item) => {
                                    const methodName = item?.payment_method_name
                                    const method = `${methodName} - ${item?.payment_channel_name}`
                                    list.push(method)
                                    return list
                                  }, [])
                                  .join(', ')}
                              </div> */}
                              {/*end::Label*/}
                            </div>
                            {/*end::Item*/}
                            {transactionDetail?.transaction_payment?.map((x) => {
                              return (
                                <div className='d-flex flex-stack fs-4'>
                                  <span className='fw-bold text-primary'>
                                    {x?.payment_method_name} - {x?.payment_method_name}
                                  </span>
                                  <span className='fw-bold text-end'>
                                    {moment(x?.payment_at).format(DATE_FORMAT.HUMAN_DATE)}
                                    <br />
                                    {moment(x.payment_at).format(DATE_FORMAT.TIME_FULL)}
                                  </span>
                                </div>
                              )
                            })}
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
