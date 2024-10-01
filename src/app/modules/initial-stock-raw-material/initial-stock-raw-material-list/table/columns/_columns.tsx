// @ts-nocheck
import {Column} from 'react-table'
import {InitialStockRawMaterial} from '../../../core/_models'
import {InitialStockRawMaterialCategoryCell} from './InitialStockRawMaterialCategoryCell'
import {InitialStockRawMaterialCustomHeader} from './InitialStockRawMaterialCustomHeader'
import {InitialStockRawMaterialQuantityCell} from './InitialStockRawMaterialQuantityCell'
import {InitialStockRawMaterialSellPriceCell} from './RawMaterialSellPriceCell'

const rawMaterialColumns: ReadonlyArray<Column<InitialStockRawMaterial>> = [
  {
    Header: (props) => (
      <InitialStockRawMaterialCustomHeader tableProps={props} title='No' className='min-w-125px' />
    ),
    id: 'no',
    Cell: ({...props}) => <label>{props.row.index + 1}</label>,
  },
  {
    Header: (props) => (
      <InitialStockRawMaterialCustomHeader
        tableProps={props}
        title='Name'
        className='min-w-125px'
      />
    ),
    accessor: 'name',
  },
  {
    Header: (props) => (
      <InitialStockRawMaterialCustomHeader
        tableProps={props}
        title='Category'
        className='min-w-125px'
      />
    ),
    id: 'category',
    Cell: ({...props}) => (
      <InitialStockRawMaterialCategoryCell raw_material={props.data[props.row.index]} />
    ),
  },
  {
    Header: (props) => (
      <InitialStockRawMaterialCustomHeader
        tableProps={props}
        title='Price'
        className='min-w-400px'
      />
    ),
    id: 'price',
    Cell: ({...props}) => (
      <InitialStockRawMaterialSellPriceCell
        index={props.data[props.row.index]}
        raw_material={props.data[props.row.index]}
      />
    ),
  },
  {
    Header: (props) => (
      <InitialStockRawMaterialCustomHeader
        tableProps={props}
        title='Initial Stock'
        className='min-w-300px'
      />
    ),
    id: 'quantity',
    Cell: ({...props}) => (
      <InitialStockRawMaterialQuantityCell
        raw_material={props.data[props.row.index]}
        className='w-125px'
      />
    ),
  },
]

export {rawMaterialColumns}
