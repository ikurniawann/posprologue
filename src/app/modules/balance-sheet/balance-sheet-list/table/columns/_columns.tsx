// @ts-nocheck
import { Column } from 'react-table'
import { BalanceSheetCustomHeader } from './BalanceSheetCustomHeader'
import { BalanceSheet } from '../../../core/_models'
import { BalanceSheetCategoryCell } from './BalanceSheetCategoryCell'
import { BalanceSheetBalanceCategoryCell } from './BalanceSheetBalanceCategoryCell'

const balanceSheetColumns: ReadonlyArray<Column<BalanceSheet>> = [
  {
    Header: (props) => <BalanceSheetCustomHeader tableProps={props} title='' className='min-w-125px' />,
    id: 'account_name',
    Cell: (props) => <BalanceSheetCategoryCell balanceSheet={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <BalanceSheetCustomHeader tableProps={props} title='30-11-2023' className='min-w-125px' />,
    id: 'balance',
    Cell: (props) => <BalanceSheetBalanceCategoryCell balanceSheet={props.data[props.row.index]}/>
  }, 
]

export { balanceSheetColumns }

