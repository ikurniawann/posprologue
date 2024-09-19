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
        title='Wallet TwoThrds'
        className='min-w-125px'
      />
    ),
    accessor: 'wallet_twothrds_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader
        tableProps={props}
        title='Subscription Redeem'
        className='min-w-125px'
      />
    ),
    accessor: 'subscription_redeem_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader
        tableProps={props}
        title='Debit BRI'
        className='min-w-125px'
      />
    ),
    accessor: 'debit_bri_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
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
      <SalesPaymentChannelCustomHeader tableProps={props} title='GoFood' className='min-w-125px' />
    ),
    accessor: 'gofood_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader
        tableProps={props}
        title='Grab Food'
        className='min-w-125px'
      />
    ),
    accessor: 'grabfood_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader
        tableProps={props}
        title='Compliment'
        className='min-w-125px'
      />
    ),
    accessor: 'compliment_grandtotal',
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
      <SalesPaymentChannelCustomHeader tableProps={props} title='DANA' className='min-w-125px' />
    ),
    accessor: 'dana_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader
        tableProps={props}
        title='Shopeepay'
        className='min-w-125px'
      />
    ),
    accessor: 'shopee_pay_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader
        tableProps={props}
        title='AstraPay'
        className='min-w-125px'
      />
    ),
    accessor: 'astra_pay_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader tableProps={props} title='OVO' className='min-w-125px' />
    ),
    accessor: 'ovo_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader tableProps={props} title='LinkAja' className='min-w-125px' />
    ),
    accessor: 'linkaja_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader tableProps={props} title='BRI' className='min-w-125px' />
    ),
    accessor: 'bri_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader tableProps={props} title='BSI' className='min-w-125px' />
    ),
    accessor: 'bsi_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader tableProps={props} title='CIMB' className='min-w-125px' />
    ),
    accessor: 'cimb_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader tableProps={props} title='BJB' className='min-w-125px' />
    ),
    accessor: 'bjb_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader tableProps={props} title='BNI' className='min-w-125px' />
    ),
    accessor: 'bni_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader tableProps={props} title='Mandiri' className='min-w-125px' />
    ),
    accessor: 'mandiri_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader tableProps={props} title='Permata' className='min-w-125px' />
    ),
    accessor: 'permata_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader
        tableProps={props}
        title='Credit Card'
        className='min-w-125px'
      />
    ),
    accessor: 'credit_card_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader
        tableProps={props}
        title='Alfamart'
        className='min-w-125px'
      />
    ),
    accessor: 'alfamart_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
  {
    Header: (props) => (
      <SalesPaymentChannelCustomHeader
        tableProps={props}
        title='Indomaret'
        className='min-w-125px'
      />
    ),
    accessor: 'indomaret_grandtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value || 0)}</span>,
  },
]

export {reportPaymentChannelColumn}
