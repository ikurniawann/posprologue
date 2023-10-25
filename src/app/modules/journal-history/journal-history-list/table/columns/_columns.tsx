// @ts-nocheck
import { Column } from 'react-table'
import { IOutlet } from '../../core/_models'
import { ChartOfAccountActionsCell } from './JournalHistoryActionsCell'
import { ChartOfAccountCustomHeader } from './JournalHistoryCustomHeader'

const outletColumns: ReadonlyArray<Column<IOutlet>> = [
  {
    Header: (props) => <ChartOfAccountCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.data[props.row.index].id}</label>
  },
  {
    Header: (props) => <ChartOfAccountCustomHeader tableProps={props} title='Account Code' className='min-w-125px' />,
    accessor: 'brand',
  },
  {
    Header: (props) => <ChartOfAccountCustomHeader tableProps={props} title='Account Name' className='min-w-125px' />,
    accessor: 'sub_brand',
  },
  {
    Header: (props) => <ChartOfAccountCustomHeader tableProps={props} title='Account Category' className='min-w-125px' />,
    accessor: 'area',
  },
  {
    Header: (props) => <ChartOfAccountCustomHeader tableProps={props} title='Balance' className='min-w-125px' />,
    accessor: 'outlet_name',
  },
  {
    Header: (props) => (
      <ChartOfAccountCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <ChartOfAccountActionsCell id={props.data[props.row.index].id} />,
  },
]

export { outletColumns }

