// @ts-nocheck
import {CustomHeader} from '@/components/table/CustomHeader'
import {CellProps, Column} from 'react-table'
import {StringCell} from '@/components/table/StringCell'
import {formatRupiah} from '@/app/utils'
import {ColoredCell} from '@/app/modules/production-raw-material-in-house/production-raw-material-in-house-list/table/columns/ColoredCell'
import {ModifierBom} from '../../../core/_models'
import {ModifierBomActionsCell} from './ModifierBomActionsCell'

const bmoRawMaterialColumns: ReadonlyArray<Column<ModifierBom>> = [
  {
    Header: (props) => <CustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='Modifier' className='min-w-125px' />,
    accessor: 'modifier',
    Cell: ({...props}: CellProps<ModifierBom>) => (
      <StringCell text={props.row.original.name} className='whitespace-nowrap' />
    ),
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Sub Modifier' className='min-w-125px' />
    ),
    accessor: 'sub_modifier',
    Cell: ({...props}: CellProps<ModifierBom>) => (
      <StringCell text={props.row.original.sub_modifier} className='whitespace-nowrap' />
    ),
  },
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
      <ModifierBomActionsCell id={props.data[props.row.index].guid} product={props.row.original} />
    ),
  },
]

export {bmoRawMaterialColumns}
