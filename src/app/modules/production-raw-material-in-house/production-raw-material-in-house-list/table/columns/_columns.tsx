// @ts-nocheck
import { CustomHeader } from '@/components/table/CustomHeader'
import { Column } from 'react-table'
import { StringCell } from '@/components/table/StringCell'
import { capitalizeEachWord, formatRupiah } from '@/app/utils'
import { ProductionRawMaterialInHouseActionsCell } from './ProductionRawMaterialInHouseActionsCell'
import moment from 'moment'
import { ColoredCell } from './ColoredCell'

const productionRawMaterialInHouseColumns: ReadonlyArray<Column<ProductionRawMaterialInHouse>> = [
  {
    Header: (props) => <CustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },

  {
    Header: (props) => <CustomHeader tableProps={props} title='Priority' className='min-w-125px' />,
    accessor: 'status_priority',
    Cell: ({ ...props }) => (
      <ColoredCell
        status={capitalizeEachWord(props.row.original.status_priority)}
        className='whitespace-nowrap'
      />
    ),
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Production Number' className='min-w-125px' />
    ),
    accessor: 'id_production_raw_material_in_house',
    Cell: ({ ...props }) => (
      <StringCell
        text={props.row.original.id_production_raw_material_in_house}
        className='whitespace-nowrap'
      />
    ),
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='Date' className='min-w-125px' />,
    id: 'date',
    Cell: ({ ...props }) => (
      <StringCell
        text={moment(props.row.original.date_in_house).format('DD-MM-yyyy')}
        className='whitespace-nowrap'
      />
    ),
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='PIC' className='min-w-125px' />,
    accessor: 'pic_name',
    Cell: ({ ...props }) => (
      <StringCell className='whitespace-nowrap' text={formatRupiah(props.row.original.pic_name)} />
    ),
  },
  {
    Header: (props) => (
      <CustomHeader
        tableProps={props}
        title='Subtotal'
        className='min-w-125px whitespace-nowrap'
      />
    ),
    accessor: 'subtotal',
    Cell: ({ ...props }) => <StringCell text={formatRupiah(props.row.original.subtotal)} />,
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Actual Amount' className='min-w-125px' />
    ),
    accessor: 'grandtotal',
    Cell: ({ ...props }) => <StringCell text={formatRupiah(props.row.original.grandtotal)} />,
  },
  {
    Header: (props) => (
      <CustomHeader
        tableProps={props}
        title='Outstanding Amount'
        className='min-w-125px whitespace-nowrap'
      />
    ),
    accessor: 'total_cost_outstanding',
    Cell: ({ ...props }) => (
      <StringCell text={formatRupiah(props.row.original.total_cost_outstanding)} />
    ),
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
    Cell: ({ ...props }) => <StringCell text={`${props.row.original.delta_percentage}%`} />,
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='Status' className='min-w-125px' />,
    accessor: 'status_production',
    Cell: ({ ...props }) => (
      <ColoredCell status={capitalizeEachWord(props.row.original.status_production)} />
    ),
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({ ...props }) => (
      <ProductionRawMaterialInHouseActionsCell
        id={props.data[props.row.index].guid}
        status={props.data[props.row.index].status_production}
      />
    ),
  },
]

export { productionRawMaterialInHouseColumns }
