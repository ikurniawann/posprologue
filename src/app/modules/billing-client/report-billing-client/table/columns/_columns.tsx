// @ts-nocheck
import {Column} from 'react-table'
import {formatIntl, formatRupiah} from '@/app/utils'
import {SalesByOutletCustomHeader} from './ReportBillingClientCustomHeader'
import {ReportBillingClientData, SalesByOutletData} from '../../../core/_models'
import clsx from 'clsx'

export const freezedTableReportSalesByOutlet = ['freezed']

const reportBillingClientColumn: ReadonlyArray<Column<SalesByOutletData>> = [
  {
    Header: (props) => (
      <th
        className='freeze-table d-flex flex-row bg-white gap-3'
        style={{
          width: '350px',
          boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
          border: 'none',
        }}
      >

      </th>
    ),
    id: 'freezed',
    Cell: (props) => (
      <div className='d-flex'>
        <div className='min-w-30px'>{props.row.index + 1}</div>
        <div className='min-w-200px d-flex flex-column'>
          <span>{props.row.original.outlet_name}</span>
          <span className='text-muted fst-italic'>{props.row.original.city}</span>
          <span className='text-muted fst-italic'>
            {props.row.original.region}, {props.row.original.area}
          </span>
        </div>
      </div>
    ),
  },
  {
    Header: (props) => (
      <th
        className='freeze-table d-flex flex-row bg-white gap-3'
        style={{
          width: '350px',
          boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
          border: 'none',
        }}
      >
        <div>No</div>
        <div className='min-w-200px'>Outlet</div>
      </th>
    ),
    id: 'non-freezed',
    Cell: (props) => (
      <div className='d-flex'>
        <div className='min-w-30px'>{props.row.index + 1}</div>
        <div className='min-w-200px d-flex flex-column'>
          <span>{props.row.original.outlet_name}</span>
          <span className='text-muted fst-italic'>{props.row.original.city}</span>
          <span className='text-muted fst-italic'>
            {props.row.original.region}, {props.row.original.area}
          </span>
        </div>
      </div>
    ),
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader
        tableProps={props}
        title='Total Transaction'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'total_transaction',
    Cell: (props) => {
      let color = 'text-danger'
      if (props.row.original.total_quantity > 0) {
        color = 'text-success'
      }
      return (
        <div className={clsx(color, 'fw-bold')}>
          {formatIntl({num: props.row.original.total_transaction, fraction: 0})}
        </div>
      )
    },
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader
        tableProps={props}
        title='Total Treatment (qty)'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'total_quantity',
    Cell: (props) => {
      return <div>{formatIntl({num: props.row.original.total_quantity, fraction: 0})}</div>
    },
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader
        tableProps={props}
        title='Target Treatment (Qty)'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'target_treatment',
    Cell: (props) => (
      <div>{formatIntl({num: props.row.original.target_treatment, fraction: 0})}</div>
    ),
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader tableProps={props} title='Gross Revenue' className='min-w-150px' />
    ),
    id: 'gross_revenue',
    Cell: (props) => (
      <div>{formatIntl({num: props.row.original.gross_revenue, showSign: true})}</div>
    ),
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader tableProps={props} title='COGS' className='min-w-150px' />
    ),
    id: 'cogs',
    Cell: (props) => <div>{formatIntl({num: props.row.original.cogs})}</div>,
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader
        tableProps={props}
        title='Gross Profit'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'gross_profit',
    Cell: (props) => (
      <div>{formatIntl({num: props.row.original.gross_profit, fraction: 2, showSign: true})}</div>
    ),
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader
        tableProps={props}
        title='Total Product Discount'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'total_product_discount',
    Cell: (props) => <div>{props.row.original.total_product_discount}</div>,
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader
        tableProps={props}
        title='Subtotal'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'subtotal',
    Cell: (props) => (
      <div>{formatIntl({num: props.row.original.subtotal, fraction: 2, showSign: true})}</div>
    ),
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader
        tableProps={props}
        title='Tax'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'tax',
    Cell: (props) => (
      <div>{formatIntl({num: props.row.original.tax, showSign: true, fraction: 2})}</div>
    ),
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader
        tableProps={props}
        title='Service Charge'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'service_charge',
    Cell: (props) => (
      <div>{formatIntl({num: props.row.original.service_charge, showSign: true, fraction: 2})}</div>
    ),
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader
        tableProps={props}
        title='Discount Transaction'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'discount_transaction',
    Cell: (props) => (
      <div>
        {formatIntl({num: props.row.original.discount_transaction, fraction: 2, showSign: true})}
      </div>
    ),
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader
        tableProps={props}
        title='Revenue Exclude Tax Services'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'revenue_exclude_tax_services',
    Cell: (props) => (
      <div>
        {formatIntl({
          num: props.row.original.revenue_exclude_tax_services,
          fraction: 2,
          showSign: true,
        })}
      </div>
    ),
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader
        tableProps={props}
        title='Rounding'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'rounding',
    Cell: (props) => <div>{props.row.original.rounding}</div>,
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader
        tableProps={props}
        title='Grand Total'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'grand_total',
    Cell: (props) => (
      <div>{formatIntl({num: props.row.original.grandtotal, showSign: true, fraction: 2})}</div>
    ),
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader
        tableProps={props}
        title='Target Revenue'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'target_revenue',
    Cell: (props) => (
      <div>{formatIntl({num: props.row.original.target_revenue, showSign: true, fraction: 2})}</div>
    ),
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader
        tableProps={props}
        title='Revenue Share to Outlet'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'revenue_share_to_outlet',
    Cell: (props) => (
      <div>
        {formatIntl({num: props.row.original.revenue_share_to_outlet, showSign: true, fraction: 2})}
      </div>
    ),
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader
        tableProps={props}
        title='Revenue Share to Hotel'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'revenue_share_to_hotel',
    Cell: (props) => (
      <div>
        {formatIntl({num: props.row.original.revenue_share_to_hotel, showSign: true, fraction: 2})}
      </div>
    ),
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader
        tableProps={props}
        title='Service Share to Outlet'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'service_share_to_outlet',
    Cell: (props) => (
      <div>
        {formatIntl({num: props.row.original.revenue_share_to_outlet, showSign: true, fraction: 2})}
      </div>
    ),
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader
        tableProps={props}
        title='Service Share to Hotel'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'service_share_to_hotel',
    Cell: (props) => (
      <div>
        {formatIntl({num: props.row.original.revenue_share_to_hotel, showSign: true, fraction: 2})}
      </div>
    ),
  },
]

const reportBillingClientOutletColumn: ReadonlyArray<Column<ListOutletData>> = [
  {
    Header: (props) => (
      <SalesByOutletCustomHeader tableProps={props} title='No' className='min-w-50px' />
    ),
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>,
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader
        tableProps={props}
        title='Outlet'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'outlet_name',
    Cell: (props) => {
      return (
        <div className={clsx('fw-bold')}>
          {props.row.original.outlet_name}
        </div>
      )
    },
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader
        tableProps={props}
        title='Transaction'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'count_transaction',
    Cell: (props) => {
      return (
        <div className={clsx('fw-bold')}>
          {props.row.original.count_transaction}
        </div>
      )
    },
  },
  {
    Header: (props) => (
      <SalesByOutletCustomHeader
        tableProps={props}
        title='Status'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'status',
    Cell: (props) => {
      let color = 'text-danger'
      if (props.row.original.count_transaction > 0) {
        color = 'text-success'
      } else {
        color = 'text-danger'
      }
      return (
        <div className={clsx(color, 'fw-bold')}>
          {props.row.original.count_transaction > 0 ? "Active" : "Not Active"}
        </div>
      )
    },
  },
]

export {reportBillingClientColumn, reportBillingClientOutletColumn}
