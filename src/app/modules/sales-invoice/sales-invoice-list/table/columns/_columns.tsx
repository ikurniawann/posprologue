// @ts-nocheck
import { Column } from 'react-table'
import { IndexCell } from './IndexCell'
import { SalesInvoice } from '../../../core/_models'
import { SalesInvoiceActionsCell } from './SalesInvoiceActionsCell'
import { SalesInvoiceCustomHeader } from './SalesInvoiceCustomHeader'
import { SalesInvoiceStatusCell } from './SalesInvoiceStatusCell'
import moment from 'moment'
import { FormattedNumber, IntlProvider } from 'react-intl'

const salesInvoiceColumns: ReadonlyArray<Column<SalesInvoice>> = [
  {
    Header: (props) => <SalesInvoiceCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <IndexCell index={props.row.index + 1} />,
  },
  {
    Header: (props) => <SalesInvoiceCustomHeader tableProps={props} title='Outlet' className='min-w-125px' />,
    id: 'outlet',
    Cell: (props) => <label>{props.data[props.row.index]?.outlet?.name}</label>
  },
  {
    Header: (props) => <SalesInvoiceCustomHeader tableProps={props} title='Invoice Number' className='min-w-125px' />,
    accessor: 'invoice_number',
  },
  {
    Header: (props) => <SalesInvoiceCustomHeader tableProps={props} title='Invoice Date' className='min-w-125px' />,
    id: 'invoice_date',
    Cell: (props) => <label>{moment(props.data[props.row.index].invoice_date).format('yyyy-MM-DD')}</label>
  },
  {
    Header: (props) => <SalesInvoiceCustomHeader tableProps={props} title='Due Date' className='min-w-125px' />,
    id: 'invoice_due_date',
    Cell: (props) => <label>{moment(props.data[props.row.index].invoice_due_date).format('yyyy-MM-DD')}</label>
  },
  {
    Header: (props) => <SalesInvoiceCustomHeader tableProps={props} title='Invoice Aging' className='min-w-125px' />,
    id: 'invoice_aging',
    Cell: (props) => {
      const status = props.data[props.row.index]?.status?.toLowerCase()
      let daysBetween = moment().diff(moment(props.data[props.row.index]?.invoice_date), 'days');

      if(status === 'payment completed'){
        daysBetween = moment(props.data[props.row.index]?.completed_at).diff(moment(props.data[props.row.index]?.invoice_date), 'days');
      }

      return <label>{status === 'draft' ||  status === 'deleted' ? '-' : (daysBetween + ' Day')}</label>
    }
  },
  {
    Header: (props) => <SalesInvoiceCustomHeader tableProps={props} title='Outstanding' className='min-w-125px' />,
    id: 'outstanding',
    Cell: ({ ...props }) => {
      return <IntlProvider locale='id'>
        <FormattedNumber
          value={
            props.data[props.row.index]?.outstanding || 0
          }
        />
      </IntlProvider>
    },
  },
  {
    Header: (props) => <SalesInvoiceCustomHeader tableProps={props} title='Total' className='min-w-125px' />,
    id: 'grand_total',
    Cell: ({ ...props }) => {
      return <IntlProvider locale='id'>
        <FormattedNumber
          value={
            props.data[props.row.index]?.grand_total || 0
          }
        />
      </IntlProvider>
    },
  },
  {
    Header: (props) => <SalesInvoiceCustomHeader tableProps={props} title='Status' className='min-w-125px' />,
    id: 'status',
    Cell: ({ ...props }) => <SalesInvoiceStatusCell two_steps={props.data[props.row.index].status?.charAt(0)?.toUpperCase() + props.data[props.row.index]?.status?.slice(1)} />,
  },
  {
    Header: (props) => (
      <SalesInvoiceCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({ ...props }) => <SalesInvoiceActionsCell id={props.data[props.row.index].id} salesInvoice={props.data[props.row.index]} />,
  },
]

export { salesInvoiceColumns }

