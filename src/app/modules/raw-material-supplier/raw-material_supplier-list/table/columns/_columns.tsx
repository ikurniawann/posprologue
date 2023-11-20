// @ts-nocheck
import { Column } from 'react-table'
import { RawMaterialSupplierActionsCell } from './RawMaterialSupplierActionsCell'
import { RawMaterialSupplierCustomHeader } from './RawMaterialSupplierCustomHeader'

const rawMaterialSupplierColumns: ReadonlyArray<Column<Product>> = [
  {
    Header: (props) => <RawMaterialSupplierCustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <RawMaterialSupplierCustomHeader
        tableProps={props}
        title='Supplier'
        className='min-w-125px'
      />
    ),
    accessor: 'name',
  },
  {
    Header: (props) => (
      <RawMaterialSupplierCustomHeader tableProps={props} title='Code' className='min-w-125px' />
    ),
    accessor: 'code_supplier',
  },
  {
    Header: (props) => (
      <RawMaterialSupplierCustomHeader tableProps={props} title='Address' className='min-w-125px' />
    ),
    accessor: 'address',
  },
  {
    Header: (props) => (
      <RawMaterialSupplierCustomHeader tableProps={props} title='Email' className='min-w-125px' />
    ),
    accessor: 'email',
  },
  {
    Header: (props) => (
      <RawMaterialSupplierCustomHeader
        tableProps={props}
        title='Phone Number'
        className='min-w-125px'
      />
    ),
    accessor: 'phone_number',
  },
  {
    Header: (props) => (
      <RawMaterialSupplierCustomHeader
        tableProps={props}
        title='Actions'
        className='text-end min-w-100px'
      />
    ),
    id: 'actions',
    Cell: ({...props}) => <RawMaterialSupplierActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { rawMaterialSupplierColumns }

