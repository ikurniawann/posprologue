// @ts-nocheck
import {Column} from 'react-table'
import {IOutlet, ReportByProduct} from '../../core/_models'
import {
  SalesByProductCustomHeader,
  SalesPaymentChannelCustomHeader,
} from './SalesPaymentChannelCustomHeader'
import {formatRupiah} from '@/app/utils'
import {SalesPaymentChannelViewByHeader} from '@/app/modules/sales-payment-channel/sales-payment-channel-list/table/columns/SalesPaymentChannelViewByHeader'
import {SalesPaymentChannelViewByCell} from '@/app/modules/sales-payment-channel/sales-payment-channel-list/table/columns/SalesPaymentChannelViewByCell'

const reportPaymentChannelColumn: ReadonlyArray<Column<ReportByProduct>> = [
  {
    Header: (props) => (
      <SalesPaymentChannelViewByHeader tableProps={props} title='Outlet' className='min-w-250px' />
    ),
    id: 'view_by',
    Cell: ({...props}) => <SalesPaymentChannelViewByCell tableProps={props} />,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader tableProps={props} title='Cash' className='w-462px' />
    ),
    id: 'cash',
    accessor: 'cash_grandtotal',
    Cell: ({...props}) => <div style={{paddingLeft: '469px'}}>Rp. {formatRupiah(props.value)}</div>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader
        tableProps={props}
        title='Charge in Room'
        className='min-w-125px'
      />
    ),
    accessor: 'chargeinroom_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader tableProps={props} title='Qris' className='min-w-125px' />
    ),
    accessor: 'qris_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader tableProps={props} title='EDC' className='min-w-125px' />
    ),
    accessor: 'edc_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader
        tableProps={props}
        title='Reedem Voucher'
        className='min-w-125px'
      />
    ),
    accessor: 'redeemvoucher_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader
        tableProps={props}
        title='Complimentary Voucher'
        className='min-w-125px'
      />
    ),
    accessor: 'complimentaryvoucher_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
]

export {reportPaymentChannelColumn}
