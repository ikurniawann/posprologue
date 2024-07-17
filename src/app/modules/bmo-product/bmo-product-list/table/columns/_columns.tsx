// @ts-nocheck
import {CustomHeader} from '@/components/table/CustomHeader'
import {Column} from 'react-table'
import {BmoProduct} from '../../../core/_models'
import {StringCell} from '@/components/table/StringCell'
import {formatRupiah} from '@/app/utils'
import {BmoProductActionsCell} from './BmoProductActionsCell'
import {ColoredCell} from '@/app/modules/production-raw-material-in-house/production-raw-material-in-house-list/table/columns/ColoredCell'

const bmoRawMaterialColumns: ReadonlyArray<Column<BmoProduct>> = [
  {
    Header: (props) => <CustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='Product' className='min-w-125px' />,
    accessor: 'product',
    Cell: ({...props}) => (
      <StringCell text={props.row.original.product_name} className='whitespace-nowrap' />
    ),
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='SKU' className='min-w-125px' />,
    accessor: 'sku',
    Cell: ({...props}) => (
      <StringCell
        text={props.row.original.product_variant_sku || ''}
        className='whitespace-nowrap'
      />
    ),
  },
  // {
  //   Header: (props) => (
  //     <CustomHeader
  //       tableProps={props}
  //       title='HPP Before'
  //       className='min-w-125px whitespace-nowrap'
  //     />
  //   ),
  //   accessor: 'hpp_before',
  //   Cell: ({ ...props }) => <StringCell text={formatRupiah(props.row.original.hpp_before)} />,
  // },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='HPP' className='min-w-125px whitespace-nowrap' />
    ),
    accessor: 'hpp',
    Cell: ({...props}) => <StringCell text={formatRupiah(props.row.original.hpp || 0)} />,
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Status' className='min-w-125px whitespace-nowrap' />
    ),
    accessor: 'status',
    Cell: ({...props}) => {
      const status =
        props.row.original.status?.toLowerCase() === 'punya' ? 'Available' : 'Not Available'
      return <ColoredCell status={status} className='whitespace-nowrap' />
    },
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => (
      <BmoProductActionsCell id={props.data[props.row.index].guid} product={props.row.original} />
    ),
  },
]

export {bmoRawMaterialColumns}
