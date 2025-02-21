// @ts-nocheck
import { Column } from 'react-table'
import { VoucherCategoryActionsCell } from './VoucherCategoryActionsCell'
import { VoucherCategoryStatusCell } from './VoucherCategoryStatusCell'
import { VoucherCategoryCustomHeader } from './VoucherCategoryCustomHeader'
import { VoucherCategoryImageCell } from './VoucherCategoryImageCell'
import { VoucherCategory } from '../../../core/_models'

const voucherCategoryColumns: ReadonlyArray<Column<VoucherCategory>> = [
  {
    Header: (props) => <VoucherCategoryCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>
  },
  {
    Header: (props) => (
      <VoucherCategoryCustomHeader tableProps={props} title='Image' className='min-w-125px' />
    ),
    id: 'url_image',
    Cell: ({ ...props }) => (
      <VoucherCategoryImageCell data={props.data[props.row.index].image_url ?? ''} />
    ),
  },
  {
    Header: (props) => <VoucherCategoryCustomHeader tableProps={props} title='Name' className='min-w-150px' />,
    accessor: 'name',
  },
  {
    Header: (props) => <VoucherCategoryCustomHeader tableProps={props} title='Platform' className='min-w-150px' />,
    accessor: 'platform',
  },
  {
    Header: (props) => <VoucherCategoryCustomHeader tableProps={props} title='Status' className='min-w-50px' />,
    id: 'status',
    Cell: ({ ...props }) => <VoucherCategoryStatusCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <VoucherCategoryCustomHeader tableProps={props} title='Actions' className='text-end min-w-50px' />
    ),
    id: 'actions',
    Cell: ({ ...props }) => <VoucherCategoryActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { voucherCategoryColumns }

