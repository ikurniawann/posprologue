import { FC, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { KTCardBody, QUERIES, isNotEmpty, toAbsoluteUrl } from '../../../../../_metronic/helpers'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import moment from 'moment'
import { InputTextAreaGroup } from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import { SalesInvoiceFormAddtionalData } from './SalesInvoiceFormAddtionalData'
import { SalesInvoiceFormDiscount } from './SalesInvoiceFormDiscount'
import { getOutletDropdown } from '@/app/core/master-data/outlet/_requests'
import { initialFilterOutlet, initialFilterPartnerOrganization } from '@/app/modules/outlet/core/_models'
import { DropdownAsyncSelect } from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { useDropzone } from 'react-dropzone'
import { Transaction, initialFilterTransaction } from '@/app/modules/pos/core/_models'
import { getTransactions } from '@/app/modules/pos/core/_requests'
import { useAuth } from '@/app/modules/auth'
import { FormattedNumber, IntlProvider } from 'react-intl'
import * as Yup from 'yup'
import { FormikProvider, useFormik } from 'formik'
import { createSalesInvoice, getSalesInvoiceById, updateSalesInvoice, createSalesInvoicePayment } from '../../core/_requests'
import { useQuery } from 'react-query'
import { getPartnerOrganizations } from '@/app/modules/partner-organization/core/_requests'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { toast } from 'react-toastify'
import { Spinner } from 'react-bootstrap'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { formatRupiah, removeDots } from '@/app/utils'
import { initialFilterCOA } from '@/app/core/accounting/coa/_model'
import { getCoaDropdown } from '@/app/core/accounting/coa/_requests'
import { SalesInvoice } from '../../core/_models'

const optionsStatusInvoice = [
  { value: 'draft', label: 'Draft' },
  { value: 'active', label: 'Active' },
  { value: 'partial', label: 'Partial' },
  { value: 'payment completed', label: 'Payment Completed' },
  { value: 'canceled', label: 'Canceled' },
  { value: 'deleted', label: 'Deleted' },
]

const optionsTermofPayment = [
  { value: '1', label: '15 Days' },
  { value: '2', label: '30 Days' },
  { value: '3', label: '60 Days' },
  { value: '4', label: '90 Days' },
  { value: '5', label: 'Custom' },
]

const salesInvoiceScheme = Yup.object().shape({
  outlet_id: Yup.string().required('Outlet tidak boleh kosong'),
  partner_id: Yup.string().required('Invoice to tidak boleh kosong'),
  invoice_date: Yup.string().required('Invoice date tidak boleh kosong'),
  invoice_due_date: Yup.string().required('Invoice due date tidak boleh kosong'),
  transaction_start_date: Yup.string().required('Transaction start date tidak boleh kosong'),
  transaction_end_date: Yup.string().required('Transaction end date tidak boleh kosong'),
})

interface SalesInvoiceRequest {
  outlet_id?: string;
  outlet_name?: string;
  partner_id?: string;
  partner_name?: string;
  account_id?: string;
  account_name?: string;
  invoice_date?: string;
  invoice_due_date?: string;
  transaction_start_date?: string;
  transaction_end_date?: string;
  tax?: number;
  service_fee?: number;
  revenue?: number;
  revenue_excluded_tax_service?: number;
  revenue_share_outlet?: number;
  revenue_share_partner?: number;
  service_share_outlet?: number;
  service_share_partner?: number;
  total_additional?: number;
  total_discount?: number;
  grand_total?: number;
  total_payment?: number;
  outstanding?: number;
  invoice_additional?: any;
  invoice_discount?: any;
  invoice_detail?: any;
  remarks?: string;
  status?: string;
}

const salesInvoiceInitialValue: SalesInvoiceRequest = {
  outlet_id: '',
  outlet_name: '',
  partner_id: '',
  partner_name: '',
  account_id: '',
  account_name: '',
  invoice_date: '0001-01-01T00:00:00Z',
  invoice_due_date: '0001-01-01T00:00:00Z',
  transaction_start_date: '0001-01-01T00:00:00Z',
  transaction_end_date: '0001-01-01T00:00:00Z',
  tax: 0, // FE sum total tax dari list trx
  service_fee: 0, // FE sum total service fee dari trx
  revenue: 0, // FE sum dari list trx
  revenue_excluded_tax_service: 0, // Dari data trx (sum) // FE
  revenue_share_outlet: 0, // calculate from BE (function)
  revenue_share_partner: 0, // calculate from BE (function)
  service_share_outlet: 0, // calculate from BE (function) 
  service_share_partner: 0, // calculate from BE (function)
  total_additional: 0,
  total_discount: 0,
  grand_total: 0,
  total_payment: 0, // DEFAULT 0
  outstanding: 0, // DEFAULT == grand_total
  invoice_additional: [], // data list additional
  invoice_discount: [], // data list dicount
  invoice_detail: [], // data list trx
  remarks: '',
  status: '' // awaiting for payment, draft
}

const paymentInvoiceInitialValue = {
  invoice_id: '',
  Amount: 0,
  Memo: ''
}


const loadOutlet = async (inputValue: any) => {
  try {
    const requestBody = initialFilterOutlet
    requestBody!.filter!.set_name = inputValue !== ''
    requestBody!.filter!.name = inputValue
    requestBody!.limit = 50
    const data = await getOutletDropdown(requestBody)

    // Transform data to options format expected by react-select
    const options = data.response?.data?.map((item) => ({
      value: item.guid,
      label: item.name,
    }));

    return options
  } catch (error) {
    console.error(error)
    return []
  }
};

const loadPartnerOrganization = async (inputValue: any) => {
  try {
    const requestBody = initialFilterPartnerOrganization
    requestBody!.filter!.set_name = inputValue !== ''
    requestBody!.filter!.name = inputValue
    requestBody!.limit = 50;
    const data = await getPartnerOrganizations(requestBody)

    // Transform data to options format expected by react-select
    const options = data.response?.data?.map((item) => ({
      value: item.guid,
      label: item.name,
    }))

    return options
  } catch (error) {
    console.error(error)
    return []
  }
}

const loadCoa = async (inputValue: any) => {
  try {
    const requestBody = initialFilterCOA;
    requestBody!.filter!.set_account_name = inputValue !== ''
    requestBody!.filter!.account_name = inputValue
    requestBody!.filter!.set_account_code = inputValue !== ''
    requestBody!.filter!.account_code = inputValue
    requestBody!.filter!.set_account_category_id = true
    requestBody!.filter!.account_category_id = '28633e48-11f2-4879-993b-3c9c40a31cbc'!
    requestBody!.limit = 50;
    const data = await getCoaDropdown(requestBody);

    // Transform data to options format expected by react-select
    const options = data.response?.data?.map((item) => ({
      value: item.id,
      label: '(' + item?.account_code + ') ' + item?.account_name?.en,
    }));

    return options;
  } catch (error) {
    console.error(error);
    return [];
  }
};

const SalesInvoiceForm: FC = () => {
  const { id } = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const { currentUser } = useAuth()
  const [transactions, setTransactions] = useState<Array<Transaction>>([])
  const [salesInvoice, setSalesInvoice] = useState<SalesInvoice>()

  const additionalRef = useRef(null);

  const sumRevenue = transactions?.reduce((accumulator, currentValue) => accumulator + currentValue?.grandtotal!, 0)
  const sumTax = transactions?.reduce((accumulator, currentValue) => accumulator + currentValue?.additional_amount_tax!, 0)
  const sumService = transactions?.reduce((accumulator, currentValue) => accumulator + currentValue?.additional_amount_service!, 0)
  const sumRevenueExcludeTaxService = transactions?.reduce((accumulator, currentValue) => accumulator + currentValue?.revenue_exlcude_tax_service!, 0)
  const revenueSharedOutlet = 0
  const serviceChargeOutlet = 0
  const serviceChargePartner = 0

  const isBrowser = () => typeof window !== 'undefined'; //The approach recommended by Next.js

  function scrollToTop() {
    if (!isBrowser()) return;
    window.scrollTo({ top: 20, behavior: 'smooth' });
  }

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

  // const sumAdditional = values.invoice_additional?.data?.reduce((accumulator, currentValue) => accumulator + currentValue?.vat!, 0)
  // const sumDiscount = values.invoice_discount?.data?.reduce((accumulator, currentValue) => accumulator + currentValue?.vat!, 0)

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setSalesInvoice(data!)
    }
  }, [response])

  const daysBetween = moment(salesInvoice?.invoice_due_date).diff(moment(salesInvoice?.invoice_date), 'days')

  return (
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
                      <div className='fw-bold fs-6 text-gray-800'>{moment(salesInvoice?.transaction_start_date).format('DD MMMM yyyy HH:mm')}</div>
                      {/*end::Col*/}
                    </div>
                    <div className='col-sm-6'>
                      {/*end::Label*/}
                      <div className='fw-semibold fs-7 text-gray-600 mb-1'>Due Date:</div>
                      {/*end::Label*/}
                      {/*end::Col*/}
                      <div className='fw-bold fs-6 text-gray-800'>
                      <span className="pe-2">{moment(salesInvoice?.invoice_due_date).format('DD MMMM yyyy')}</span> 
                        <span className="fs-7 text-danger align-items-center">
                          <span className="bullet bullet-dot bg-danger me-2" />
                          Due in {daysBetween} days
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
                      <div className='fw-semibold fs-7 text-gray-600'>{salesInvoice?.outlet?.name}</div>
                      {/*end::Col*/}
                    </div>
                    {/*end::Col*/}
                  </div>
                  {/*end::Row*/}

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
            <div className='m-0'>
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
                    {currentUser?.detail_data?.outlet?.outlet_name ?? ''}
                  </div>
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='mb-6'>
                  <div className='fw-semibold text-gray-600 fs-7'>
                    Address Outlet:
                  </div>
                  <div className='fw-bold text-gray-800 fs-6'>
                    {salesInvoice?.outlet?.name ?? ''}
                  </div>
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='mb-6'>
                  <div className='fw-semibold text-gray-600 fs-7'>
                    Print Date:
                  </div>
                  <div className='fw-bold text-gray-800 fs-6'>
                    {moment().format('DD MMMM yyyy HH:mm')}
                  </div>
                </div>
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
                <h6 className='mb-8 fw-bolder text-gray-600 text-hover-primary'>Summary</h6>
                {/*end::Title*/}
                {/*begin::Item*/}
                <div className='d-flex flex-stack mb-3'>
                  {/*begin::Accountname*/}
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>Walk In</div>
                  {/*end::Accountname*/}
                  {/*begin::Label*/}
                  {/* <div className='text-end fw-bold fs-6 text-gray-800'>{reportTransaction?.transaction_summary?.total_walk_in ?? 0}</div> */}
                  {/*end::Label*/}
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='d-flex flex-stack mb-3'>
                  {/*begin::Accountname*/}
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>Cabin</div>
                  {/*end::Accountname*/}
                  {/*begin::Label*/}
                  {/* <div className='text-end fw-bold fs-6 text-gray-800'>{reportTransaction?.transaction_summary?.total_cabin ?? 0}</div> */}
                  {/*end::Label*/}
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='d-flex flex-stack mb-3'>
                  {/*begin::Accountname*/}
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>In Room</div>
                  {/*end::Accountname*/}
                  {/*begin::Label*/}
                  {/* <div className='text-end fw-bold fs-6 text-gray-800'>{reportTransaction?.transaction_summary?.total_in_room ?? 0}</div> */}
                  {/*end::Label*/}
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='d-flex flex-stack mb-3'>
                  {/*begin::Accountname*/}
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>Total Items</div>
                  {/*end::Accountname*/}
                  {/*begin::Label*/}
                  <div className='text-end fw-bold fs-6 text-gray-800'>
                    {/* {reportTransaction?.transaction_product?.length} */}
                  </div>
                  {/*end::Label*/}
                </div>
                {/*end::Item*/}
                {/*begin::Item*/}
                <div className='d-flex flex-stack mb-3'>
                  {/*begin::Accountname*/}
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>Total Transaction</div>
                  {/*end::Accountname*/}
                  {/*begin::Label*/}
                  <div className='text-end fw-bold fs-6 text-gray-800'>
                    {/* {reportTransaction?.transaction_summary?.total_transaction ?? 0} */}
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
                    Rp. <IntlProvider locale='id'>
                      {/* <FormattedNumber
                          value={
                            reportTransaction?.transaction_summary?.total_subtotal || 0
                          }
                        /> */}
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
                    Rp. <IntlProvider locale='id'>
                      {/* <FormattedNumber
                          value={
                            reportTransaction?.transaction_summary?.total_discount_product || 0
                          }
                        /> */}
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
                          0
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
                  <div className='fw-semibold pe-10 text-gray-600 fs-7'>Service</div>
                  {/*end::Code*/}
                  {/*begin::Label*/}
                  <div className='text-end fw-bold fs-6 text-gray-800'>Rp. 0</div>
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
                    Rp. <IntlProvider locale='id'>
                      {/* <FormattedNumber
                          value={
                            reportTransaction?.transaction_summary?.total_grandtotal || 0
                          }
                        /> */}
                    </IntlProvider>
                  </div>
                  {/*end::Label*/}
                </div>
                {<div>
                  <div className='d-flex flex-stack mb-3'>
                    {/*begin::Code*/}
                    <div className='fw-semibold pe-10 text-gray-600 fs-7'>Revenue exclude tax and service</div>
                    {/*end::Code*/}
                    {/*begin::Label*/}
                    <div className='text-end fw-bold fs-6 text-gray-800'>
                      Rp. <IntlProvider locale='id'>
                        {/* <FormattedNumber
                            value={
                              reportTransaction?.transaction_summary?.total_revenue_exlcude_tax_service || 0
                            }
                          /> */}
                      </IntlProvider>
                    </div>
                    {/*end::Label*/}
                  </div>
                  <div className='d-flex flex-stack mb-3'>
                    {/*begin::Code*/}
                    <div className='fw-semibold pe-10 text-gray-600 fs-7'>Revenue share to Outlet</div>
                    {/*end::Code*/}
                    {/*begin::Label*/}
                    <div className='text-end fw-bold fs-6 text-gray-800'>
                      Rp. <IntlProvider locale='id'>
                        {/* <FormattedNumber
                            value={
                              reportTransaction?.transaction_summary?.revenue_share_outlet || 0
                            }
                          /> */}
                      </IntlProvider>
                    </div>
                    {/*end::Label*/}
                  </div>
                  <div className='d-flex flex-stack mb-3'>
                    {/*begin::Code*/}
                    <div className='fw-semibold pe-10 text-gray-600 fs-7'>Revenue share to Hotel</div>
                    {/*end::Code*/}
                    {/*begin::Label*/}
                    <div className='text-end fw-bold fs-6 text-gray-800'>
                      Rp. <IntlProvider locale='id'>
                        {/* <FormattedNumber
                            value={
                              reportTransaction?.transaction_summary?.revenue_share_partner || 0
                            }
                          /> */}
                      </IntlProvider>
                    </div>
                    {/*end::Label*/}
                  </div>
                  <div className='d-flex flex-stack mb-3'>
                    {/*begin::Code*/}
                    <div className='fw-semibold pe-10 text-gray-600 fs-7'>Service share to Outlet</div>
                    {/*end::Code*/}
                    {/*begin::Label*/}
                    <div className='text-end fw-bold fs-6 text-gray-800'>
                      Rp. <IntlProvider locale='id'>
                        {/* <FormattedNumber
                            value={
                              reportTransaction?.transaction_summary?.service_share_outlet || 0
                            }
                          /> */}
                      </IntlProvider>
                    </div>
                    {/*end::Label*/}
                  </div>
                  <div className='d-flex flex-stack'>
                    {/*begin::Code*/}
                    <div className='fw-semibold pe-10 text-gray-600 fs-7'>Service share to Hotel</div>
                    {/*end::Code*/}
                    {/*begin::Label*/}
                    <div className='text-end fw-bold fs-6 text-gray-800'>
                      Rp. <IntlProvider locale='id'>
                        {/* <FormattedNumber
                            value={
                              reportTransaction?.transaction_summary?.service_share_partner || 0
                            }
                          /> */}
                      </IntlProvider>
                    </div>
                    {/*end::Label*/}
                  </div>
                </div>}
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
  )
}

export { SalesInvoiceForm }


