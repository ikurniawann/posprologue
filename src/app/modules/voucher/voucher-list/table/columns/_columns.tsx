// @ts-nocheck
import { Column } from 'react-table'
import { VoucherActionsCell } from './VoucherActionsCell'
import { VoucherCustomHeader } from './VoucherCustomHeader'
import { VoucherImageCell } from './VoucherImageCell'
import { Voucher } from '../../../core/_models'

const membershipLevelColumns: ReadonlyArray<Column<Voucher>> = [
  {
    Header: (props) => <VoucherCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>
  },
  {
    Header: (props) => (
      <VoucherCustomHeader tableProps={props} title='Image' className='min-w-125px' />
    ),
    id: 'url_image',
    Cell: ({...props}) => (
      <VoucherImageCell data={'https://upload.wikimedia.org/wikipedia/commons/d/d1/Image_not_available.png'} />
    ),
  },
  {
    Header: (props) => <VoucherCustomHeader tableProps={props} title='Voucher Type' className='min-w-150px' />,
    accessor: 'voucher_type',
  },
  {
    Header: (props) => <VoucherCustomHeader tableProps={props} title='Voucher Category' className='min-w-150px' />,
    accessor: 'voucher_category',
  },
  {
    Header: (props) => <VoucherCustomHeader tableProps={props} title='Name' className='min-w-150px' />,
    accessor: 'full_name',
  },
  {
    Header: (props) => <VoucherCustomHeader tableProps={props} title='Periode' className='min-w-125px' />,
    id: 'target_transaksi',
    Cell: ({...props}) => <label>{'100.000'}</label>,
  },
  {
    Header: (props) => <VoucherCustomHeader tableProps={props} title='Quota' className='min-w-150px' />,
    id: 'target_qty',
    Cell: ({...props}) => <label>{'10.000'}</label>,
  },
  {
    Header: (props) => <VoucherCustomHeader tableProps={props} title='Status' className='min-w-50px' />,
    id: 'created_at',
    Cell: ({...props}) => <label>{props.data[props.row.index].membership_status ?? '-'}</label>,
  },
  {
    Header: (props) => (
      <VoucherCustomHeader tableProps={props} title='Actions' className='text-end min-w-50px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <VoucherActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { membershipLevelColumns }

