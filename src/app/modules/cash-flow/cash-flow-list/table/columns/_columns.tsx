// @ts-nocheck
import { Column } from 'react-table'
import { CashFlowCustomHeader } from './CashFlowCustomHeader'
import { CashFlow } from '../../../core/_models'
import { CashFlowDateCell } from './CashFlowDateCell'
import { CashFlowBalanceCell } from './CashFlowBalanceCell'
import { CashFlowCreditCell } from './CashFlowCreditCell'
import { CashFlowDebitCell } from './CashFlowDebitCell'
import { CashFlowDescriptionCell } from './CashFlowDescriptionCell'
import { CashFlowNumberCell } from './CashFlowNumberCell'
import { CashFlowTransactionCell } from './CashFlowTransactionCell'

const cashFlowColumns: ReadonlyArray<Column<CashFlow>> = [
  {
    Header: (props) => <CashFlowCustomHeader tableProps={props} title='Description' className='min-w-125px' />,
    id: 'account_name',
    Cell: (props) => <CashFlowDateCell cashFlow={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <CashFlowCustomHeader tableProps={props} title='1' className='min-w-125px' />,
    id: 'week-1',
    Cell: (props) => <CashFlowNumberCell cashFlow={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <CashFlowCustomHeader tableProps={props} title='2' className='min-w-125px' />,
    id: 'week-2',
    Cell: (props) => <CashFlowNumberCell cashFlow={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <CashFlowCustomHeader tableProps={props} title='3' className='min-w-125px' />,
    id: 'week-3',
    Cell: (props) => <CashFlowNumberCell cashFlow={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <CashFlowCustomHeader tableProps={props} title='4' className='min-w-125px' />,
    id: 'week-4',
    Cell: (props) => <CashFlowNumberCell cashFlow={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <CashFlowCustomHeader tableProps={props} title='5' className='min-w-125px' />,
    id: 'week-5',
    Cell: (props) => <CashFlowNumberCell cashFlow={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <CashFlowCustomHeader tableProps={props} title='Total' className='min-w-125px' />,
    id: 'description',
    Cell: (props) => <CashFlowDescriptionCell cashFlow={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <CashFlowCustomHeader tableProps={props} title='CASH FLOW TAG' className='min-w-125px' />,
    id: 'debit',
    Cell: (props) => <CashFlowDebitCell cashFlow={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <CashFlowCustomHeader tableProps={props} title='Journal Type' className='min-w-125px' />,
    id: 'credit',
    Cell: (props) => <CashFlowTransactionCell cashFlow={props.data[props.row.index]}/>
  },
]

export { cashFlowColumns }

