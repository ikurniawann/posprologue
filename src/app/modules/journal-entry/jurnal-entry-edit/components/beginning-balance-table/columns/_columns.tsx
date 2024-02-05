// @ts-nocheck
import { Column } from 'react-table'
import { BalanceSheetCustomHeader } from './BalanceSheetCustomHeader'
import { BalanceSheetCategoryCell } from './BalanceSheetCategoryCell'
import { BalanceSheetBalanceCategoryCell } from './BalanceSheetBalanceCategoryCell'
import { BalanceSheet } from '@/app/modules/balance-sheet/core/_models'

const balanceSheetColumns: ReadonlyArray<Column<BalanceSheet>> = [
  {
    Header: (props) => <BalanceSheetCustomHeader tableProps={props} title='' className='min-w-125px' />,
    id: 'account_name',
    Cell: (props) => <BalanceSheetCategoryCell balanceSheet={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <BalanceSheetCustomHeader tableProps={props} title='' className='min-w-125px' />,
    id: 'balance',
    Cell: (props) => <BalanceSheetBalanceCategoryCell balanceSheet={props.data[props.row.index]}/>
  }, 
]

export { balanceSheetColumns }

