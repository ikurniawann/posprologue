import {DATE_FORMAT, generateRandomString} from '@/_metronic/helpers'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {formatRupiah} from '@/app/utils'
import clsx from 'clsx'
import moment, {Moment} from 'moment'
import {useEffect, useMemo, useState} from 'react'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import {useAuth} from '../auth'
import {DropdownOutlet} from '../purchase-order/purchase-order-add/components/DropdownOutlet'
import {
  TransactionSummary as TTransactionSummary,
  TransactionSummaryFilter,
  initialFilterTransactionSummary,
} from './core/_model'
import {exportTransactionSummary, getTransactionSummary} from './core/_requests'
import saveAs from 'file-saver'

const statuses = ['Awaiting Payment', 'Completed', 'Canceled']

const TransactionSummary = () => {
  const {currentUser} = useAuth()

  const [startDate, setStartDate] = useState<Moment | null>(moment())
  const [endDate, setEndDate] = useState<Moment | null>(moment())
  const [currentOutlet, setCurrentOutlet] = useState<any>(null)
  const [status, setStatus] = useState<any>({label: 'Completed', value: 'Completed'})
  const [[labelStart, labelEnd], setLabelDate] = useState<Array<Moment>>([moment(), moment()])
  const [data, setData] = useState<TTransactionSummary | undefined>()

  const [filterValue, setFilterValue] = useState<typeof initialFilterTransactionSummary>(
    initialFilterTransactionSummary
  )

  const outlet = useMemo(() => {
    return currentUser?.detail_data?.outlet
  }, [currentUser])

  useEffect(() => {
    if (Boolean(outlet)) {
      setCurrentOutlet({label: outlet?.name, value: outlet?.guid})
      const body: TransactionSummaryFilter = {
        ...filterValue,
        outlet_id: outlet?.guid,
      }
      fetchTransactionSummary(body)
    }
  }, [outlet])

  const fetchTransactionSummary = (body: TransactionSummaryFilter) => {
    getTransactionSummary(body)
      .then((d) => {
        if (d.response?.code === RESP.SUCCESS) {
          setData(d?.response?.data)
        }
      })
      .catch((err) => {
        console.error(err)
      })
  }

  const handleOutletChange = (newValue) => {
    setCurrentOutlet(newValue)
    setFilterValue({
      ...filterValue,
      outlet_id: newValue?.value,
    })
    // const body: TransactionSummaryFilter = {
    //   ...filterValue,
    //   outlet_id: newValue?.value,
    // }
    // fetchTransactionSummary(body)
  }

  const handleStatusChange = (newValue) => {
    setStatus(newValue)
    setFilterValue({
      ...filterValue,
      status_transaction: newValue?.value ? [newValue?.value] : [],
      set_status_transaction: Boolean(newValue?.value),
    })
    // const body: TransactionSummaryFilter = {
    //   ...filterValue,
    //   status_transaction: newValue?.value ? [newValue?.value] : [],
    //   set_status_transaction: Boolean(newValue?.value),
    // }
    // fetchTransactionSummary(body)
  }

  const handleExport = async () => {
    setLabelDate([startDate || moment(), endDate || moment()])
    const body: TransactionSummaryFilter = {
      ...filterValue,
      outlet_id: currentOutlet?.value || outlet?.guid,
    }

    try {
      const response = await exportTransactionSummary(body)
      // response to blob
      const blob = new Blob([response.data], {type: response.headers['content-type']})
      // save to file
      saveAs(blob, generateRandomString(7) + '.xlsx') // Replace filename.ext with desired name
    } catch (error) {
      console.error('Error downloading file:', error)
      // Handle errors gracefully, e.g., display user-friendly messages
    }
  }

  const handleSearch = () => {
    setLabelDate([startDate || moment(), endDate || moment()])
    const body: TransactionSummaryFilter = {
      ...filterValue,
      outlet_id: currentOutlet?.value || outlet?.guid,
    }
    fetchTransactionSummary(body)
  }

  const average = useMemo(() => {
    if (!data) return null

    return {
      product: data?.transaction?.total_quantity || 0,
      average_product: parseFloat(
        ((data?.transaction?.subtotal || 0) / (data?.transaction?.total_quantity || 0)).toFixed(0)
      ),
      transaction: data?.transaction?.total_transaction || 0,
      average_transaction: parseFloat(
        (
          (data?.transaction?.grandtotal || 0) / (data?.transaction?.total_transaction || 0)
        ).toFixed(0)
      ),
    }
  }, [data])

  const categoryTotal = useMemo(() => {
    if (!data?.category) return 0

    return (
      (data?.category?.summary?.total_product || 0) + (data?.category?.summary?.total_modifier || 0)
    )
  }, [data])

  return (
    <>
      <div className='row align-items-center gx-3'>
        <div className='col-md-4'>
          <DateRangePicker
            initialSettings={{
              startDate: startDate ? startDate.format('MM/DD/yyyy') : moment().format('MM/DD/yyyy'),
              endDate: endDate ? endDate.format('MM/DD/yyyy') : moment().format('MM/DD/yyyy'),
              ranges: {
                Today: [moment().toDate(), moment().toDate()],
                Yesterday: [
                  moment().subtract(1, 'days').toDate(),
                  moment().subtract(1, 'days').toDate(),
                ],
                'Last 7 Days': [moment().subtract(6, 'days').toDate(), moment().toDate()],
                'Last 30 Days': [moment().subtract(29, 'days').toDate(), moment().toDate()],
                'This Month': [
                  moment().startOf('month').toDate(),
                  moment().endOf('month').toDate(),
                ],
                'Last Month': [
                  moment().subtract(1, 'month').startOf('month').toDate(),
                  moment().subtract(1, 'month').endOf('month').toDate(),
                ],
              },
            }}
            onCallback={(start: moment.Moment, end: moment.Moment) => {
              setStartDate(start)
              setEndDate(end)
              setFilterValue({
                ...filterValue,
                set_date: Boolean(start) && Boolean(end),
                date_from: start?.format(DATE_FORMAT.ONLY_DATE),
                date_to: end?.format(DATE_FORMAT.ONLY_DATE),
              })
            }}
          >
            <div className={clsx('position-relative w-100')}>
              <span className='form-control w-100'>{`${startDate?.format(
                'DD/MM/yyyy'
              )} - ${endDate?.format('DD/MM/yyyy')}`}</span>
              <input
                type='text'
                className='position-absolute form-control form-control-solid w-100 h-100 pe-10'
                style={{opacity: 0, zIndex: 2, left: 0, top: 0}}
                readOnly={true}
              />
              <i className='bi bi-calendar fs-3 position-absolute me-5 end-0' style={{top: 12}}></i>
            </div>
          </DateRangePicker>
        </div>
        <div className='col-md-3'>
          <DropdownOutlet
            currentValue={currentOutlet}
            onValueChange={handleOutletChange}
            isClearable={false}
          />
        </div>
        <div className='col-md-3'>
          <DropdownSelect
            value={status}
            options={statuses.map((status) => ({label: status, value: status}))}
            onChange={handleStatusChange}
          />
        </div>
        <div className='col-md-2 d-flex justify-content-end gap-2'>
          <button className='btn btn-primary flex-grow-1' type='button' onClick={handleSearch}>
            Search
          </button>
          <button type='button' className='btn btn-secondary flex-grow-1' onClick={handleExport}>
            Export
          </button>
        </div>
      </div>
      <div className='row mt-5'>
        <span className='fw-bold fs-4'>
          Periode: {labelStart?.format(DATE_FORMAT.HUMAN_DATE)} -{' '}
          {labelEnd?.format(DATE_FORMAT.HUMAN_DATE)}
        </span>
      </div>
      <div className='row mt-5'>
        <div className='col-lg-4 col-12'>
          <div className='card overflow-hidden'>
            <div className='card-body p-0'>
              <table className='table table-auto table-row-dashed mb-0'>
                <tbody>
                  <tr className='bg-success'>
                    <td colSpan={2} className='text-white fw-bold'>
                      Sales
                    </td>
                  </tr>
                  <tr className='fw-bold'>
                    <td>Total Items</td>
                    <td align='right' className='px-2'>
                      {data?.transaction?.total_quantity || 0}
                    </td>
                  </tr>
                  <tr className='fw-bold'>
                    <td>Total Transactions</td>
                    <td align='right' className='px-2'>
                      {data?.transaction?.total_transaction || 0}
                    </td>
                  </tr>
                  <tr>
                    <td>Gross Revenue</td>
                    <td align='right' className='px-2'>
                      {formatRupiah(
                        (data?.transaction?.subtotal || 0) +
                          (data?.transaction?.total_product_discount || 0)
                      )}
                    </td>
                  </tr>
                  <tr>
                    <td>Disc. Product</td>
                    <td align='right' className='px-2 text-danger'>
                      {formatRupiah(data?.transaction?.total_product_discount || 0)}
                    </td>
                  </tr>
                  <tr className='bg-light-warning'>
                    <td>Subtotal</td>
                    <td align='right' className='px-2'>
                      {formatRupiah(data?.transaction?.subtotal || 0)}
                    </td>
                  </tr>
                  <tr>
                    <td>Disc. Transaction</td>
                    <td align='right' className='px-2 text-danger'>
                      {formatRupiah(data?.transaction?.discount_transaction || 0)}
                    </td>
                  </tr>
                  <tr>
                    <td>Revenue Exclude Tax Service</td>
                    <td align='right' className='px-2'>
                      {formatRupiah(data?.transaction?.revenue_exclude_tax_services || 0)}
                    </td>
                  </tr>
                  <tr>
                    <td>Tax</td>
                    <td align='right' className='px-2'>
                      {formatRupiah(data?.transaction?.tax || 0)}
                    </td>
                  </tr>
                  <tr>
                    <td>Service</td>
                    <td align='right' className='px-2'>
                      {formatRupiah(data?.transaction?.service_charge || 0)}
                    </td>
                  </tr>
                  <tr>
                    <td>Rounding</td>
                    <td align='right' className='px-2'>
                      {formatRupiah(data?.transaction?.rounding || 0)}
                    </td>
                  </tr>
                  <tr className='bg-light-success fw-bold'>
                    <td>Grand Total</td>
                    <td align='right' className='px-2'>
                      {formatRupiah(data?.transaction?.grandtotal || 0)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className='col-lg-4 col-12'>
          <div className='card overflow-hidden'>
            <div className='card-body p-0'>
              <table className='table table-auto table-row-dashed mb-0'>
                <tbody>
                  <tr className='bg-success'>
                    <td colSpan={3} className='text-white fw-bold'>
                      Payment Channel
                    </td>
                  </tr>
                  {(!data?.payment_channel?.list || data?.payment_channel?.list?.length === 0) && (
                    <tr>
                      <td colSpan={3} align='center'>
                        Data tidak tersedia
                      </td>
                    </tr>
                  )}
                  {data?.payment_channel?.list?.map((channel) => (
                    <tr>
                      <td>{channel?.payment_method}</td>
                      <td>{channel?.payment_channel}</td>
                      <td align='right' className='px-2'>
                        {formatRupiah(channel?.total_amount || 0)}
                      </td>
                    </tr>
                  ))}
                  <tr className='bg-light-success fw-bold'>
                    <td colSpan={2}>Grand Total</td>
                    <td align='right' className='px-2'>
                      {formatRupiah(data?.payment_channel?.summary?.total_amount || 0)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className='col-lg-4 col-12'>
          <div className='card overflow-hidden mb-5'>
            <div className='card-body p-0'>
              <table className='table table-auto table-row-dashed mb-0'>
                <tbody>
                  <tr className='bg-primary'>
                    <td colSpan={2} className='text-white fw-bold'>
                      Average
                    </td>
                  </tr>
                  <tr>
                    <td>Produk</td>
                    <td align='right' className='px-2'>
                      {average?.product}
                    </td>
                  </tr>
                  <tr className='bg-light-warning'>
                    <td>Rata-Rata Produk</td>
                    <td align='right' className='px-2'>
                      {formatRupiah(average?.average_product || 0)}
                    </td>
                  </tr>
                  <tr>
                    <td>Transaksi</td>
                    <td align='right' className='px-2'>
                      {average?.transaction}
                    </td>
                  </tr>
                  <tr className='bg-light-warning'>
                    <td>Rata-Rata Transaksi</td>
                    <td align='right' className='px-2'>
                      {formatRupiah(average?.average_transaction || 0)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className='card overflow-hidden'>
            <div className='card-body p-0'>
              <table className='table table-auto table-row-dashed mb-0'>
                <thead>
                  <tr className='bg-success'>
                    <th colSpan={4} className='text-white fw-bold'>
                      Category
                    </th>
                  </tr>
                  <tr className='bg-light fw-bold'>
                    <th>No.</th>
                    <th>Category</th>
                    <th>Quantity</th>
                    <th>Sales</th>
                  </tr>
                </thead>
                <tbody>
                  {(!data?.category?.list || data?.category?.list?.length === 0) && (
                    <tr>
                      <td colSpan={4} align='center'>
                        Data tidak tersedia
                      </td>
                    </tr>
                  )}
                  {data?.category?.list?.map((category, index) => {
                    const subtotal =
                      (category?.summary?.total_product || 0) +
                      (category?.summary?.total_modifier || 0)
                    return (
                      <tr>
                        <td>{index + 1}</td>
                        <td>{category?.category_name}</td>
                        <td align='right' className='px-2'>
                          {category?.summary?.total_qty || 0}
                        </td>
                        <td align='right' className='px-2'>
                          {formatRupiah(subtotal || 0)}
                        </td>
                      </tr>
                    )
                  })}
                  <tr className='bg-light-success fw-bold'>
                    <td colSpan={3}>Grand Total</td>
                    <td colSpan={2} align='right' className='px-2'>
                      {formatRupiah(categoryTotal || 0)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default TransactionSummary
