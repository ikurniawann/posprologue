// @ts-nocheck
import {Column} from 'react-table'
import {VoucherActionsCell} from './VoucherActionsCell'
import {VoucherCustomHeader} from './VoucherCustomHeader'
import {VoucherImageCell} from './VoucherImageCell'
import {Voucher} from '../../../core/_models'
import {VoucherStatusCell} from './VoucherStatusCell'
import moment from 'moment'
import {VoucherShowCell} from './VoucherShowCell'

const membershipLevelColumns: ReadonlyArray<Column<Voucher>> = [
  {
    Header: (props) => <VoucherCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>,
  },
  {
    Header: (props) => (
      <VoucherCustomHeader tableProps={props} title='Image' className='min-w-125px' />
    ),
    id: 'url_image',
    Cell: ({...props}) => <VoucherImageCell data={props.data[props.row.index].image_url ?? ''} />,
  },
  {
    Header: (props) => (
      <VoucherCustomHeader tableProps={props} title='Voucher Type' className='min-w-150px' />
    ),
    accessor: 'voucher_type',
  },
  {
    Header: (props) => (
      <VoucherCustomHeader tableProps={props} title='Voucher Category' className='min-w-150px' />
    ),
    id: 'voucher_category',
    Cell: ({...props}) => (
      <label>{props.data[props.row.index]?.voucher_category?.name ?? ''}</label>
    ),
  },
  {
    Header: (props) => (
      <VoucherCustomHeader tableProps={props} title='Name' className='min-w-150px' />
    ),
    accessor: 'name',
  },
  {
    Header: (props) => (
      <VoucherCustomHeader tableProps={props} title='Voucher Code' className='min-w-150px' />
    ),
    accessor: 'code_voucher',
  },
  {
    Header: (props) => (
      <VoucherCustomHeader tableProps={props} title='Periode From' className='min-w-125px' />
    ),
    id: 'periode_from',
    Cell: ({...props}) => (
      <label>
        {props.data[props.row.index].start_claim_date
          ? moment(props.data[props.row.index].start_claim_date).format('yyyy-MM-DD HH:mm')
          : '-'}
      </label>
    ),
  },
  {
    Header: (props) => (
      <VoucherCustomHeader tableProps={props} title='Periode To' className='min-w-125px' />
    ),
    id: 'periode_to',
    Cell: ({...props}) => (
      <label>
        {props.data[props.row.index].end_claim_date
          ? moment(props.data[props.row.index].end_claim_date).format('yyyy-MM-DD HH:mm')
          : '-'}
      </label>
    ),
  },
  {
    Header: (props) => (
      <VoucherCustomHeader tableProps={props} title='Quota' className='min-w-150px' />
    ),
    accessor: 'stock',
  },
  {
    Header: (props) => (
      <VoucherCustomHeader tableProps={props} title='Status' className='min-w-50px' />
    ),
    id: 'status',
    Cell: ({...props}) => <VoucherStatusCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <VoucherCustomHeader tableProps={props} title='Show' className='min-w-50px' />
    ),
    id: 'is_show',
    Cell: ({...props}) => <VoucherShowCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <VoucherCustomHeader tableProps={props} title='Actions' className='text-end min-w-50px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <VoucherActionsCell id={props.data[props.row.index].guid} />,
  },
]

export {membershipLevelColumns}
