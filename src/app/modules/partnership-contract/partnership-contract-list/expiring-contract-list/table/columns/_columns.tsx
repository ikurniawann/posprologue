// @ts-nocheck
import {Column} from 'react-table'
import {OutletContract} from '../../core/_models'
import {ExpiringContractCustomHeader} from './ExpiringContractCustomHeader'

const expiringContractColumns: ReadonlyArray<Column<OutletContract>> = [
  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='Outlet' className='min-w-125px' />
    ),
    id: 'name',
    Cell: (props) => <label>{props.data[props.row.index].outlet_data.name}</label>,
  },
  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='Start Date' className='min-w-125px' />
    ),
    accessor: 'start_date',
  },
  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='End Date' className='min-w-125px' />
    ),
    accessor: 'end_date',
  },
  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='Expire In' className='min-w-125px' />
    ),
    id: 'length',
    Cell: (props) => {
      const startDate = new Date(props.data[props.row.index].start_date)
      const endDate = new Date(props.data[props.row.index].end_date)
      const timeDiff = Math.abs(endDate.getTime() - startDate.getTime())
      const dayDifference = Math.ceil(timeDiff / (1000 * 3600 * 24))
      console.log("dayDifference")
      console.log(dayDifference)
      return <label>{dayDifference} Hari</label>
    },
  },
]

export {expiringContractColumns}
