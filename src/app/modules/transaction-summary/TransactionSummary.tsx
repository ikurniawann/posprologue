import {useEffect, useMemo, useState} from 'react'
import {useAuth} from '../auth'
import {TransactionSummaryFilter, initialFilterTransactionSummary} from './core/_model'
import DateRangePicker from 'react-bootstrap-daterangepicker'
import moment, {Moment} from 'moment'
import {DATE_FORMAT} from '@/_metronic/helpers'
import clsx from 'clsx'
import {getTransactionSummary} from './core/_requests'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {TransactionSummary as TTransactionSummary} from './core/_model'
import {formatRupiah} from '@/app/utils'
import {DropdownOutlet} from '../purchase-order/purchase-order-add/components/DropdownOutlet'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'

const statuses = ['Awaiting Payment', 'Completed', 'Canceled']

const TransactionSummary = () => {
  const {currentUser} = useAuth()

  const [startDate, setStartDate] = useState<Moment | null>(moment())
  const [endDate, setEndDate] = useState<Moment | null>(moment())
  const [currentOutlet, setCurrentOutlet] = useState<any>(null)
  const [status, setStatus] = useState<any>({label: 'Completed', value: 'Completed'})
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
    const body: TransactionSummaryFilter = {
      ...filterValue,
      outlet_id: newValue?.value,
    }
    fetchTransactionSummary(body)
  }

  const handleStatusChange = (newValue) => {
    setStatus(newValue)
    setFilterValue({
      ...filterValue,
      status_transaction: newValue?.value ? [newValue?.value] : [],
      set_status_transaction: Boolean(newValue?.value),
    })
    const body: TransactionSummaryFilter = {
      ...filterValue,
      status_transaction: newValue?.value ? [newValue?.value] : [],
      set_status_transaction: Boolean(newValue?.value),
    }
    fetchTransactionSummary(body)
  }

  const handleSearch = () => {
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

  return (
    <>
      <div className='row'>
        <div className='col-lg-6 col-12 d-flex gap-4'>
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
          <button className='btn btn-primary' type='button' onClick={handleSearch}>
            Search
          </button>
        </div>
      </div>
      <div className='row mt-5'>
        <div className='col-lg-6 col-12'>
          <DropdownOutlet
            currentValue={currentOutlet}
            onValueChange={handleOutletChange}
            isClearable={false}
          />
        </div>
        <div className='col-lg-6 col-12'>
          <DropdownSelect
            value={status}
            options={statuses.map((status) => ({label: status, value: status}))}
            onChange={handleStatusChange}
          />
        </div>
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
                  <tr>
                    <td>Total Items</td>
                    <td>{data?.transaction?.total_quantity || 0}</td>
                  </tr>
                  <tr>
                    <td>Total Transactions</td>
                    <td>{data?.transaction?.total_transaction || 0}</td>
                  </tr>
                  <tr>
                    <td>Subtotal</td>
                    <td>{formatRupiah(data?.transaction?.subtotal || 0)}</td>
                  </tr>
                  <tr>
                    <td>Total Discounts</td>
                    <td>{formatRupiah(data?.transaction?.discount_transaction || 0)}</td>
                  </tr>
                  <tr>
                    <td>Revenue Exclude Tax Service</td>
                    <td>{formatRupiah(data?.transaction?.revenue_exclude_tax_services || 0)}</td>
                  </tr>
                  <tr>
                    <td>Tax</td>
                    <td>{formatRupiah(data?.transaction?.tax || 0)}</td>
                  </tr>
                  <tr>
                    <td>Service</td>
                    <td>{formatRupiah(data?.transaction?.service_charge || 0)}</td>
                  </tr>
                  <tr>
                    <td>Rounding</td>
                    <td>{formatRupiah(data?.transaction?.rounding || 0)}</td>
                  </tr>
                  <tr className='bg-light-success'>
                    <td>Grand Total</td>
                    <td>{formatRupiah(data?.transaction?.grandtotal || 0)}</td>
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
                    <td colSpan={2} className='text-white fw-bold'>
                      Jenis Pembayaran
                    </td>
                  </tr>
                  {(!data?.payment_channel?.list || data?.payment_channel?.list?.length === 0) && (
                    <tr>
                      <td colSpan={2} align='center'>
                        Data tidak tersedia
                      </td>
                    </tr>
                  )}
                  {data?.payment_channel?.list?.map((channel) => (
                    <tr>
                      <td>{channel?.payment_channel}</td>
                      <td>{formatRupiah(channel?.total_amount || 0)}</td>
                    </tr>
                  ))}
                  <tr className='bg-light-success'>
                    <td>Grand Total</td>
                    <td>{formatRupiah(data?.payment_channel?.summary?.total_amount || 0)}</td>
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
                    <td>{average?.product}</td>
                  </tr>
                  <tr>
                    <td>Rata-Rata Produk</td>
                    <td>{formatRupiah(average?.average_product || 0)}</td>
                  </tr>
                  <tr>
                    <td>Transaksi</td>
                    <td>{average?.transaction}</td>
                  </tr>
                  <tr>
                    <td>Rata-Rata Transaksi</td>
                    <td>{formatRupiah(average?.average_transaction || 0)}</td>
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
                      Kategori
                    </th>
                  </tr>
                  <tr>
                    <th>No.</th>
                    <th>Kategori</th>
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
                  {data?.category?.list?.map((category, index) => (
                    <tr>
                      <td>{index + 1}</td>
                      <td>{category?.category_name}</td>
                      <td>{category?.summary?.total_qty || 0}</td>
                      <td>{formatRupiah(category?.summary?.total_gross_sales || 0)}</td>
                    </tr>
                  ))}
                  <tr className='bg-light-success'>
                    <td colSpan={3}>Grand Total</td>
                    <td colSpan={2}>
                      {formatRupiah(data?.category?.summary?.total_gross_sales || 0)}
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
