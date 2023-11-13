// @ts-nocheck
import {Column} from 'react-table'
import {RawMaterialCategoryCustomHeader} from './RawMaterialCategoryCustomHeader'
import {RawMaterialCategory} from '../../core/_models'
import {RawMaterialCategoryActionCell} from './RawMaterialCategoryActionsCell'
import {RawMaterialCategoryDescriptionCell} from './RawMaterialCategoryDescriptionCell'
import {RawMaterialCategoryCode} from './RawMaterialCategoryCodeCell'

const rawMaterialColumns: ReadonlyArray<Column<RawMaterialCategory>> = [
  {
    Header: (props) => <RawMaterialCategoryCustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      // return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
      return <label>{props.row.index + 1}</label>
    },
  },
  {
    Header: (props) => (
      <RawMaterialCategoryCustomHeader tableProps={props} title='Name' className='min-w-125px' />
    ),
    accessor: 'name',
  },
  {
    Header: (props) => (
      <RawMaterialCategoryCustomHeader tableProps={props} title='Code' className='min-w-125px' />
    ),
    id: 'category_code',
    Cell: ({...props}) => <RawMaterialCategoryCode raw_material={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <RawMaterialCategoryCustomHeader
        tableProps={props}
        title='Description'
        className='min-w-125px'
      />
    ),
    id: 'description',
    Cell: ({...props}) => (
      <RawMaterialCategoryDescriptionCell raw_material={props.data[props.row.index]} />
    ),
  },
  {
    Header: (props) => (
      <RawMaterialCategoryCustomHeader
        tableProps={props}
        title='Actions'
        className='text-end min-w-100px'
      />
    ),
    id: 'actions',
    Cell: ({...props}) => <RawMaterialCategoryActionCell id={props.data[props.row.index].guid} />,
  },
]

export {rawMaterialColumns}
