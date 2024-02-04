// @ts-nocheck
import { Column } from 'react-table'
import { VoucherCategoryActionsCell } from './VoucherCategoryActionsCell'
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
    Cell: ({...props}) => (
      <VoucherCategoryImageCell data={'https://upload.wikimedia.org/wikipedia/commons/d/d1/Image_not_available.png'} />
    ),
  },
  {
    Header: (props) => <VoucherCategoryCustomHeader tableProps={props} title='Name' className='min-w-150px' />,
    accessor: 'full_name',
  },
  {
    Header: (props) => <VoucherCategoryCustomHeader tableProps={props} title='Status' className='min-w-50px' />,
    id: 'created_at',
    Cell: ({...props}) => <label>{props.data[props.row.index].membership_status ?? '-'}</label>,
  },
  {
    Header: (props) => (
      <VoucherCategoryCustomHeader tableProps={props} title='Actions' className='text-end min-w-50px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <VoucherCategoryActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { voucherCategoryColumns }

