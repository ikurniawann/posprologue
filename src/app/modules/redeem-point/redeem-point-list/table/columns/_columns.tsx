// @ts-nocheck
import { Column } from 'react-table'
import { RedeemPointActionsCell } from './RedeemPointActionsCell'
import { RedeemPointCustomHeader } from './RedeemPointCustomHeader'
import { RedeemPointStatusCell } from './RedeemPointStatusCell'
import { RedeemPoint } from '../../../core/_models'
import { FormattedNumber, IntlProvider } from 'react-intl'

const redeemPointColumns: ReadonlyArray<Column<RedeemPoint>> = [
  {
    Header: (props) => <RedeemPointCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>
  },
  {
    Header: (props) => <RedeemPointCustomHeader tableProps={props} title='Type Rule' className='min-w-150px' />,
    accessor: 'type_rule',
  },
  {
    Header: (props) => <RedeemPointCustomHeader tableProps={props} title='Code Rule' className='min-w-125px' />,
    accessor: 'code_rule',
  },
  {
    Header: (props) => <RedeemPointCustomHeader tableProps={props} title='Name' className='min-w-150px' />,
    accessor: 'name',
  },
  {
    Header: (props) => <RedeemPointCustomHeader tableProps={props} title='Description' className='min-w-50px' />,
    id: 'description',
    accessor: 'description',
  },
  {
    Header: (props) => <RedeemPointCustomHeader tableProps={props} title='Exchange Type' className='min-w-50px' />,
    id: 'type',
    accessor: 'type_rule',
  },
  {
    Header: (props) => <RedeemPointCustomHeader tableProps={props} title='Exchange Point' className='min-w-50px' />,
    id: 'exchange_point',
    accessor: 'exchange_point',
  },
  {
    Header: (props) => <RedeemPointCustomHeader tableProps={props} title='Exchange Amount' className='min-w-50px' />,
    id: 'exchange_amount',
    Cell: ({ ...props }) =>
      <label>
        {<IntlProvider locale='id'>
          <FormattedNumber
            value={
              props.data[props.row.index].exchange_amount || 0
            }
          />
        </IntlProvider>}
      </label>,
  },
  {
    Header: (props) => <RedeemPointCustomHeader tableProps={props} title='Status' className='min-w-50px' />,
    id: 'status',
    Cell: ({...props}) => <RedeemPointStatusCell data={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <RedeemPointCustomHeader tableProps={props} title='Actions' className='text-end min-w-50px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <RedeemPointActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { redeemPointColumns }

