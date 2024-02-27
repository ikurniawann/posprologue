// @ts-nocheck
import {Column} from 'react-table'
import {IOutlet, ReportByProduct} from '../../core/_models'
import {SalesByProductCustomHeader} from './SalesByProductCustomHeader'
import {formatRupiah} from '@/app/utils'
import {SalesByProductViewByHeader} from '@/app/modules/sales-by-product/sales-by-product-list/table/columns/SalesByProductViewByHeader'
import {SalesByProductViewByCell} from '@/app/modules/sales-by-product/sales-by-product-list/table/columns/SalesByProductViewByCell'

const reportProductColumn: ReadonlyArray<Column<ReportByProduct>> = [
  {
    Header: (props) => (
      <SalesByProductCustomHeader tableProps={props} title='No' className='min-w-50px' />
    ),
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>,
  },
  {
    Header: (props) => (
      <SalesByProductViewByHeader tableProps={props} title='Outlet' className='min-w-250px' />
    ),
    id: 'view_by',
    Cell: ({...props}) => <SalesByProductViewByCell viewBy={props.data[props.row.index].view_by} />,
  },
  {
    Header: (props) => (
      <SalesByProductCustomHeader tableProps={props} title='Date' className='min-w-150px' />
    ),
    accessor: 'transaction_date',
  },
  {
    Header: (props) => (
      <SalesByProductCustomHeader tableProps={props} title='Type' className='min-w-125px' />
    ),
    accessor: 'transaction_type',
  },
  {
    Header: (props) => (
      <SalesByProductCustomHeader
        tableProps={props}
        title='Product Variant'
        className='min-w-150px'
      />
    ),
    id: 'sku_product_name',
    Cell: ({...props}) => (
      <div className='d-flex flex-column'>
        <span>{props.data[props.row.index].sku_product_name}</span>
        <span className='text-muted'>{props.data[props.row.index].sku_variant_name}</span>
      </div>
    ),
  },
  {
    Header: (props) => (
      <SalesByProductCustomHeader tableProps={props} title='Category' className='min-w-125px' />
    ),
    accessor: 'sku_product_category_name',
  },
  // {
  //   Header: (props) => <SalesByProductCustomHeader tableProps={props} title='Collection' className='min-w-125px' />,
  //   accessor: 'collection',
  // },
  {
    Header: (props) => (
      <SalesByProductCustomHeader
        tableProps={props}
        title='Total Quantity'
        className='min-w-125px'
      />
    ),
    accessor: 'summary.total_qty',
  },
  {
    Header: (props) => (
      <SalesByProductCustomHeader
        tableProps={props}
        title='Gross Revenue'
        className='min-w-125px'
      />
    ),
    accessor: 'summary.total_gross_sales',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value)}</span>,
  },
  {
    Header: (props) => (
      <SalesByProductCustomHeader
        tableProps={props}
        title='Total Discount'
        className='min-w-125px'
      />
    ),
    accessor: 'summary.total_discount',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value)}</span>,
  },
  {
    Header: (props) => (
      <SalesByProductCustomHeader tableProps={props} title='Subtotal' className='min-w-125px' />
    ),
    accessor: 'summary.total_subtotal',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value)}</span>,
  },
  {
    Header: (props) => (
      <SalesByProductCustomHeader tableProps={props} title='COGS' className='min-w-125px' />
    ),
    accessor: 'summary.total_total_cogs',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value)}</span>,
  },
  {
    Header: (props) => (
      <SalesByProductCustomHeader tableProps={props} title='Gross Profit' className='min-w-125px' />
    ),
    accessor: 'summary.total_gross_profit',
    Cell: ({...props}) => <span>Rp. {formatRupiah(props.value)}</span>,
  },
]

export {reportProductColumn}
