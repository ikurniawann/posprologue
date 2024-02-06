// @ts-nocheck
import { Column } from 'react-table'
import { RawMaterialStockOpnameDetailCustomHeader } from './RawMaterialStockOpnameDetailCustomHeader'
import { Product } from '../../core/_models'
import { RawMaterialStockOpnameDetailActionsCell } from './RawMaterialStockOpnameDetailActionsCell'
import { RawMaterialStockOpnameDetailActualStockCell } from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/table/columns/RawMaterialStockOpnameDetailActualStockCell'
import { RawMaterialStockOpnameDetailReasonCell } from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/table/columns/RawMaterialStockOpnameDetailReasonCell'

const rawMaterialStockOpnameDetailColumns: ReadonlyArray<Column<Product>> = [
  {
    Header: (props) => <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='No' className='pb-3' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    }
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Code' className='min-w-75px pb-3' />
    ),
    accessor: 'sku',
    width: 250,
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.sku}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Name' className='min-w-75px pb-3' />
    ),
    id: 'name',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.name}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Category' className='min-w-75px pb-3' />
    ),
    id: 'category_data',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.category_data?.name}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Stock System' className='min-w-30px pb-3' />
    ),
    id: 'current_stock',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.current_stock} ({parseInt(props.data[props.row.index]?.current_stock / props.data[props.row.index]?.conversion)}&nbsp;{props.data[props.row.index]?.large_unit_name})</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Actual Stock' className='min-w-100px pb-3' />
    ),
    id: 'stock',
    Cell: ({ ...props }) => <RawMaterialStockOpnameDetailActualStockCell tableProps={props} />,
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Reason' className='min-w-100px pb-3 ps-3' />
    ),
    id: 'reason',
    Cell: ({ ...props }) => (
      <RawMaterialStockOpnameDetailReasonCell tableProps={props} />
    ),
  },
]

const rawMaterialStockOpnameDetailEditColumns: ReadonlyArray<Column<Product>> = [
  {
    Header: (props) => <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='No' className='pb-3' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1}</label>
    }
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Code' className='min-w-75px pb-3' />
    ),
    accessor: 'sku',
    width: 250,
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.sku}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Name' className='min-w-75px pb-3' />
    ),
    id: 'name',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.raw_material_name}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Category' className='min-w-75px pb-3' />
    ),
    id: 'category_data',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.raw_category_name}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Stock System' className='min-w-30px pb-3' />
    ),
    id: 'current_stock',
    Cell: ({ ...props }) => {
      console.log(props.data[props.row.index]?.qty_before, props.data[props.row.index]?.unit_type_selected, props.data[props.row.index]?.unit_name_selected)
      return (
      <label>{props.data[props.row.index]?.qty_before} ({parseInt(props.data[props.row.index]?.qty_before / props.data[props.row.index]?.conversion)}&nbsp;{props.data[props.row.index]?.unit_wording})</label>
    )},
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Actual Stock' className='min-w-100px pb-3' />
    ),
    id: 'stock',
    Cell: ({ ...props }) => <RawMaterialStockOpnameDetailActualStockCell tableProps={props} />,
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Reason' className='min-w-100px pb-3 ps-3' />
    ),
    id: 'reason',
    Cell: ({ ...props }) => (
      <RawMaterialStockOpnameDetailReasonCell tableProps={props} />
    ),
  },
]

const rawMaterialStockOpnameConfirmationColumns: ReadonlyArray<Column<Product>> = [
  {
    Header: (props) => <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='No' className='pb-3' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Code' className='min-w-125px pb-3' />
    ),
    accessor: 'sku',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.sku}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Name' className='min-w-125px pb-3' />
    ),
    id: 'raw_material_name',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.raw_material_name}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Category' className='min-w-125px pb-3' />
    ),
    id: 'raw_material_category',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.raw_material_category}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Stock System' className='min-w-125px pb-3' />
    ),
    id: 'qty_before',
    Cell: ({ ...props }) => (
      <label>
        {props.data[props.row.index]?.qty_before}
      </label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Actual Stock' className='min-w-125px pb-3' />
    ),
    id: 'qty_after',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.qty_after}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Unit' className='min-w-125px pb-3' />
    ),
    id: 'unit_name',
    Cell: ({ ...props }) => (
      <label>
        {props.data[props.row.index]?.unit_name}
        {
          props.data[props.row.index]?.unit_type === "large" ? (
            <span>&nbsp;({props.data[props.row.index]?.conversion})</span>
          ) : ''
        }
      </label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Stock Conversion' className='min-w-200px pb-3' />
    ),
    id: 'qty_conversion',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.unit_type === "large" ? props.data[props.row.index]?.qty_conversion : "-"}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Qty Difference' className='min-w-125px pb-3' />
    ),
    id: 'qty_difference',
    Cell: ({...props}) => {
      let statusBadge
      switch (Math.sign(props.data[props.row.index]?.qty_difference)) {
        case -1:
          statusBadge = <span className='badge badge-danger'>{props.data[props.row.index]?.qty_difference.toString().replace("-", "")}</span>
          break
        case 1:
          statusBadge = <span className='badge badge-success'>{props.data[props.row.index]?.qty_difference}</span>
          break
        default:
          statusBadge = <span className='badge badge-secondary'>{props.data[props.row.index]?.qty_difference}</span>
          break
      }
      return statusBadge
    },
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Reason' className='min-w-125px pb-3 ps-3' />
    ),
    id: 'Reason',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.reason}</label>
    ),
  },
]

const rawMaterialStockOpnameViewColumns: ReadonlyArray<Column<Product>> = [
  {
    Header: (props) => <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='No' className='pb-3' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Code' className='min-w-125px pb-3' />
    ),
    accessor: 'sku',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.sku}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Name' className='min-w-125px pb-3' />
    ),
    id: 'raw_material_name',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.raw_material_name}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Category' className='min-w-125px pb-3' />
    ),
    id: 'raw_material_category',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.raw_material_category}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Stock System' className='min-w-125px pb-3' />
    ),
    id: 'qty_before',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.qty_before}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Actual Stock' className='min-w-125px pb-3' />
    ),
    id: 'qty_after',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.qty_after}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Unit' className='min-w-125px pb-3' />
    ),
    id: 'unit_name',
    Cell: ({ ...props }) => (
      <label>
        {props.data[props.row.index]?.unit_name_selected}
        {
          props.data[props.row.index]?.unit_type_selected === "large" ? (
            <span>&nbsp;({props.data[props.row.index]?.conversion})</span>
          ) : ''
        }
      </label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Stock Conversion' className='min-w-200px pb-3' />
    ),
    id: 'qty_conversion',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.unit_type_selected === "large" ? props.data[props.row.index]?.qty_after * props.data[props.row.index]?.conversion : "-"}</label>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Qty Difference' className='min-w-125px pb-3' />
    ),
    id: 'qty_difference',
    Cell: ({...props}) => {
      let statusBadge
      switch (Math.sign(props.data[props.row.index]?.qty_difference)) {
        case -1:
          statusBadge = <span className='badge badge-danger'>{props.data[props.row.index]?.qty_difference.toString().replace("-", "")}</span>
          break
        case 1:
          statusBadge = <span className='badge badge-success'>{props.data[props.row.index]?.qty_difference}</span>
          break
        default:
          statusBadge = <span className='badge badge-secondary'>{props.data[props.row.index]?.qty_difference}</span>
          break
      }
      return statusBadge
    },
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Reason' className='min-w-125px pb-3 ps-3' />
    ),
    id: 'Reason',
    Cell: ({ ...props }) => (
      <label>{props.data[props.row.index]?.reason}</label>
    ),
  },
]

export { rawMaterialStockOpnameDetailColumns, rawMaterialStockOpnameConfirmationColumns, rawMaterialStockOpnameDetailEditColumns, rawMaterialStockOpnameViewColumns }
