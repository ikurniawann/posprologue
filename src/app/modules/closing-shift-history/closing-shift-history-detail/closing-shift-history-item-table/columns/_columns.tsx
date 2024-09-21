// @ts-nocheck
import {CellProps, Column} from 'react-table'
import {HistoryItemCustomHeader} from './HistoryItemCustomHeader'
import {IntlProvider, FormattedNumber} from 'react-intl'
import moment from 'moment'
import {Product} from '../../../closing-shift-history-list/core/_models'

const transactionItemColumns: ReadonlyArray<Column<Product>> = [
  {
    Header: (props: CellProps<Product>) => (
      <HistoryItemCustomHeader tableProps={props} title='No' className='min-w-50px' />
    ),
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>,
  },
  {
    Header: (props: CellProps<Product>) => (
      <HistoryItemCustomHeader tableProps={props} title='Name' className='min-w-125px' />
    ),
    id: 'name',
    accessor: 'name',
  },
  {
    Header: (props: CellProps<Product>) => (
      <HistoryItemCustomHeader
        tableProps={props}
        title='Quantity'
        className='min-w-75px text-center'
      />
    ),
    id: 'qty',
    Cell: (props) => <span>{props.row.original?.qty || 0}</span>,
  },
  {
    Header: (props: CellProps<Product>) => (
      <HistoryItemCustomHeader
        tableProps={props}
        title='Grand Total'
        className='min-w-125px text-center'
      />
    ),
    id: 'sub_total',
    Cell: ({...props}) => (
      <span className='text-center'>
        <IntlProvider locale='id'>
          Rp <FormattedNumber value={props.row.original?.sub_total || 0} />
        </IntlProvider>
      </span>
    ),
  },
]

export {transactionItemColumns}
