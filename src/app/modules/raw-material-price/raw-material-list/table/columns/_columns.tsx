// @ts-nocheck
import {Column} from 'react-table'
import {RawMaterialCustomHeader} from './RawMaterialCustomHeader'
import {RawMaterial} from '../../core/_models'
import {RawMaterialCategoryCell} from './RawMaterialCategoryCell'
import {RawMaterialSellPriceCell} from './RawMaterialSellPriceCell'
import {RawMaterialQuantityCell} from './RawMaterialQuantityCell'

const rawMaterialColumns: ReadonlyArray<Column<RawMaterial>> = [
  {
    Header: (props) => (
      <RawMaterialCustomHeader tableProps={props} title='Name' className='min-w-125px' />
    ),
    accessor: 'name',
  },
  {
    Header: (props) => (
      <RawMaterialCustomHeader tableProps={props} title='Category' className='min-w-125px' />
    ),
    id: 'category',
    Cell: ({...props}) => <RawMaterialCategoryCell raw_material={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <RawMaterialCustomHeader tableProps={props} title='Price' className='min-w-125px' />
    ),
    id: 'price',
    Cell: ({...props}) => <RawMaterialSellPriceCell raw_material={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <RawMaterialCustomHeader tableProps={props} title='Cost Price' className='min-w-125px' />
    ),
    id: 'costPrice',
    Cell: ({...props}) => <RawMaterialSellPriceCell raw_material={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <RawMaterialCustomHeader tableProps={props} title='Min. Quantity' className='min-w-125px' />
    ),
    id: 'quantity',
    Cell: ({...props}) => <RawMaterialQuantityCell raw_material={props.data[props.row.index]} />,
  },
]

export {rawMaterialColumns}
