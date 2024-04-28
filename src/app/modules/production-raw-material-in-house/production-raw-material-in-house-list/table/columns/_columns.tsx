// @ts-nocheck
import {CustomHeader} from '@/components/table/CustomHeader'
import {Column} from 'react-table'
import {ProductionRawMaterialInHouse} from '../../../core/_models'
import {StringCell} from '@/components/table/StringCell'
import {formatRupiah} from '@/app/utils'
import {ProductionRawMaterialInHouseActionsCell} from './ProductionRawMaterialInHouseActionsCell'

const productionRawMaterialInHouseColumns: ReadonlyArray<Column<ProductionRawMaterialInHouse>> = [
  {
    Header: (props) => <CustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  //   {
  //     Header: (props) => <CustomHeader tableProps={props} title='Photo' className='min-w-125px' />,
  //     id: 'image_thumbnail_url',
  //     Cell: ({...props}) => <ProductCategoryInfoCell product={props.data[props.row.index]} />,
  //   },
  {
    Header: (props) => <CustomHeader tableProps={props} title='Priority' className='min-w-125px' />,
    accessor: 'priority',
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Production Number' className='min-w-125px' />
    ),
    accessor: 'production_number',
    Cell: ({...props}) => (
      <StringCell text={props.row.original.production_number} className='whitespace-nowrap' />
    ),
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='Date' className='min-w-125px' />,
    id: 'date',
    Cell: ({...props}) => (
      <StringCell text={props.row.original.date} className='whitespace-nowrap' />
    ),
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='PIC' className='min-w-125px' />,
    accessor: 'pic',
  },
  {
    Header: (props) => (
      <CustomHeader
        tableProps={props}
        title='Subtotal (Target)'
        className='min-w-125px whitespace-nowrap'
      />
    ),
    accessor: 'subtotal',
    Cell: ({...props}) => <StringCell text={formatRupiah(props.row.original.subtotal)} />,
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
      <CustomHeader
        tableProps={props}
        title='Delta Percentage'
        className='min-w-125px whitespace-nowrap'
      />
    ),
    accessor: 'delta_percentage',
    Cell: ({...props}) => <StringCell text={`${props.row.original.delta_percentage}%`} />,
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
      <ProductionRawMaterialInHouseActionsCell id={props.data[props.row.index].id} />
    ),
  },
]

export {productionRawMaterialInHouseColumns}
