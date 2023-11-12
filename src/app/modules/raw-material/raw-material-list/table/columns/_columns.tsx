// @ts-nocheck
import {Column} from 'react-table'
import {RawMaterialInfoCell} from './RawMaterialInfoCell'
import {RawMaterialCustomHeader} from './RawMaterialCustomHeader'
import {RawMaterial} from '../../core/_models'
import {RawMaterialActionCell} from './RawMaterialActionsCell'
import {RawMaterialCategoryCell} from './RawMaterialCategoryCell'
import {RawMaterialDescriptionCell} from './RawMaterialDescriptionCell'
import {RawMaterialUnitSmallCell} from './RawMaterialUnitSmallCell'

const rawMaterialColumns: ReadonlyArray<Column<RawMaterial>> = [
  {
    Header: (props) => <RawMaterialCustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      // return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
      return <label>{props.row.index + 1}</label>
    },
  },
  {
    Header: (props) => (
      <RawMaterialCustomHeader tableProps={props} title='Photo' className='min-w-125px' />
    ),
    id: 'image_thumbnail_url',
    Cell: ({...props}) => <RawMaterialInfoCell raw_material={props.data[props.row.index]} />,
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
      <RawMaterialCustomHeader tableProps={props} title='Unit' className='min-w-125px' />
    ),
    id: 'unit_small',
    Cell: ({...props}) => <RawMaterialUnitSmallCell raw_material={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <RawMaterialCustomHeader tableProps={props} title='Description' className='min-w-125px' />
    ),
    id: 'description',
    Cell: ({...props}) => <RawMaterialDescriptionCell raw_material={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <RawMaterialCustomHeader
        tableProps={props}
        title='Actions'
        className='text-end min-w-100px'
      />
    ),
    id: 'actions',
    Cell: ({...props}) => <RawMaterialActionCell id={props.data[props.row.index].guid} />,
  },
]

export {rawMaterialColumns}
