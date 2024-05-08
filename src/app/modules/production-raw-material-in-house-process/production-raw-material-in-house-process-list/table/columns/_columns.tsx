// @ts-nocheck
import {CustomHeader} from '@/components/table/CustomHeader'
import {Column} from 'react-table'
import {ProductionRawMaterialInHouse} from '../../../core/_models'
import {StringCell} from '@/components/table/StringCell'
import {formatRupiah} from '@/app/utils'
import {ProductionRawMaterialInHouseProcessActionsCell} from './ProductionRawMaterialInHouseProcessActionsCell'

const productionRawMaterialInHouseProcessColumns: ReadonlyArray<
  Column<ProductionRawMaterialInHouse>
> = [
  {
    Header: (props) => <CustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Process Name' className='min-w-125px' />
    ),
    accessor: 'process_name',
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Production Number Process' className='min-w-125px' />
    ),
    accessor: 'production_number_process',
    Cell: ({...props}) => (
      <StringCell text={props.row.original.production_number} className='whitespace-nowrap' />
    ),
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Production Number Process' className='min-w-125px' />
    ),
    accessor: 'production_number',
    Cell: ({...props}) => (
      <StringCell text={props.row.original.production_number} className='whitespace-nowrap' />
    ),
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Process Date' className='min-w-125px' />
    ),
    id: 'process_date',
    Cell: ({...props}) => (
      <StringCell text={props.row.original.date} className='whitespace-nowrap' />
    ),
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='Date' className='min-w-125px' />,
    id: 'due_date',
    Cell: ({...props}) => (
      <StringCell text={props.row.original.date} className='whitespace-nowrap' />
    ),
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='Supplier' className='min-w-125px' />,
    accessor: 'supplier',
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Quantity (Target)' className='min-w-125px' />
    ),
    accessor: 'target_quantity',
  },
  {
    Header: (props) => (
      <CustomHeader
        tableProps={props}
        title='Amount (Target)'
        className='min-w-125px whitespace-nowrap'
      />
    ),
    accessor: 'target_amount',
    Cell: ({...props}) => <StringCell text={formatRupiah(props.row.original.target_amount)} />,
  },

  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Quantity (Actual)' className='min-w-125px' />
    ),
    accessor: 'actual_quantity',
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Amount (Actual)' className='min-w-125px' />
    ),
    accessor: 'actual_amount',
    Cell: ({...props}) => <StringCell text={formatRupiah(props.row.original.actual_amount)} />,
  },
  {
    Header: (props) => (
      <CustomHeader
        tableProps={props}
        title='Outstanding Quantity'
        className='min-w-125px whitespace-nowrap'
      />
    ),
    accessor: 'outstanding_quantity',
    Cell: ({...props}) => <StringCell text={formatRupiah(props.row.original.outstanding_amount)} />,
  },
  {
    Header: (props) => (
      <CustomHeader
        tableProps={props}
        title='Outstanding Amount'
        className='min-w-125px whitespace-nowrap'
      />
    ),
    accessor: 'outstanding_amount',
    Cell: ({...props}) => <StringCell text={formatRupiah(props.row.original.outstanding_amount)} />,
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='PIC Process' className='min-w-125px' />
    ),
    accessor: 'pic',
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='Status' className='min-w-125px' />,
    accessor: 'status',
    Cell: ({...props}) => <StringCell text={props.row.original.status} />,
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => (
      // <ProductionRawMaterialInHouseProcessActionsCell id={props.data[props.row.index].id} />
      <ProductionRawMaterialInHouseProcessActionsCell id={props.row.original.status} />
    ),
  },
]

export {productionRawMaterialInHouseProcessColumns}
