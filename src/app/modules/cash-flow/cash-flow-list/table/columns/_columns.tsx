// @ts-nocheck
import { Column } from 'react-table'
import { CashFlowCustomHeader } from './CashFlowCustomHeader'
import { CashFlow } from '../../../core/_models'
import { CashFlowTotalCell } from './CashFlowTotalCell'
import { CashFlowTagCell } from './CashFlowTagCell'
import { CashFlowDescriptionCell } from './CashFlowDescriptionCell'
import { CashFlowWeekCell } from './CashFlowWeekCell'
import { CashFlowJournalTypeCell } from './CashFlowJournalTypeCell'

const cashFlowColumns: ReadonlyArray<Column<CashFlow>> = [
  {
    Header: (props) => <CashFlowCustomHeader tableProps={props} title='Description' className='min-w-125px' />,
    id: 'description',
    Cell: (props) => <CashFlowDescriptionCell cashFlow={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <CashFlowCustomHeader tableProps={props} title='CASH FLOW TAG' className='min-w-125px' />,
    id: 'tag',
    Cell: (props) => <CashFlowTagCell cashFlow={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <CashFlowCustomHeader tableProps={props} title='Journal Type' className='min-w-125px' />,
    id: 'journal_type',
    Cell: (props) => <CashFlowJournalTypeCell cashFlow={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <CashFlowCustomHeader tableProps={props} title='1' className='min-w-50px' />,
    id: 'week-1',
    Cell: (props) => <CashFlowWeekCell cashFlow={props.data[props.row.index]} weekNumber={1}/>
  },
  {
    Header: (props) => <CashFlowCustomHeader tableProps={props} title='2' className='min-w-50px' />,
    id: 'week-2',
    Cell: (props) => <CashFlowWeekCell cashFlow={props.data[props.row.index]} weekNumber={2}/>
  },
  {
    Header: (props) => <CashFlowCustomHeader tableProps={props} title='3' className='min-w-50px' />,
    id: 'week-3',
    Cell: (props) => <CashFlowWeekCell cashFlow={props.data[props.row.index]} weekNumber={3}/>
  },
  {
    Header: (props) => <CashFlowCustomHeader tableProps={props} title='4' className='min-w-50px' />,
    id: 'week-4',
    Cell: (props) => <CashFlowWeekCell cashFlow={props.data[props.row.index]} weekNumber={4}/>
  },
  {
    Header: (props) => <CashFlowCustomHeader tableProps={props} title='5' className='min-w-50px' />,
    id: 'week-5',
    Cell: (props) => <CashFlowWeekCell cashFlow={props.data[props.row.index]} weekNumber={5}/>
  },
  {
    Header: (props) => <CashFlowCustomHeader tableProps={props} title='Total' className='min-w-125px' />,
    id: 'total',
    Cell: (props) => <CashFlowTotalCell cashFlow={props.data[props.row.index]}/>
  },
]

export { cashFlowColumns }

