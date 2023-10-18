// @ts-nocheck
import { Column } from 'react-table'
import { OutletContract } from '../../core/_models'
import { ExpiringContractActionsCell } from './ExpiringContractActionsCell'
import { ExpiringContractCustomHeader } from './ExpiringContractCustomHeader'

const expiringContractColumns: ReadonlyArray<Column<OutletContract>> = [
  {
    Header: (props) => <ExpiringContractCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.row.index+1}</label>,
  },
  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='Brand' className='min-w-125px' />
    ),
    id: 'brand_name',
    Cell: (props) => <label>{props.data[props.row.index].outlet_data.brand_name}</label>,
  },
  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='Sub Brand' className='min-w-125px' />
    ),
    id: 'sub_brand_name',
    Cell: (props) => <label>{props.data[props.row.index].outlet_data.sub_brand_name}</label>,
  },
  // {
  //   Header: (props) => (
  //     <ExpiringContractCustomHeader tableProps={props} title='Area' className='min-w-125px' />
  //   ),
  //   id: 'area',
  //   Cell: (props) => <label>{props.data[props.row.index].outlet_data.area}</label>,
  // },
  // {
  //   Header: (props) => (
  //     <ExpiringContractCustomHeader tableProps={props} title='Region' className='min-w-125px' />
  //   ),
  //   id: 'region_name',
  //   Cell: (props) => <label>{props.data[props.row.index].outlet_data.region_name}</label>,
  // },
  // {
  //   Header: (props) => (
  //     <ExpiringContractCustomHeader tableProps={props} title='City' className='min-w-125px' />
  //   ),
  //   id: 'city_name',
  //   Cell: (props) => <label>{props.data[props.row.index].outlet_data.city_name}</label>,
  // },
  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='Outlet Name' className='min-w-125px' />
    ),
    id: 'name',
    Cell: (props) => <label>{props.data[props.row.index].outlet_data.name}</label>,
  },
  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='Length' className='min-w-125px' />
    ),
    accessor: 'length',
    // Cell: (props) => <label>{props.data[props.row.index].outlet_data.name}</label>,
  },
]

export { expiringContractColumns }

