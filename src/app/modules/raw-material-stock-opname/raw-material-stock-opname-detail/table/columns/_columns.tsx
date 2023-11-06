// @ts-nocheck
import { Column } from 'react-table'
import { RawMaterialStockOpnameDetailCustomHeader } from './RawMaterialStockOpnameDetailCustomHeader'
import { Product } from '../../core/_models'
import { RawMaterialStockOpnameDetailActionsCell } from './RawMaterialStockOpnameDetailActionsCell'

const rawMaterialStockOpnameDetailColumns: ReadonlyArray<Column<Product>> = [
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
    accessor: 'name',
    Cell: ({ ...props }) => (
      <span>SK-12345</span>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Name' className='min-w-125px pb-3' />
    ),
    id: 'category',
    Cell: ({ ...props }) => (
      <span>Body Glow</span>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Category' className='min-w-125px pb-3' />
    ),
    id: 'variant',
    Cell: ({ ...props }) => (
      <span>Skin Care</span>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Stock System' className='min-w-125px pb-3' />
    ),
    id: 'Sell Price',
    Cell: ({ ...props }) => (
      <span>5</span>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Actual Stock' className='min-w-125px pb-3' />
    ),
    id: 'Stock',
    Cell: ({ ...props }) => (
      <div class="input-group">
        <input type="text" class="form-control w-30px" placeholder="" aria-label="" aria-describedby="basic-addon2" />
        <div class="input-group-text" id="basic-addon2">
          <select className='me-5'>
            <option>small</option>
            <option>large</option>
          </select>
          unit
        </div>
      </div>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Reason' className='min-w-125px pb-3 ps-3' />
    ),
    id: 'Reason',
    Cell: ({ ...props }) => (
      <div class="input-group ms-3">
        <input type="text" class="form-control w-100px" placeholder="" aria-label="" aria-describedby="basic-addon2" />
      </div>
    ),
  },
  // {
  //   Header: (props) => (
  //     <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Action' className='w-125px pb-3' />
  //   ),
  //   id: 'Quantity',
  //   Cell: ({ ...props }) => (
  //     <RawMaterialStockOpnameDetailActionsCell id={props.data[props.row.index].guid} />
  //     // <div class="input-group">
  //     //   <input type="text" class="form-control" placeholder="" aria-label="" aria-describedby="basic-addon2" />
  //     //   <span class="input-group-text" id="basic-addon2">ml</span>
  //     // </div>
  //   ),
  // },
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
    accessor: 'name',
    Cell: ({ ...props }) => (
      <span>SK-12345</span>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Name' className='min-w-125px pb-3' />
    ),
    id: 'category',
    Cell: ({ ...props }) => (
      <span>Body Glow</span>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Category' className='min-w-125px pb-3' />
    ),
    id: 'variant',
    Cell: ({ ...props }) => (
      <span>Skin Care</span>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Stock System' className='min-w-125px pb-3' />
    ),
    id: 'Sell Price',
    Cell: ({ ...props }) => (
      <span>5</span>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Actual Stock' className='min-w-125px pb-3' />
    ),
    id: 'Stock',
    Cell: ({ ...props }) => (
      <span>7</span>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Qty Difference' className='min-w-125px pb-3' />
    ),
    id: 'QtyDifference',
    Cell: ({...props}) => {
      const status = 'increase'
      let statusBadge
      switch (status) {
        case 'decrease':
          statusBadge = <span className='badge badge-danger'>3</span>
          break
        case 'increase':
          statusBadge = <span className='badge badge-success'>2</span>
          break
        default:
          statusBadge = <span className='badge badge-secondary'>5</span>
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
      <span>Wasted 2</span>
      // <div class="input-group ms-3">
      //   <input type="text" class="form-control w-100px" placeholder="" aria-label="" aria-describedby="basic-addon2" />
      // </div>
    ),
  },
  // {
  //   Header: (props) => (
  //     <RawMaterialStockOpnameDetailCustomHeader tableProps={props} title='Action' className='w-125px pb-3' />
  //   ),
  //   id: 'Quantity',
  //   Cell: ({ ...props }) => (
  //     <RawMaterialStockOpnameDetailActionsCell id={props.data[props.row.index].guid} />
  //     // <div class="input-group">
  //     //   <input type="text" class="form-control" placeholder="" aria-label="" aria-describedby="basic-addon2" />
  //     //   <span class="input-group-text" id="basic-addon2">ml</span>
  //     // </div>
  //   ),
  // },
]

export { rawMaterialStockOpnameDetailColumns, rawMaterialStockOpnameConfirmationColumns }
