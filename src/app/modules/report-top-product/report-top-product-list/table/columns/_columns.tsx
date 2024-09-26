// @ts-nocheck
import { Column } from 'react-table'
import { formatIntl, formatRupiah } from '@/app/utils'
import { ReportTopProductList } from '../../../core/_model'
import { ReportTopProductCustomHeader } from './ReportTopProductCustomHeader'


const reportTopProductColumn: ReadonlyArray<Column<ReportTopProductList>> = [
  {
    Header: (props) => <ReportTopProductCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index + 1}</label>
  },
  {
    Header: (props) => (
      <ReportTopProductCustomHeader
        tableProps={props}
        title='Product'
        className='min-w-150px text-nowrap'
      />
    ),
    accessor: 'product_name',
  },
  {
    Header: (props) => (
      <ReportTopProductCustomHeader
        tableProps={props}
        title='Modifier'
        className='min-w-150px text-nowrap'
      />
    ),
    accessor: 'modifier',
  },
  {
    Header: (props) => (
      <ReportTopProductCustomHeader
        tableProps={props}
        title='Total Quantity'
        className='min-w-150px text-nowrap'
      />
    ),
    accessor: 'total_qty',
  },
  // {
  //   Header: (props) => (
  //     <ReportTopProductCustomHeader
  //       tableProps={props}
  //       title='Total Discount'
  //       className='min-w-150px text-nowrap'
  //     />
  //   ),
  //   id: 'total_discount',
  //   Cell: (props) =>
  //     <label>
  //       {
  //         formatIntl({ num: props.data[props.row.index]?.total_discount, showSign: true, fraction: 2 })
  //       }
  //     </label>
  // },
  {
    Header: (props) => (
      <ReportTopProductCustomHeader
        tableProps={props}
        title='Subtotal'
        className='min-w-150px text-nowrap'
      />
    ),
    id: 'subtotal',
    Cell: (props) =>
      <label>
        {
          formatIntl({ num: (props.data[props.row.index]?.total_product + props.data[props.row.index]?.total_modifier), showSign: true, fraction: 2 })
        }
      </label>
  },
  {
    Header: (props) => (
      <ReportTopProductCustomHeader
        tableProps={props}
        title='%'
        className='min-w-150px text-nowrap'
      />
    ),
    id: '%',
    Cell: (props) =>
    {

      const percentage = (
        ((props.data[props.row.index]?.total_product || 0) + (props.data[props.row.index]?.total_modifier || 0)) /
        ((props.data[props.row.index]?.summary_total_product || 0) + (props.data[props.row.index]?.summary_total_modifier || 0))
      ) * 100;

      const formattedNumber = Number.isInteger(percentage) ? percentage : percentage.toFixed(2);

      return <label>
      {
        formattedNumber
      }%
    </label>
    }
  },
]

export { reportTopProductColumn }
