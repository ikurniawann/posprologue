// @ts-nocheck
import { Column } from 'react-table'
import { IOutlet } from '../../core/_models'
import { ExpiringContractActionsCell } from './ExpiringContractActionsCell'
import { ExpiringContractCustomHeader } from './ExpiringContractCustomHeader'

const expiringContractColumns: ReadonlyArray<Column<IOutlet>> = [
  {
    Header: (props) => <ExpiringContractCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index+1}</label>,
  },
  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='Brand' className='min-w-125px' />
    ),
    accessor: 'brand_name',
  },
  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='Sub Brand' className='min-w-125px' />
    ),
    accessor: 'sub_brand_name',
  },
  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='Area' className='min-w-125px' />
    ),
    id: 'area',
    Cell: (props) => <label>{props.data[props.row.index].region.area}</label>,
  },
  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='Region' className='min-w-125px' />
    ),
    id: 'region_name',
    Cell: (props) => <label>{props.data[props.row.index].region.region_name}</label>,
  },
  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='City' className='min-w-125px' />
    ),
    id: 'city_name',
    Cell: (props) => <label>{props.data[props.row.index].region.city_name}</label>,
  },
  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='Outlet Name' className='min-w-125px' />
    ),
    accessor: 'name',
  },
  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <ExpiringContractActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { expiringContractColumns }

