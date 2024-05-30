import {Column} from 'react-table'
import {CustomHeader} from '@/components/table/CustomHeader'
import {ColoredCell} from './ColoredCell'
import {capitalizeEachWord, formatRupiah} from '@/app/utils'
import {StringCell} from '@/components/table/StringCell'
import moment from 'moment'
import {InHouseProcessResponse} from '../../../core/_models'
import {ActionCell} from './ActionCell'

const productionRawMaterialInHouseProcessColumns: ReadonlyArray<Column<InHouseProcessResponse>> = [
  {
    Header: (props) => <CustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='Priority' className='min-w-125px' />,
    accessor: 'status_process',
    Cell: ({...props}) => (
      <ColoredCell
        status={capitalizeEachWord(props.row.original.status_process)}
        className='whitespace-nowrap'
      />
    ),
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='Outlet' className='min-w-125px' />,
    accessor: 'outlet_name',
    Cell: ({...props}) => <StringCell text={props.row.original.outlet_name} />,
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='Supplier' className='min-w-125px' />,
    accessor: 'supplier_name',
    Cell: ({...props}) => <StringCell text={props.row.original.supplier_name} />,
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='Process' className='min-w-125px' />,
    accessor: 'process_name',
    Cell: ({...props}) => <StringCell text={props.row.original.process_name} />,
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='PIC Processing' className='min-w-125px' />
    ),
    accessor: 'pic_processing_name',
    Cell: ({...props}) => <StringCell text={props.row.original.pic_processing_name} />,
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Start Date' className='min-w-125px' />
    ),
    accessor: 'start_date',
    Cell: ({...props}) => (
      <StringCell text={moment(props.row.original.start_date).format('DD/MM/YYYY')} />
    ),
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='Due Date' className='min-w-125px' />,
    accessor: 'due_date',
    Cell: ({...props}) => (
      <StringCell text={moment(props.row.original.due_date).format('DD/MM/YYYY')} />
    ),
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='Duration' className='min-w-125px' />,
    accessor: 'duration',
    Cell: ({...props}) => <StringCell text={props.row.original.duration.toString()} />,
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Raw Material' className='min-w-125px' />
    ),
    accessor: 'raw_material_name',
    Cell: ({...props}) => <StringCell text={props.row.original.raw_material_name} />,
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Unit Large' className='min-w-125px' />
    ),
    accessor: 'unit_large_name',
    Cell: ({...props}) => <StringCell text={props.row.original.unit_large_name} />,
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Conversion' className='min-w-125px' />
    ),
    accessor: 'conversion',
    Cell: ({...props}) => <StringCell text={props.row.original.conversion.toString()} />,
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Total Cost' className='min-w-125px' />
    ),
    accessor: 'total_cost',
    Cell: ({...props}) => <StringCell text={formatRupiah(props.row.original.total_cost)} />,
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Target Qty' className='min-w-125px' />
    ),
    accessor: 'target_qty',
    Cell: ({...props}) => <StringCell text={props.row.original.target_qty.toString()} />,
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Target Amount' className='min-w-125px' />
    ),
    accessor: 'target_amount',
    Cell: ({...props}) => <StringCell text={formatRupiah(props.row.original.target_amount)} />,
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Actual Qty' className='min-w-125px' />
    ),
    accessor: 'actual_qty',
    Cell: ({...props}) => <StringCell text={props.row.original.actual_qty.toString()} />,
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Actual Amount' className='min-w-125px' />
    ),
    accessor: 'actual_amount',
    Cell: ({...props}) => <StringCell text={formatRupiah(props.row.original.actual_amount)} />,
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Outstanding Qty' className='min-w-125px' />
    ),
    accessor: 'outstanding_qty',
    Cell: ({...props}) => <StringCell text={props.row.original.outstanding_qty.toString()} />,
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Outstanding Amount' className='min-w-125px' />
    ),
    accessor: 'outstanding_amount',
    Cell: ({...props}) => <StringCell text={formatRupiah(props.row.original.outstanding_amount)} />,
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Delta Percentage' className='min-w-125px' />
    ),
    accessor: 'delta_percentage',
    Cell: ({...props}) => <StringCell text={props.row.original.delta_percentage.toString()} />,
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='Remarks' className='min-w-125px' />,
    accessor: 'remarks',
    Cell: ({...props}) => <StringCell text={props.row.original.remarks} />,
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => (
      <ActionCell
        id={props.data[props.row.index].guid}
        status={props.data[props.row.index].status_production}
      />
    ),
  },
]

export {productionRawMaterialInHouseProcessColumns}
