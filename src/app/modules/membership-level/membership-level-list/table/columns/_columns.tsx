// @ts-nocheck
import { Column } from 'react-table'
import { MembershipLevelActionsCell } from './MembershipLevelActionsCell'
import { MembershipLevelCustomHeader } from './MembershipLevelCustomHeader'
import { MembershipLevelImageCell } from './MembershipLevelImageCell'
import { MembershipLevel } from '../../../core/_models'
import moment from 'moment'
import { IndexCell } from './IndexCell'
import { FormattedNumber, IntlProvider } from 'react-intl'

const membershipLevelColumns: ReadonlyArray<Column<MembershipLevel>> = [
  {
    Header: (props) => <MembershipLevelCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <IndexCell index={props.row.index + 1} />,
  },
  {
    Header: (props) => (
      <MembershipLevelCustomHeader tableProps={props} title='Image' className='min-w-125px' />
    ),
    id: 'url_image',
    Cell: ({ ...props }) => (
      <MembershipLevelImageCell data={props.data[props.row.index].image_url ?? ''} />
    ),
  },
  {
    Header: (props) => <MembershipLevelCustomHeader tableProps={props} title='Name' className='min-w-150px' />,
    accessor: 'level_name',
  },
  {
    Header: (props) => <MembershipLevelCustomHeader tableProps={props} title='Target Transaksi' className='min-w-125px' />,
    id: 'target_transaksi',
    Cell: ({ ...props }) =>
      <label>
        {<IntlProvider locale='id'>
          <FormattedNumber
            value={
              props.data[props.row.index].target_amount || 0
            }
          />
        </IntlProvider>}
      </label>,
  },
  {
    Header: (props) => <MembershipLevelCustomHeader tableProps={props} title='Target Quantity' className='min-w-150px' />,
    id: 'target_qty',
    Cell: ({ ...props }) =>
      <label>
        {<IntlProvider locale='id'>
          <FormattedNumber
            value={
              props.data[props.row.index].target_transaction || 0
            }
          />
        </IntlProvider>}
      </label>,
  },
  // {
  //   Header: (props) => <MembershipLevelCustomHeader tableProps={props} title='Created At' className='min-w-50px' />,
  //   id: 'created_at',
  //   Cell: ({ ...props }) => <label>{props.data[props.row.index].created_at ? moment(props.data[props.row.index].created_at).format('yyyy-MM-DD') : '-'}</label>,
  // },
  // {
  //   Header: (props) => <MembershipLevelCustomHeader tableProps={props} title='Created By' className='min-w-50px' />,
  //   id: 'created_by',
  //   Cell: ({ ...props }) => <label>{props.data[props.row.index].created_by ?? '-'}</label>,
  // },
  {
    Header: (props) => <MembershipLevelCustomHeader tableProps={props} title='Updated At' className='min-w-50px' />,
    id: 'updated_at',
    Cell: ({ ...props }) => <label>{props.data[props.row.index].updated_at ? moment(props.data[props.row.index].updated_at).format('yyyy-MM-DD') : '-'}</label>,
  },
  {
    Header: (props) => <MembershipLevelCustomHeader tableProps={props} title='Updated By' className='min-w-50px' />,
    id: 'updated_by',
    Cell: ({ ...props }) => <label>{props.data[props.row.index].updated_by ?? '-'}</label>,
  },
  {
    Header: (props) => (
      <MembershipLevelCustomHeader tableProps={props} title='Actions' className='text-end min-w-50px' />
    ),
    id: 'actions',
    Cell: ({ ...props }) => <MembershipLevelActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { membershipLevelColumns }

