// @ts-nocheck
import { Column } from 'react-table'
import { BalanceSheetCustomHeader } from './BalanceSheetCustomHeader'
import { BalanceSheet } from '../../../core/_models'
import { BalanceSheetDateCell } from './BalanceSheetDateCell'
import { BalanceSheetBalanceCell } from './BalanceSheetBalanceCell'

const balanceSheetColumns: ReadonlyArray<Column<BalanceSheet>> = [
  {
    Header: (props) => <BalanceSheetCustomHeader tableProps={props} title='' className='min-w-125px' />,
    id: 'account_name',
    Cell: (props) => <BalanceSheetDateCell balanceSheet={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <BalanceSheetCustomHeader tableProps={props} title='30-11-2023' className='min-w-125px' />,
    id: 'balance',
    Cell: (props) => <BalanceSheetBalanceCell balanceSheet={props.data[props.row.index]}/>
  }, 
]

export { balanceSheetColumns }

