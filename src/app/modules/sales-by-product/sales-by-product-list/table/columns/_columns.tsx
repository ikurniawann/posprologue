// @ts-nocheck
import { Column } from 'react-table'
import { IOutlet } from '../../core/_models'
import { SalesByProductCustomHeader } from './SalesByProductCustomHeader'

const outletColumns: ReadonlyArray<Column<IOutlet>> = [
  {
    Header: (props) => <SalesByProductCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.data[props.row.index].id}</label>
  },
  {
    Header: (props) => <SalesByProductCustomHeader tableProps={props} title='Outlet' className='min-w-125px' />,
    id: 'outlet',
    Cell: (props) => (
      <label>
        <div
          className={`badge text-primary bg-light-primary`}>
          {props.data[props.row.index].outlet}
        </div>
      </label>
    )
  },
  {
    Header: (props) => <SalesByProductCustomHeader tableProps={props} title='Area' className='min-w-125px' />,
    accessor: 'area',
  },
  {
    Header: (props) => <SalesByProductCustomHeader tableProps={props} title='Region' className='min-w-125px' />,
    accessor: 'region',
  },
  {
    Header: (props) => <SalesByProductCustomHeader tableProps={props} title='City' className='min-w-125px' />,
    accessor: 'city',
  },
  {
    Header: (props) => <SalesByProductCustomHeader tableProps={props} title='Date' className='min-w-125px' />,
    accessor: 'date',
  },
  {
    Header: (props) => <SalesByProductCustomHeader tableProps={props} title='Type' className='min-w-125px' />,
    accessor: 'type',
  },
  {
    Header: (props) => <SalesByProductCustomHeader tableProps={props} title='Product Variant' className='min-w-125px' />,
    id: 'product_variant',
    Cell: ({ ...props }) => (
      <div
        className='d-flex flex-column'
        style={{ borderColor: '#ccc', borderWidth: '1px' }}
      >
        <span>{props.data[props.row.index].product_variant}</span>
        <span className='text-muted'>{props.data[props.row.index].duration}</span>
      </div>
    ),
  },
  {
    Header: (props) => <SalesByProductCustomHeader tableProps={props} title='Category' className='min-w-125px' />,
    accessor: 'category',
  },
  {
    Header: (props) => <SalesByProductCustomHeader tableProps={props} title='Collection' className='min-w-125px' />,
    accessor: 'collection',
  },
  {
    Header: (props) => <SalesByProductCustomHeader tableProps={props} title='Total Quantity' className='min-w-125px' />,
    accessor: 'total_qty',
  },
  {
    Header: (props) => <SalesByProductCustomHeader tableProps={props} title='Gross Sales' className='min-w-125px' />,
    accessor: 'gross_sales',
  },
  {
    Header: (props) => <SalesByProductCustomHeader tableProps={props} title='Total Discount' className='min-w-125px' />,
    accessor: 'total_discount',
  },
  {
    Header: (props) => <SalesByProductCustomHeader tableProps={props} title='Subtotal' className='min-w-125px' />,
    accessor: 'subtotal',
  },
  {
    Header: (props) => <SalesByProductCustomHeader tableProps={props} title='COGS' className='min-w-125px' />,
    accessor: 'cogs',
  },
  {
    Header: (props) => <SalesByProductCustomHeader tableProps={props} title='Gross Profit' className='min-w-125px' />,
    accessor: 'gross_profit',
  },
]

export { outletColumns }

