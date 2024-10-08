// @ts-nocheck
import {CellProps, Column} from 'react-table'
import {RawMaterialStockOpnameDetailCustomHeader} from './RawMaterialStockOpnameDetailCustomHeader'
// import {Product} from '../../core/_models'
import {RawMaterialStockOpnameDetailActionsCell} from './RawMaterialStockOpnameDetailActionsCell'
import {RawMaterialStockOpnameDetailActualStockCell} from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/table/columns/RawMaterialStockOpnameDetailActualStockCell'
import {RawMaterialStockOpnameDetailReasonCell} from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/table/columns/RawMaterialStockOpnameDetailReasonCell'
import {RawMaterialStockOpname} from '../../../core/_models'
import {formatRupiah} from '@/app/utils'

const rawMaterialStockOpnameDetailColumns: ReadonlyArray<Column<RawMaterialStockOpname>> = [
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='No' className='pb-3' />
    ),
    id: 'no',
    Cell: ({...props}: CellProps<RawMaterialStockOpname>) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Name'
        className='min-w-75px pb-3'
      />
    ),
    id: 'name',
    Cell: ({...props}: CellProps<RawMaterialStockOpname>) => (
      <div className='d-flex flex-column'>
        <label>{props.data[props.row.index]?.name}</label>
        <label className='text-muted'>{props.data[props.row.index]?.category_data?.name}</label>
      </div>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Code'
        className='min-w-75px pb-3'
      />
    ),
    accessor: 'code',
    width: 250,
    Cell: ({...props}: CellProps<RawMaterialStockOpname>) => (
      <div className='d-flex flex-column'>
        <label>{props.data[props.row.index]?.sku}</label>
        {/* <label className='text-muted'>{props.data[props.row.index]?.barcode}</label> */}
      </div>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Stock System'
        className='min-w-30px pb-3'
      />
    ),
    id: 'current_stock',
    Cell: ({...props}: CellProps<RawMaterialStockOpname>) => {
      return (
        <div className='d-flex flex-column'>
          <label>
            {formatRupiah(props.data[props.row.index]?.current_stock)}&nbsp;
            {props.data[props.row.index]?.small_unit_name}
          </label>
          <label className='text-muted'>
            {parseInt(
              props.data[props.row.index]?.current_stock / props.data[props.row.index]?.conversion
            )}
            &nbsp;
            {props.data[props.row.index]?.large_unit_name}
          </label>
        </div>
      )
    },
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Actual Stock'
        className='min-w-100px pb-3'
      />
    ),
    id: 'stock',
    Cell: ({...props}: CellProps<RawMaterialStockOpname>) => (
      <RawMaterialStockOpnameDetailActualStockCell tableProps={props} />
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Reason'
        className='min-w-100px pb-3 ps-3'
      />
    ),
    id: 'reason',
    Cell: ({...props}: CellProps<RawMaterialStockOpname>) => (
      <RawMaterialStockOpnameDetailReasonCell tableProps={props} />
    ),
  },
]

const rawMaterialStockOpnameDetailEditColumns: ReadonlyArray<Column<Product>> = [
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='No' className='pb-3' />
    ),
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1}</label>
    },
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Name'
        className='min-w-75px pb-3'
      />
    ),
    id: 'name',
    Cell: ({...props}: CellProps<RawMaterialStockOpname>) => (
      <div className='d-flex flex-column'>
        <label>{props.data[props.row.index]?.raw_material_name}</label>
        <label className='text-muted'>{props.data[props.row.index]?.raw_category_name}</label>
      </div>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Code'
        className='min-w-75px pb-3'
      />
    ),
    accessor: 'code',
    width: 250,
    Cell: ({...props}: CellProps<RawMaterialStockOpname>) => (
      <div className='d-flex flex-column'>
        <label>{props.data[props.row.index]?.sku}</label>
        {/* <label className='text-muted'>{props.data[props.row.index]?.barcode}</label> */}
      </div>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Stock System'
        className='min-w-30px pb-3'
      />
    ),
    id: 'current_stock',
    Cell: ({...props}: CellProps<RawMaterialStockOpname>) => {
      const data = props.data[props.row.index]
      const small = data?.small_unit_name
      const large = data?.large_unit_name
      return (
        <div className='d-flex flex-column'>
          <label>
            {formatRupiah(data?.qty_before)}&nbsp;
            {small}
          </label>
          <label className='text-muted'>
            {parseInt(data?.qty_before / data?.conversion)}
            &nbsp;
            {large}
          </label>
        </div>
      )
    },
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Actual Stock'
        className='min-w-100px pb-3'
      />
    ),
    id: 'stock',
    Cell: ({...props}: CellProps<RawMaterialStockOpname>) => (
      <RawMaterialStockOpnameDetailActualStockCell tableProps={props} />
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Reason'
        className='min-w-100px pb-3 ps-3'
      />
    ),
    id: 'reason',
    Cell: ({...props}: CellProps<RawMaterialStockOpname>) => (
      <RawMaterialStockOpnameDetailReasonCell tableProps={props} />
    ),
  },
]

const rawMaterialStockOpnameConfirmationColumns: ReadonlyArray<Column<Product>> = [
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='No' className='pb-3' />
    ),
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Name'
        className='min-w-125px pb-3'
      />
    ),
    id: 'raw_material_name',
    Cell: ({...props}) => {
      return (
        <div className='d-flex flex-column'>
          <label>{props.data[props.row.index]?.raw_material_name}</label>
          <label className='text-muted'>{props.data[props.row.index]?.raw_material_category}</label>
        </div>
      )
    },
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Stock System'
        className='min-w-125px pb-3'
      />
    ),
    id: 'qty_before',
    Cell: ({...props}) => {
      console.log({props})
      return (
        <div className='d-flex flex-column'>
          <label>
            {formatRupiah(props.data[props.row.index]?.stock_system)}&nbsp;
            {props.data[props.row.index]?.small_unit_name}
          </label>
          <label className='text-muted'>
            {parseInt(
              props.data[props.row.index]?.stock_system / props.data[props.row.index]?.conversion
            )}
            &nbsp;
            {props.data[props.row.index]?.large_unit_name}
          </label>
        </div>
      )
    },
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Actual Stock'
        className='min-w-125px pb-3'
      />
    ),
    id: 'qty_after',
    Cell: ({...props}) => (
      <label>
        {formatRupiah(props.data[props.row.index]?.qty_after)}&nbsp;
        {props.data[props.row.index]?.unit_name}
      </label>
    ),
  },
  // {
  //   Header: (props) => (
  //     <RawMaterialStockOpnameDetailCustomHeader
  //       tableProps={props}
  //       title='Stock Conversion'
  //       className='min-w-200px pb-3'
  //     />
  //   ),
  //   id: 'qty_conversion',
  //   Cell: ({...props}) => (
  //     <label>
  //       {props.data[props.row.index]?.unit_type === 'large'
  //         ? props.data[props.row.index]?.qty_conversion
  //         : '-'}
  //     </label>
  //   ),
  // },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Qty Difference'
        className='min-w-125px pb-3'
      />
    ),
    id: 'qty_difference',
    Cell: ({...props}) => {
      let statusBadge
      switch (Math.sign(props.data[props.row.index]?.qty_difference)) {
        case -1:
          statusBadge = (
            <span className='badge badge-danger'>
              {formatRupiah(
                Number(props.data[props.row.index]?.qty_difference.toString().replace('-', ''))
              )}
              &nbsp;
              {props.data[props.row.index]?.unit_name}
            </span>
          )
          break
        case 1:
          statusBadge = (
            <span className='badge badge-success'>
              {formatRupiah(
                Number(props.data[props.row.index]?.qty_difference.toString().replace('-', ''))
              )}
              &nbsp;
              {props.data[props.row.index]?.unit_name}
            </span>
          )
          break
        default:
          statusBadge = (
            <span className='badge badge-secondary'>
              {formatRupiah(
                Number(props.data[props.row.index]?.qty_difference.toString().replace('-', ''))
              )}
              &nbsp;
              {props.data[props.row.index]?.small_unit_name}
            </span>
          )
          break
      }
      return statusBadge
    },
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Reason'
        className='min-w-125px pb-3 ps-3'
      />
    ),
    id: 'Reason',
    Cell: ({...props}) => <label>{props.data[props.row.index]?.reason}</label>,
  },
]

const rawMaterialStockOpnameViewColumns: ReadonlyArray<Column<Product>> = [
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='No' className='pb-3' />
    ),
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Name'
        className='min-w-125px pb-3'
      />
    ),
    id: 'raw_material_name',
    Cell: ({...props}) => (
      <div className='d-flex flex-column'>
        <label>{props.data[props.row.index]?.raw_material_name}</label>
        <label className='text-muted'>{props.data[props.row.index]?.raw_category_name}</label>
      </div>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Code'
        className='min-w-125px pb-3'
      />
    ),
    accessor: 'sku',
    Cell: ({...props}) => <label>{props.data[props.row.index]?.sku}</label>,
  },

  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Stock System'
        className='min-w-125px pb-3'
      />
    ),
    id: 'qty_before',
    Cell: ({...props}) => (
      <div className='d-flex flex-column'>
        <label>
          {formatRupiah(props.data[props.row.index]?.qty_before)}&nbsp;
          {props.data[props.row.index]?.unit_type_selected === 'large'
            ? props.data[props.row.index]?.unit_name
            : props.data[props.row.index]?.unit_name_selected}
        </label>
        <label className='text-muted'>
          {parseInt(
            props.data[props.row.index]?.qty_before / props.data[props.row.index]?.conversion
          )}
          &nbsp;
          {props.data[props.row.index]?.large_unit_name}
        </label>
      </div>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Actual Stock'
        className='min-w-125px pb-3'
      />
    ),
    id: 'qty_after',
    Cell: ({...props}) => (
      <label>
        {props.data[props.row.index]?.qty_after}&nbsp;
        {props.data[props.row.index]?.unit_name_selected}
      </label>
    ),
  },
  // {
  //   Header: (props) => (
  //     <RawMaterialStockOpnameDetailCustomHeader
  //       tableProps={props}
  //       title='Unit'
  //       className='min-w-125px pb-3'
  //     />
  //   ),
  //   id: 'unit_name',
  //   Cell: ({...props}) => (
  //     <label>
  //       {props.data[props.row.index]?.unit_name_selected}
  //       {props.data[props.row.index]?.unit_type_selected === 'large' ? (
  //         <span>&nbsp;({props.data[props.row.index]?.conversion})</span>
  //       ) : (
  //         ''
  //       )}
  //     </label>
  //   ),
  // },
  // {
  //   Header: (props) => (
  //     <RawMaterialStockOpnameDetailCustomHeader
  //       tableProps={props}
  //       title='Stock Conversion'
  //       className='min-w-200px pb-3'
  //     />
  //   ),
  //   id: 'qty_conversion',
  //   Cell: ({...props}) => (
  //     <label>
  //       {props.data[props.row.index]?.unit_type_selected === 'large'
  //         ? props.data[props.row.index]?.qty_after * props.data[props.row.index]?.conversion
  //         : '-'}
  //     </label>
  //   ),
  // },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Qty Difference'
        className='min-w-125px pb-3'
      />
    ),
    id: 'qty_difference',
    Cell: ({...props}) => {
      let statusBadge
      switch (Math.sign(props.data[props.row.index]?.qty_difference)) {
        case -1:
          statusBadge = (
            <span className='badge badge-danger'>
              {props.data[props.row.index]?.qty_difference.toString().replace('-', '')}&nbsp;
              {props.data[props.row.index]?.unit_name}
            </span>
          )
          break
        case 1:
          statusBadge = (
            <span className='badge badge-success'>
              {props.data[props.row.index]?.qty_difference}&nbsp;
              {props.data[props.row.index]?.unit_name}
            </span>
          )
          break
        default:
          statusBadge = (
            <span className='badge badge-secondary'>
              {props.data[props.row.index]?.qty_difference}&nbsp;
              {props.data[props.row.index]?.unit_name}
            </span>
          )
          break
      }
      return statusBadge
    },
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader
        tableProps={props}
        title='Reason'
        className='min-w-125px pb-3 ps-3'
      />
    ),
    id: 'Reason',
    Cell: ({...props}) => <label>{props.data[props.row.index]?.reason}</label>,
  },
]

export {
  rawMaterialStockOpnameDetailColumns,
  rawMaterialStockOpnameConfirmationColumns,
  rawMaterialStockOpnameDetailEditColumns,
  rawMaterialStockOpnameViewColumns,
}
