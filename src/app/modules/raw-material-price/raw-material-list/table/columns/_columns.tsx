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
      <RawMaterialCustomHeader tableProps={props} title='No' className='min-w-75px' />
    ),
    id: 'no',
    Cell: ({...props}) => <label>{props.row.index + 1}</label>,
  },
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
      <RawMaterialCustomHeader tableProps={props} title='Price' className='w-500px' />
    ),
    id: 'price',
    Cell: ({...props}) => (
      <RawMaterialSellPriceCell
        index={props.data[props.row.index]}
        raw_material={props.data[props.row.index]}
      />
    ),
  },
  // {
  //   Header: (props) => (
  //     <RawMaterialCustomHeader tableProps={props} title='Min. Quantity' className='w-125px' />
  //   ),
  //   id: 'quantity',
  //   Cell: ({...props}) => <RawMaterialQuantityCell raw_material={props.data[props.row.index]} />,
  // },
]

export {rawMaterialColumns}
