// @ts-nocheck
import { Column } from 'react-table'
import { TransactionItem } from '../../core/_models'
import { HistoryItemCustomHeader } from './HistoryItemCustomHeader'
import { TreatmentInfoCell } from './TreatmentInfoCell'
import { IntlProvider, FormattedNumber } from 'react-intl'

const transactionItemColumns: ReadonlyArray<Column<TransactionItem>> = [
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='No' className='min-w-50px' />
    ),
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>,
  },
  // {
  //   Header: (props) => (
  //     <HistoryItemCustomHeader tableProps={props} title='Profile Picture' className='min-w-125px' />
  //   ),
  //   id: 'url_image',
  //   Cell: ({...props}) => (
  //     <TreatmentInfoCell data={props.data[props.row.index].url_profile_picture} />
  //   ),
  // },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Treatment' className='min-w-125px' />
    ),
    id: 'treatment',
    Cell: ({ ...props }) => (
      <TreatmentInfoCell transactionItem={props.data[props.row.index]} />
    ),
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Variant' className='min-w-125px' />
    ),
    accessor: 'varian_name',
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Quantity' className='min-w-125px' />
    ),
    accessor: 'qty',
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Price' className='min-w-125px' />
    ),
    id: 'price',
    Cell: ({ ...props }) => (
      <IntlProvider locale='id'>
        Rp <FormattedNumber
          value={
            props.data[props.row.index]?.price || 0
          }
        />
      </IntlProvider>
    )
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Discount' className='min-w-125px' />
    ),
    id: 'discount',
    Cell: ({ ...props }) => (
      <IntlProvider locale='id'>
        Rp <FormattedNumber
          value={
            props.data[props.row.index]?.discount || 0
          }
        />
      </IntlProvider>
    )
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Sell Price' className='min-w-125px' />
    ),
    id: 'sell_price',
    Cell: ({ ...props }) => (
      <IntlProvider locale='id'>
        Rp <FormattedNumber
          value={
            props.data[props.row.index]?.sell_price || 0
          }
        />
      </IntlProvider>
    )
  },
  {
    Header: (props) => (
      <HistoryItemCustomHeader tableProps={props} title='Subtotal' className='min-w-125px' />
    ),
    id: 'subtotal',
    Cell: ({ ...props }) => (
      <IntlProvider locale='id'>
        Rp <FormattedNumber
          value={
            props.data[props.row.index]?.subtotal || 0
          }
        />
      </IntlProvider>
    )
  },
]

export { transactionItemColumns }
