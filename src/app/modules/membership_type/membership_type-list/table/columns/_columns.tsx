// @ts-nocheck
import { Column } from 'react-table'
import { MembershipTypeActionsCell } from './MembershipTypeActionsCell'
import { MembershipTypeCustomHeader } from './MembershipTypeCustomHeader'
import { MembershipTypeImageCell } from './MembershipTypeImageCell'
import { MembershipType } from '../../../core/_models'
import moment from 'moment'
import { FormattedNumber, IntlProvider } from 'react-intl'

const membershipTypeColumns: ReadonlyArray<Column<MembershipType>> = [
  {
    Header: (props) => <MembershipTypeCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>
  },
  {
    Header: (props) => (
      <MembershipTypeCustomHeader tableProps={props} title='Image' className='min-w-125px' />
    ),
    id: 'url_image',
    Cell: ({ ...props }) => (
      <MembershipTypeImageCell data={props.data[props.row.index].image_url ?? ''} />
    ),
  },
  {
    Header: (props) => <MembershipTypeCustomHeader tableProps={props} title='Name' className='min-w-150px' />,
    accessor: 'name',
  },
  {
    Header: (props) => <MembershipTypeCustomHeader tableProps={props} title='Duration Type' className='min-w-50px' />,
    accessor: 'duration_type',
  },
  {
    Header: (props) => <MembershipTypeCustomHeader tableProps={props} title='Duration Value' className='min-w-50px' />,
    accessor: 'duration_value',
  },
  {
    Header: (props) => <MembershipTypeCustomHeader tableProps={props} title='Price' className='min-w-50px' />,
    id: 'price',
    Cell: ({ ...props }) =>
      <label>
        {<IntlProvider locale='id'>
          <FormattedNumber
            value={
              props.data[props.row.index].price || 0
            }
          />
        </IntlProvider>}
      </label>,
  },
  {
    Header: (props) => <MembershipTypeCustomHeader tableProps={props} title='Order' className='min-w-50px' />,
    accessor: 'order',
  },
  {
    Header: (props) => <MembershipTypeCustomHeader tableProps={props} title='Updated At' className='min-w-50px' />,
    id: 'updated_at',
    Cell: ({ ...props }) => <label>{props.data[props.row.index].updated_at ? moment(props.data[props.row.index].updated_at).format('yyyy-MM-DD HH:mm') : '-'}</label>,
  },
  {
    Header: (props) => <MembershipTypeCustomHeader tableProps={props} title='Updated By' className='min-w-50px' />,
    id: 'updated_by',
    Cell: ({ ...props }) => <label>{props.data[props.row.index].updated_by ?? '-'}</label>,
  },
  {
    Header: (props) => (
      <MembershipTypeCustomHeader tableProps={props} title='Actions' className='text-end min-w-50px' />
    ),
    id: 'actions',
    Cell: ({ ...props }) => <MembershipTypeActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { membershipTypeColumns }

