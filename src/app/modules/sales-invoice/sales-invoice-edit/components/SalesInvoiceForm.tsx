import {RESP} from '@/_metronic/helpers/network/network-consts'
import {DropdownAsyncSelect} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {InputTextAreaGroup} from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import {initialFilterCOA} from '@/app/core/accounting/coa/_model'
import {getCoaDropdown} from '@/app/core/accounting/coa/_requests'
import {getOutletDropdown} from '@/app/core/master-data/outlet/_requests'
import {useAuth} from '@/app/modules/auth'
import {
  initialFilterOutlet,
  initialFilterPartnerOrganization,
} from '@/app/modules/outlet/core/_models'
import {getPartnerOrganizations} from '@/app/modules/partner-organization/core/_requests'
import {Transaction, initialFilterTransaction} from '@/app/modules/pos/core/_models'
import {getTransactions} from '@/app/modules/pos/core/_requests'
import {ReportTransactionClosed, Summary} from '@/app/modules/report-transaction/core/_models'
import {getReportTransactionCloseds} from '@/app/modules/report-transaction/core/_requests'
import {formatRupiah, removeDots} from '@/app/utils'
import {FormikProvider, useFormik} from 'formik'
import moment from 'moment'
import {FC, useCallback, useEffect, useMemo, useRef, useState} from 'react'
import {Spinner} from 'react-bootstrap'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import {useDropzone} from 'react-dropzone'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {useQuery} from 'react-query'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import {toast} from 'react-toastify'
import * as Yup from 'yup'
import {QUERIES, isNotEmpty} from '../../../../../_metronic/helpers'
import {SalesInvoice} from '../../core/_models'
import {
  createSalesInvoice,
  createSalesInvoicePayment,
  getSalesInvoiceById,
  updateSalesInvoice,
} from '../../core/_requests'
import {SalesInvoiceFormAddtionalData} from './SalesInvoiceFormAddtionalData'
import {SalesInvoiceFormDiscount} from './SalesInvoiceFormDiscount'
import {DropdownSelectAsyncPaginate} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'

const optionsStatusInvoice = [
  {value: 'draft', label: 'Draft'},
  {value: 'active', label: 'Active'},
  {value: 'partial', label: 'Partial'},
  {value: 'payment completed', label: 'Payment Completed'},
  {value: 'canceled', label: 'Canceled'},
  {value: 'deleted', label: 'Deleted'},
]

const optionsTermofPayment = [
  {value: '1', label: '15 Days'},
  {value: '2', label: '30 Days'},
  {value: '3', label: '60 Days'},
  {value: '4', label: '90 Days'},
  {value: '5', label: 'Custom'},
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
  outlet_id?: string
  outlet_name?: string
  partner_id?: string
  partner_name?: string
  account_id?: string
  account_name?: string
  invoice_date?: string
  invoice_due_date?: string
  transaction_start_date?: string
  transaction_end_date?: string
  tax?: number
  service_fee?: number
  revenue?: number
  revenue_excluded_tax_service?: number
  revenue_share_outlet?: number
  revenue_share_partner?: number
  service_share_outlet?: number
  service_share_partner?: number
  total_additional?: number
  total_discount?: number
  grand_total?: number
  total_payment?: number
  outstanding?: number
  invoice_additional?: any
  invoice_discount?: any
  invoice_detail?: any
  remarks?: string
  status?: string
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
  status: '', // awaiting for payment, draft
}

const paymentInvoiceInitialValue = {
  invoice_id: '',
  Amount: 0,
  Memo: '',
}

const loadOutlet = async (inputValue: any, page: number) => {
  try {
    const requestBody = initialFilterOutlet
    requestBody!.filter!.set_name = inputValue !== ''
    requestBody!.filter!.name = inputValue
    requestBody!.limit = 10
    requestBody!.page = page
    const data = await getOutletDropdown(requestBody)

    // Transform data to options format expected by react-select
    const options =
      data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      })) || []

    return {
      options,
      hasMore: page < (data?.response?.total_page || 1),
      additional: {
        page: page + 1,
      },
    }
  } catch (error) {
    console.error(error)
    return {
      options: [],
      hasMore: false,
    }
  }
}

const loadOptionsOutlet: any = async (q, _, additional) => {
  const {page} = additional!
  const {options: responseOptions, hasMore} = await loadOutlet(q, page)

  return {
    options: responseOptions,
    hasMore,
    additional: {
      page: page + 1,
    },
  }
}

const loadPartnerOrganization = async (inputValue: any, page: number) => {
  try {
    const requestBody = initialFilterPartnerOrganization
    requestBody!.filter!.set_name = inputValue !== ''
    requestBody!.filter!.name = inputValue
    requestBody!.limit = 10
    requestBody!.page = page
    const data = await getPartnerOrganizations(requestBody)

    // Transform data to options format expected by react-select
    const options =
      data.response?.data?.map((item) => ({
        value: item.guid,
        label: item.name,
      })) || []

    return {
      options,
      hasMore: page < (data?.response?.total_page || 1),
      additional: {
        page: page + 1,
      },
    }
  } catch (error) {
    console.error(error)
    return {
      options: [],
      hasMore: false,
    }
  }
}

const loadOptionsPartnerOrganization: any = async (q, _, additional) => {
  const {page} = additional!
  const {options: responseOptions, hasMore} = await loadPartnerOrganization(q, page)

  return {
    options: responseOptions,
    hasMore,
    additional: {
      page: page + 1,
    },
  }
}

const loadCoa = async (inputValue: any, page: number) => {
  try {
    const requestBody = initialFilterCOA
    requestBody!.filter!.set_account_name = inputValue !== ''
    requestBody!.filter!.account_name = inputValue
    requestBody!.filter!.set_account_code = inputValue !== ''
    requestBody!.filter!.account_code = inputValue
    requestBody!.filter!.set_account_category_id = true
    requestBody!.filter!.account_category_id = '28633e48-11f2-4879-993b-3c9c40a31cbc'!
    requestBody!.limit = 10
    requestBody!.page = page
    const data = await getCoaDropdown(requestBody)

    // Transform data to options format expected by react-select
    const options =
      data.response?.data?.map((item) => ({
        value: item.id,
        label: '(' + item?.account_code + ') ' + item?.account_name?.en,
      })) || []

    return {
      options,
      hasMore: page < (data?.response?.total_page || 1),
      additional: {
        page: page + 1,
      },
    }
  } catch (error) {
    console.error(error)
    return {
      options: [],
      hasMore: false,
    }
  }
}

const loadOptionsCoa: any = async (q, _, additional) => {
  const {page} = additional!
  const {options: responseOptions, hasMore} = await loadCoa(q, page)

  return {
    options: responseOptions,
    hasMore,
    additional: {
      page: page + 1,
    },
  }
}

const SalesInvoiceForm: FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)
  const {currentUser} = useAuth()
  const [files, setFiles] = useState([])
  const [filterTransaction, setFilterTransaction] = useState(initialFilterTransaction)
  const [transactions, setTransactions] = useState<Array<Transaction>>([])
  const [additionals, setAdditionals] = useState<any>([])
  const [discounts, setDiscounts] = useState<any>([])
  const [valuePayment, setValuePayment] = useState(paymentInvoiceInitialValue)
  const [summary, setSummary] = useState<Summary>()
  const [closedShift, setClosedShift] = useState<ReportTransactionClosed>()
  const [salesInvoice, setSalesInvoice] = useState<SalesInvoice>()
  const [sumAdditional, setSumAdditional] = useState(0)
  const [sumDiscount, setSumDiscount] = useState(0)

  const additionalRef = useRef(null)

  const isBrowser = () => typeof window !== 'undefined' //The approach recommended by Next.js

  function scrollToTop() {
    if (!isBrowser()) return
    window.scrollTo({top: 20, behavior: 'smooth'})
  }

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [isPayment, setIsPayment] = useState<boolean>(false)

  const {data: response} = useQuery(
    `${QUERIES.SALES_INVOICE_LIST}-invoice-${id}`,
    () => {
      return getSalesInvoiceById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const formik = useFormik({
    validationSchema: salesInvoiceScheme,
    initialValues: salesInvoiceInitialValue,
    onSubmit: async (values) => {
      setSubmitting(true)

      if (isPayment) {
        valuePayment.invoice_id = id!
        createSalesInvoicePayment(valuePayment)
          .then((data) => {
            if (data?.response?.code === RESP.SUCCESS) {
              navigate('/invoice/sales-invoice/list')
              return
            }

            toast.error(data?.response?.message_en)
          })
          .catch((err) => console.error(err))
          .finally(() => {
            setSubmitting(false)
          })

        return
      }

      values.tax = summary?.total_tax || 0
      values.service_fee = summary?.total_service || 0
      values.revenue = summary?.total_revenue_onhand || 0
      values.grand_total = summary?.total_grandtotal || 0
      values.revenue_share_outlet = summary?.total_revenue_share_to_outlet || 0
      values.revenue_share_partner = summary?.total_revenue_share_to_partner || 0
      values.service_share_outlet = summary?.total_service_share_to_outlet || 0
      values.service_share_partner = summary?.total_service_share_to_partner || 0
      values.revenue_excluded_tax_service = summary?.total_revenue_exclude_tax_service || 0
      values.outstanding = 0
      values.invoice_detail = closedShift?.list ?? []
      values.total_additional = sumAdditional
      values.total_discount = sumDiscount

      // values.invoice_additional = values.invoice_additional.filter((detail) => detail.item)
      // values.invoice_discount = values.invoice_discount.filter((detail) => detail.item)

      if (!id) {
        createSalesInvoice(values)
          .then((data) => {
            if (data?.response?.code === RESP.SUCCESS) {
              navigate('/invoice/sales-invoice/list')
              return
            }
            toast.error(data?.response?.message_en)
          })
          .catch((err) => {
            console.error(err)
          })
          .finally(() => {
            setSubmitting(false)
          })
        return
      }

      updateSalesInvoice(id, values)
        .then((data) => {
          if (data?.response?.code === RESP.SUCCESS) {
            navigate('/invoice/sales-invoice/list')
            return
          }
          toast.error(data?.response?.message_en)
        })
        .catch((err) => {
          console.error(err)
        })
        .finally(() => {
          setSubmitting(false)
        })
    },
  })

  const {values, errors, handleSubmit, setValues, isSubmitting, setSubmitting} = formik

  const sumGrandTotal =
    (summary?.total_revenue_share_to_outlet ?? 0) +
    (summary?.total_service_share_to_outlet ?? 0) +
    (sumAdditional ?? 0) -
    (summary?.total_service_share_to_partner ?? 0) -
    (sumDiscount ?? 0)
    
  const getValue = useMemo(() => {
    const inNum = parseInt(removeDots(valuePayment.Amount?.toString() || '0'))
    return formatRupiah(inNum ?? 0)
  }, [valuePayment.Amount])

  const handleAmount = (event) => {
    let value = parseFloat(event.target.value?.replaceAll('.', ''))
    if (isNaN(value)) {
      value = 0
    }
    let price = value
    if (!price) {
      price = 0
    }

    setValuePayment({...valuePayment, Amount: price})
  }

  // const sumAdditional = values.invoice_additional?.data?.reduce((accumulator, currentValue) => accumulator + currentValue?.vat!, 0)
  // const sumDiscount = values.invoice_discount?.data?.reduce((accumulator, currentValue) => accumulator + currentValue?.vat!, 0)

  useEffect(() => {
    const formattedStartDate = moment().format('YYYY-MM-DD') + 'T00:00:00.000Z'
    const formattedEndDate = moment().add(7, 'days').format('YYYY-MM-DD') + 'T00:00:00.000Z'
    setFilterTransaction({
      ...filterTransaction,
      filter: {
        ...filterTransaction.filter,
        param_outlet_guid: currentUser?.detail_data?.outlet?.outlet_id,
        set_outlet_guid: true,
        param_start_transaction_date: formattedStartDate,
        set_start_transaction_date: true,
        param_end_transaction_date: formattedEndDate,
        set_end_transaction_date: true,
      },
    })

    setValues({
      ...values,
      transaction_start_date: formattedStartDate,
      transaction_end_date: formattedEndDate,
      invoice_date: formattedStartDate,
      invoice_due_date: formattedEndDate,
    })
  }, [])

  useEffect(() => {
    const sumAdditional = values?.invoice_additional?.reduce(
    (accumulator, currentValue) => accumulator + currentValue?.vat!,
    0
  )
  const sumDiscount = values?.invoice_discount?.reduce(
    (accumulator, currentValue) => accumulator + currentValue?.vat!,
    0
  )
    setSumAdditional(sumAdditional)
    setSumDiscount(sumDiscount)

  }, [values])

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      setValues({
        outlet_id: data?.outlet?.id || '',
        outlet_name: data?.outlet?.name || '',
        partner_id: data?.partner?.id || '',
        partner_name: data?.partner?.name || '',
        invoice_date: (data?.invoice_date || '') + 'Z',
        invoice_due_date: (data?.invoice_due_date || '') + 'Z',
        transaction_start_date: (data?.transaction_start_date || '') + 'Z',
        transaction_end_date: (data?.transaction_end_date || '') + 'Z',
        tax: data?.tax || 0, // FE sum total tax dari list trx
        service_fee: data?.service_fee || 0, // FE sum total service fee dari trx
        revenue: data?.revenue || 0, // FE sum dari list trx
        revenue_excluded_tax_service: data?.revenue_excluded_tax_service || 0, // Dari data trx (sum) // FE
        revenue_share_outlet: data?.revenue_share_outlet || 0, // calculate from BE (function)
        revenue_share_partner: data?.revenue_share_partner || 0, // calculate from BE (function)
        service_share_outlet: data?.service_share_outlet || 0, // calculate from BE (function)
        service_share_partner: data?.service_share_partner || 0, // calculate from BE (function)
        total_additional: data?.total_additional || 0,
        total_discount: data?.total_discount || 0,
        grand_total: data?.grand_total || 0,
        total_payment: data?.total_payment || 0, // DEFAULT 0
        outstanding: data?.outstanding || 0, // DEFAULT == grand_total
        invoice_additional: data?.additional || [], // data list additional
        invoice_discount: data?.discount || [], // data list dicount
        invoice_detail: data?.detail || [], // data list trx
        remarks: data?.remarks || '',
        status: data?.status || '', // awaiting for payment, draft
      })

      setAdditionals(data?.additional)
      setDiscounts(data?.discount)
      // const transactionsData = data?.detail?.map((item) => item.transaction_data!)

      // setTransactions(transactionsData!)
      if (location?.pathname?.includes('/payment')) {
        setIsPayment(true)
      }
      setSalesInvoice(data!)
      getClosedShiftList(data!)
    }
  }, [response])

  const getClosedShiftList = async (salesInvoice: SalesInvoice) => {
    try {
      setSubmitting(true)
      const res = await getReportTransactionCloseds({
        set_outlet_guid: true,
        outlet_guid: [ salesInvoice? salesInvoice?.outlet?.id! : values.outlet_id!],
        start_date: moment( salesInvoice? salesInvoice.invoice_date : values.transaction_start_date).toDate(),
        end_date: moment(salesInvoice? salesInvoice.invoice_due_date : values.transaction_end_date).toDate(),
      }).finally(()=> setSubmitting(false))
      if (additionalRef.current) {
        ;(additionalRef.current! as any).scrollIntoView({behavior: 'smooth', block: 'center'})
      }
     
      setClosedShift(res?.response?.data)
      setSummary(res?.response?.data?.summary ? res?.response?.data?.summary[0] : null!)
    } catch (error) {}
  }

  useEffect(() => {
    if (location?.pathname?.includes('/detail') || location?.pathname?.includes('/payment')) {
      setIsReadOnly(true)
    }
  }, [location])

  const getTransactionList = async (limit = 10) => {
    try {
      setSubmitting(true)
      const res = await getTransactions({
        ...filterTransaction,
        filter: {...filterTransaction.filter},
        limit,
      })
      setSubmitting(false)
      const total = res?.response?.total_data || 10
      if (total > limit) {
        getTransactionList(total)
        return
      } else {
        if (additionalRef.current) {
          ;(additionalRef.current! as any).scrollIntoView({behavior: 'smooth', block: 'center'})
        }
      }

      setTransactions(res.response?.data || [])
    } catch (error) {}
  }

  const onDrop = useCallback((acceptedFiles) => {
    processFile(acceptedFiles)
  }, [])

  const {getInputProps} = useDropzone({onDrop})

  const processFile = async (acceptedFiles) => {
    const arrFiles: any = await Promise.all(
      acceptedFiles.map((file) => {
        return new Promise((resolve) => {
          const reader = new FileReader()

          reader.onabort = () => console.log('file reading was aborted')
          reader.onerror = () => console.log('file reading has failed')
          reader.onload = () => {
            const binaryStr = reader.result
            resolve(binaryStr)
          }
          reader.readAsDataURL(file)
        })
      })
    )
    setFiles(arrFiles)
  }

  return (
    <FormikProvider value={formik}>
      <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
        <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
          <div className='card card-flush py-4'>
            <div className='card-header'>
              <div className='card-title'>
                <h2>General Information</h2>
              </div>
            </div>
            <div className='card-body pt-0'>
              <div className='row'>
                <div className='col-6 mb-10'>
                  <label className='required form-label'>Outlet</label>
                  <DropdownSelectAsyncPaginate
                    loadOptions={loadOptionsOutlet}
                    placeholder='Select Outlet'
                    // isValid={!Boolean(errors?.outlet_id)}
                    // errorMessage={errors?.outlet_id}
                    isDisabled={isReadOnly}
                    value={
                      values.outlet_id ? {label: values.outlet_name, value: values.outlet_id} : null
                    }
                    onChange={(e: any) =>
                      setValues({...values, outlet_name: e.label, outlet_id: e.value})
                    }
                  />
                </div>
                <div className='col-6 mb-10'>
                  <label className='required form-label'>Invoice To</label>
                  <DropdownSelectAsyncPaginate
                    loadOptions={loadOptionsPartnerOrganization}
                    placeholder='Select Invoice To'
                    // isValid={!Boolean(errors?.partner_id)}
                    // errorMessage={errors?.partner_id}
                    isDisabled={isReadOnly}
                    value={
                      values.partner_id
                        ? {label: values.partner_name, value: values.partner_id}
                        : null
                    }
                    onChange={(e: any) =>
                      setValues({...values, partner_name: e.label, partner_id: e.value})
                    }
                  />
                </div>
                <div className='col-4 mb-10'>
                  <label className='required form-label'>Invoice Date</label>
                  <DateRangePicker
                    initialSettings={{
                      singleDatePicker: !isReadOnly,
                      showDropdowns: !isReadOnly,
                      startDate: moment().format('MM/dd/yyyy'),
                    }}
                    onCallback={(start) => {
                      if (isReadOnly) {
                        return
                      }
                      setValues({
                        ...values,
                        invoice_date: start.format('YYYY-MM-DD') + 'T00:00:00.000Z',
                      })
                    }}
                  >
                    <div className='d-flex align-items-center position-relative w-100'>
                      <input
                        type='text'
                        id='start_date'
                        className='form-control w-100 pe-10'
                        placeholder={'Select Invoice Date'}
                        value={moment(values?.invoice_date!)?.format('DD MMMM yyyy')}
                        readOnly
                        disabled={isReadOnly}
                      />
                      <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                    </div>
                  </DateRangePicker>
                </div>
                <div className='col-4 mb-10'>
                  <label className='required form-label'>Due Date</label>
                  <DateRangePicker
                    initialSettings={{
                      singleDatePicker: !isReadOnly,
                      showDropdowns: !isReadOnly,
                      startDate: moment().format('MM/dd/yyyy'),
                    }}
                    onCallback={(due_date) => {
                      if (isReadOnly) {
                        return
                      }
                      setValues({
                        ...values,
                        invoice_due_date: due_date.format('YYYY-MM-DD') + 'T00:00:00.000Z',
                      })
                    }}
                  >
                    <div className='d-flex align-items-center position-relative w-100'>
                      <input
                        type='text'
                        id='due_date'
                        className='form-control w-100 pe-10'
                        placeholder={'Select Due Date'}
                        value={moment(values?.invoice_due_date!)?.format('DD MMMM yyyy')}
                        readOnly
                        disabled={isReadOnly}
                      />
                      <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                    </div>
                  </DateRangePicker>
                </div>
                <div className='col-4 mb-10'>
                  <label className='required form-label'>Term of Payment</label>
                  <DropdownSelect
                    options={optionsTermofPayment}
                    placeholder='Select Term of Payment'
                    isDisabled={isReadOnly}
                    // value={values.outlet_guid ? { label: values.outlet_name, value: values.outlet_guid } : null}
                    // onChange={(e: any) => setValues({ ...values, outlet_name: e.label, outlet_guid: e.value })}
                  />
                </div>
                <div className='col-6 mb-10'>
                  <label className='required form-label'>Transaction Start Date</label>
                  <DateRangePicker
                    initialSettings={{
                      singleDatePicker: !isReadOnly,
                      showDropdowns: !isReadOnly,
                      startDate: moment().format('MM/dd/yyyy'),
                    }}
                    onCallback={(start) => {
                      if (isReadOnly) {
                        return
                      }

                      setFilterTransaction({
                        ...filterTransaction,
                        filter: {
                          ...filterTransaction.filter,
                          param_start_transaction_date:
                            start.format('YYYY-MM-DD') + 'T00:00:00.000Z',
                          set_start_transaction_date: true,
                        },
                      })
                      setValues({
                        ...values,
                        transaction_start_date: start.format('YYYY-MM-DD') + 'T00:00:00.000Z',
                      })
                    }}
                  >
                    <div className='d-flex align-items-center position-relative w-100'>
                      <input
                        type='text'
                        id='book_date'
                        className='form-control w-100 pe-10'
                        placeholder={'Select Transaction Start Date'}
                        value={moment(
                          filterTransaction.filter?.param_start_transaction_date!
                        ).format('DD MMMM yyyy')}
                        readOnly
                        disabled={isReadOnly}
                      />
                      <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                    </div>
                  </DateRangePicker>
                </div>
                <div className='col-6 mb-10'>
                  <label className='required form-label'>Transaction End Date</label>
                  <DateRangePicker
                    initialSettings={{
                      singleDatePicker: !isReadOnly,
                      showDropdowns: !isReadOnly,
                      startDate: moment().format('MM/dd/yyyy'),
                    }}
                    onCallback={(end) => {
                      if (isReadOnly) {
                        return
                      }
                      setFilterTransaction({
                        ...filterTransaction,
                        filter: {
                          ...filterTransaction.filter,
                          param_end_transaction_date: end.format('YYYY-MM-DD') + 'T00:00:00.000Z',
                          set_end_transaction_date: true,
                        },
                      })
                      setValues({
                        ...values,
                        transaction_end_date: end.format('YYYY-MM-DD') + 'T00:00:00.000Z',
                      })
                    }}
                  >
                    <div className='d-flex align-items-center position-relative w-100'>
                      <input
                        type='text'
                        id='book_date'
                        className='form-control w-100 pe-10'
                        placeholder={'Select Transaction End Date'}
                        value={moment(filterTransaction.filter?.param_end_transaction_date!).format(
                          'DD MMMM yyyy'
                        )}
                        readOnly
                        disabled={isReadOnly}
                      />
                      <i className='bi bi-calendar fs-3 position-absolute me-5 end-0'></i>
                    </div>
                  </DateRangePicker>
                </div>
                {!isReadOnly && (
                  <div className='d-flex justify-content-end'>
                    <button
                      className='btn btn-primary'
                      type='button'
                      disabled={isSubmitting}
                      onClick={() => getClosedShiftList(null!)} 
                    >
                      {isSubmitting ? (
                        <Spinner animation='border' color='white' size='sm' />
                      ) : (
                        'Generate'
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div ref={additionalRef}>
            <SalesInvoiceFormAddtionalData
              currents={additionals}
              readOnly={isReadOnly}
              onChange={(value: any) => {
                setValues({...values, invoice_additional: value})
              }}
            />
          </div>
          <SalesInvoiceFormDiscount
            currents={discounts}
            readOnly={isReadOnly}
            onChange={(value: any) => {
              setValues({...values, invoice_discount: value})
            }}
          />
          <div className='card card-flush py-4'>
            <div className='card-header'>
              <div className='card-title'>
                <h2>Summary Invoice</h2>
              </div>
            </div>
            <div className='card-body pt-0'>
              <div className='row'>
                <div className='col-8'>
                  <div className='row col-6'>
                    <div className='col-12 mb-10'>
                      <label className='form-label required'>Status Invoice</label>
                      <DropdownSelect
                        options={optionsStatusInvoice}
                        placeholder='Select Status Invoice'
                        isValid={!Boolean(errors?.status)}
                        errorMessage={errors?.status}
                        isDisabled={isReadOnly}
                        value={
                          values.status
                            ? {
                                label:
                                  values?.status?.charAt(0)?.toUpperCase() +
                                  values?.status?.slice(1),
                                value: values.status,
                              }
                            : null
                        }
                        onChange={(e: any) => setValues({...values, status: e.value})}
                      />
                    </div>
                    {/* <div className='col-12'>
                    <label className='form-label'>Media</label>
                    <div className='card-body pt-0'>
                      <div className='fv-row mb-2 position-relative'>
                        <input
                          {...getInputProps()}
                          className='opacity-0 position-absolute top-0 left-0 w-100 h-100'
                          style={{ display: 'block' }}
                        />
                        <div className='dropzone' id='kt_ecommerce_add_product_media'>
                          {files?.length === 0 && (
                            <div className='dz-message needsclick'>
                              <i className='ki-duotone ki-file-up text-primary fs-3x'>
                                <span className='path1' />
                                <span className='path2' />
                              </i>
                              <div className='ms-4'>
                                <h3 className='fs-5 fw-bold text-gray-900 mb-1'>
                                  Drop files here or click to upload.
                                </h3>
                                <span className='fs-7 fw-semibold text-gray-400'>Upload up to 10 files</span>
                              </div>
                            </div>
                          )}
                          {files?.length > 0 && (
                            <div className='row'>
                              {files?.map((file, index) => (
                                <div className='col-2' key={`file-${index}`}>
                                  <div className='image-input image-input-empty image-input-outline image-input-placeholder w-100 mb-3'>
                                    <div className='ratio ratio-1x1 w-100'>
                                      <img src={file} className='rounded object-fit-cover' />
                                    </div>
                                    <button
                                      className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                                      data-kt-image-input-action='change'
                                      data-bs-toggle='tooltip'
                                      title='Change avatar'
                                      onClick={() => {
                                        const copyFiles = [...files]
                                        setFiles(copyFiles.filter((_, i) => i !== index))
                                      }}
                                    >
                                      <KTIcon iconName='abstract-11' />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className='text-muted fs-7'>Set the product media gallery.</div>
                    </div>
                  </div> */}
                    <div className='col-12 mb-10'>
                      <InputTextAreaGroup
                        label='Description'
                        required={false}
                        disabled={isReadOnly}
                        value={values.remarks}
                        onChange={(e: any) => setValues({...values, remarks: e.target.value})}
                      />
                    </div>
                  </div>
                </div>
                <div className='col-4'>
                  <div className='d-print-none border border-dashed border-gray-300 card-rounded min-w-md-350px p-9 bg-lighten'>
                    {/*begin::Title*/}
                    <h6 className='mb-8 fw-bolder text-gray-600 text-hover-primary'>SUMMARY</h6>
                    {/*end::Title*/}
                    <div className='d-flex flex-stack mb-3'>
                      {/*begin::Accountname*/}
                      <div className='fw-semibold pe-10 text-gray-600 fs-7'>Revenue</div>
                      {/*end::Accountname*/}
                      {/*begin::Label*/}
                      <div className='text-end fw-bold fs-6 text-gray-800'>
                        Rp.{' '}
                        <IntlProvider locale='id'>
                          <FormattedNumber value={summary?.total_revenue_onhand || 0} />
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
                          <FormattedNumber value={summary?.total_tax || 0} />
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
                        Rp.{' '}
                        <IntlProvider locale='id'>
                          <FormattedNumber value={summary?.total_service || 0} />
                        </IntlProvider>
                      </div>
                      {/*end::Label*/}
                    </div>
                    {/*end::Item*/}
                    <div
                      className='d-flex flex-stack mb-3 border-bottom-dashed w-100 pb-3'
                      style={{borderColor: '#ccc', borderWidth: '1px', flex: 1}}
                    >
                      {/*begin::Code*/}
                      <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                        Revenue Exclude Tax and Service
                      </div>
                      {/*end::Code*/}
                      {/*begin::Label*/}
                      <div className='text-end fw-bold fs-6 text-gray-800'>
                        Rp.{' '}
                        <IntlProvider locale='id'>
                          <FormattedNumber
                            value={summary?.total_revenue_exclude_tax_service || 0}
                          />
                        </IntlProvider>
                      </div>
                      {/*end::Label*/}
                    </div>
                    {
                      <div>
                        <div className='d-flex flex-stack mb-3'>
                          {/*begin::Code*/}
                          <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                            Revenue Share to Outlet
                          </div>
                          {/*end::Code*/}
                          {/*begin::Label*/}
                          <div className='text-end fw-bold fs-6 text-gray-800'>
                            Rp.{' '}
                            <IntlProvider locale='id'>
                              <FormattedNumber
                                value={summary?.total_revenue_share_to_outlet || 0}
                              />
                            </IntlProvider>
                          </div>
                          {/*end::Label*/}
                        </div>
                        <div className='d-flex flex-stack mb-3'>
                          {/*begin::Code*/}
                          <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                            Revenue Share to Hotel
                          </div>
                          {/*end::Code*/}
                          {/*begin::Label*/}
                          <div className='text-end fw-bold fs-6 text-gray-800'>
                            Rp.{' '}
                            <IntlProvider locale='id'>
                              <FormattedNumber
                                value={summary?.total_revenue_share_to_partner || 0}
                              />
                            </IntlProvider>
                          </div>
                          {/*end::Label*/}
                        </div>
                        <div className='d-flex flex-stack mb-3'>
                          {/*begin::Code*/}
                          <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                            Service Charge to Outlet
                          </div>
                          {/*end::Code*/}
                          {/*begin::Label*/}
                          <div className='text-end fw-bold fs-6 text-gray-800'>
                            Rp.{' '}
                            <IntlProvider locale='id'>
                              <FormattedNumber
                                value={summary?.total_service_share_to_outlet || 0}
                              />
                            </IntlProvider>
                          </div>
                          {/*end::Label*/}
                        </div>
                        <div
                          className='d-flex flex-stack mb-3 border-bottom-dashed w-100 pb-3'
                          style={{borderColor: '#ccc', borderWidth: '1px', flex: 1}}
                        >
                          {/*begin::Code*/}
                          <div className='fw-semibold pe-10 text-gray-600 fs-7'>
                            Service Charge to Hotel
                          </div>
                          {/*end::Code*/}
                          {/*begin::Label*/}
                          <div className='text-end fw-bold fs-6 text-gray-800'>
                            Rp.{' '}
                            <IntlProvider locale='id'>
                              <FormattedNumber
                                value={summary?.total_service_share_to_partner || 0}
                              />
                            </IntlProvider>
                          </div>
                          {/*end::Label*/}
                        </div>
                      </div>
                    }
                    {/*begin::Item*/}
                    <div className='d-flex flex-stack mb-3'>
                      {/*begin::Code*/}
                      <div className='fw-semibold pe-10 text-gray-600 fs-7'>Total Additional</div>
                      {/*end::Code*/}
                      {/*begin::Label*/}
                      <div className='text-end fw-bold fs-6 text-gray-800'>
                        Rp.{' '}
                        <IntlProvider locale='id'>
                          <FormattedNumber value={sumAdditional || 0} />
                        </IntlProvider>
                      </div>
                      {/*end::Label*/}
                    </div>
                    {/*end::Item*/}
                    {/*begin::Item*/}
                    <div
                      className='d-flex flex-stack mb-3 border-bottom-dashed w-100 pb-3'
                      style={{borderColor: '#ccc', borderWidth: '1px', flex: 1}}
                    >
                      {/*begin::Code*/}
                      <div className='fw-semibold pe-10 text-gray-600 fs-7'>Total Discount</div>
                      {/*end::Code*/}
                      {/*begin::Label*/}
                      <div className='text-end fw-bold fs-6 text-gray-800'>
                        Rp.{' '}
                        <IntlProvider locale='id'>
                          <FormattedNumber value={sumDiscount || 0} />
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
                          <FormattedNumber value={sumGrandTotal || 0} />
                        </IntlProvider>
                      </div>
                      {/*end::Label*/}
                    </div>
                    {/*end::Item*/}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {isPayment && (
            <div className='card card-flush py-4'>
              <div className='card-header'>
                <div className='card-title'>
                  <h2>Payment Invoice</h2>
                </div>
              </div>
              <div className='card-body pt-0'>
                <div className='row'>
                  <div className='col-8'>
                    <div className='row col-8'>
                      <div className='row col-12 mb-5'>
                        <div className='col-6'>
                          <InputGroup label='Amount' value={getValue} onChange={handleAmount} />
                        </div>
                        <div className='col-6 mb-10'>
                          <label className='required form-label'>Chart of Account</label>
                          <DropdownSelectAsyncPaginate
                            loadOptions={loadOptionsCoa}
                            placeholder='Select Chart of Account'
                            isClearable
                            value={
                              values?.account_id
                                ? {label: values?.account_name, value: values?.account_id}
                                : null
                            }
                            onChange={(e: any) =>
                              setValues({...values, account_name: e?.label, account_id: e?.value})
                            }
                          />
                        </div>
                      </div>
                      <div className='col-12 mb-5'>
                        <InputGroup
                          label='Memo'
                          value={valuePayment.Memo}
                          onChange={(e) => setValuePayment({...valuePayment, Memo: e.target.value})}
                          required={false}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
          {(!isReadOnly || isPayment) && (
            <div className='d-flex justify-content-end'>
              <Link to='/invoice/sales-invoice/list'>
                <a href='#' className='btn btn-light me-5'>
                  Cancel
                </a>
              </Link>
              <button
                className='btn btn-primary'
                type='submit'
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <Spinner animation='border' color='white' size='sm' />
                ) : isPayment ? (
                  'Payment'
                ) : (
                  'Save Changes'
                )}
              </button>
            </div>
          )}
        </div>
      </form>
    </FormikProvider>
  )
}

export {SalesInvoiceForm}
