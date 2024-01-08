// @ts-nocheck
import { Column } from 'react-table'
import { ChartOfAccountActionsCell } from './ChartOfAccountActionsCell'
import { ChartOfAccountCustomHeader } from './ChartOfAccountCustomHeader'
import { ChartofAccount } from '../../../core/_models'
import { IndexCell } from './IndexCell'

const chartofAccountColumns: ReadonlyArray<Column<ChartofAccount>> = [
  {
    Header: (props) => <ChartOfAccountCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <IndexCell index={props.row.index + 1} />
  },
  {
    Header: (props) => <ChartOfAccountCustomHeader tableProps={props} title='Account Code' className='min-w-125px' />,
    accessor: 'account_code',
  },
  {
    Header: (props) => <ChartOfAccountCustomHeader tableProps={props} title='Account Name' className='min-w-125px' />,
    id: 'account_name',
    Cell: ({ ...props }) => <label>{props.data[props.row.index]?.account_name?.en}</label>,
  },
  {
    Header: (props) => <ChartOfAccountCustomHeader tableProps={props} title='Account Category' className='min-w-125px' />,
    id: 'account_category',
    Cell: ({ ...props }) => <label>{props.data[props.row.index]?.account_category?.category_name?.en}</label>,
  },
  {
    Header: (props) => <ChartOfAccountCustomHeader tableProps={props} title='Status' className='min-w-125px' />,
    id: 'balance',
    Cell: ({ ...props }) => {

      const is_locked = props.data[props.row.index]?.account_category?.is_looked

      return <label
        className={`${is_locked ? 
          'text-muted' :
          'text-primary'}`
        }>
        {is_locked ? 'Locked' : 'Unlocked'}
      </label>
    },
  },
  {
    Header: (props) => (
      <ChartOfAccountCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({ ...props }) => <ChartOfAccountActionsCell chartofAccount={props.data[props.row.index]} />,
  },
]

export { chartofAccountColumns }

