// @ts-nocheck
import { Column } from 'react-table'
import { ProfitLossCustomHeader } from './ProfitLossCustomHeader'
import { ProfitLossParsed } from '../../../core/_models'
import { ProfitLossDateCell } from './ProfitLossDateCell'
import { ProfitLossBalanceCell } from './ProfitLossBalanceCell'

const profitLossColumns: ReadonlyArray<Column<ProfitLossParsed>> = [
  {
    Header: (props) => <ProfitLossCustomHeader tableProps={props} title='' className='min-w-125px' />,
    id: 'account_name',
    Cell: (props) => <ProfitLossDateCell profitLoss={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <ProfitLossCustomHeader tableProps={props} title='' className='min-w-125px' />,
    id: 'balance',
    Cell: (props) => <ProfitLossBalanceCell profitLoss={props.data[props.row.index]}/>
  }, 
]

export { profitLossColumns }

