// @ts-nocheck
import { Column } from 'react-table'
import { GeneralLedgerCustomHeader } from './GeneralLedgerCustomHeader'
import { GeneralLedger } from '../../../core/_models'
import { GeneralLedgerDateCell } from './GeneralLedgerDateCell'
import { GeneralLedgerBalanceCell } from './GeneralLedgerBalanceCell'
import { GeneralLedgerCreditCell } from './GeneralLedgerCreditCell'
import { GeneralLedgerDebitCell } from './GeneralLedgerDebitCell'
import { GeneralLedgerDescriptionCell } from './GeneralLedgerDescriptionCell'
import { GeneralLedgerNumberCell } from './GeneralLedgerNumberCell'
import { GeneralLedgerTransactionCell } from './GeneralLedgerTransactionCell'

const generalLedgerColumns: ReadonlyArray<Column<GeneralLedger>> = [
  {
    Header: (props) => <GeneralLedgerCustomHeader tableProps={props} title='Account Name / Date' className='min-w-125px' />,
    id: 'account_name',
    Cell: (props) => <GeneralLedgerDateCell generalLedger={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <GeneralLedgerCustomHeader tableProps={props} title='Transaction' className='min-w-125px' />,
    id: 'transaction',
    Cell: (props) => <GeneralLedgerTransactionCell generalLedger={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <GeneralLedgerCustomHeader tableProps={props} title='Number' className='min-w-125px' />,
    id: 'number',
    Cell: (props) => <GeneralLedgerNumberCell generalLedger={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <GeneralLedgerCustomHeader tableProps={props} title='Description' className='min-w-125px' />,
    id: 'description',
    Cell: (props) => <GeneralLedgerDescriptionCell generalLedger={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <GeneralLedgerCustomHeader tableProps={props} title='Debit' className='min-w-125px' />,
    id: 'debit',
    Cell: (props) => <GeneralLedgerDebitCell generalLedger={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <GeneralLedgerCustomHeader tableProps={props} title='Credit' className='min-w-125px' />,
    id: 'credit',
    Cell: (props) => <GeneralLedgerCreditCell generalLedger={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <GeneralLedgerCustomHeader tableProps={props} title='Balance' className='min-w-125px' />,
    id: 'balance',
    Cell: (props) => <GeneralLedgerBalanceCell generalLedger={props.data[props.row.index]}/>
  }, 
]

export { generalLedgerColumns }

