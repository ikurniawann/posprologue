// @ts-nocheck
import {Column} from 'react-table'
import {OutletContract} from '../../core/_models'
import {ExpiringContractCustomHeader} from './ExpiringContractCustomHeader'
import moment from 'moment'

const expiringContractColumns: ReadonlyArray<Column<OutletContract>> = [
  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='Outlet' className='min-w-125px' />
    ),
    id: 'name',
    Cell: (props) => (
      <div className='d-flex flex-column'>
        <label>{props.data[props.row.index].outlet_data.name}</label>

        <label className='text-muted fst-italic'>
          <span>{moment(props.data[props.row.index].start_date).format('DD MMMM yyyy')}</span> -{' '}
          <span>{moment(props.data[props.row.index].end_date).format('DD MMMM yyyy')}</span>
        </label>
      </div>
    ),
  },

  {
    Header: (props) => (
      <ExpiringContractCustomHeader tableProps={props} title='Expire In' className='min-w-125px' />
    ),
    id: 'length',
    Cell: (props) => {
      const startDate = new Date()
      const endDate = new Date(props.data[props.row.index].end_date)
      const timeDiff = Math.abs(endDate.getTime() - startDate.getTime())
      const dayDifference = Math.ceil(timeDiff / (1000 * 3600 * 24))
      return <label className='text-danger fw-bold'>{dayDifference} Hari</label>
    },
  },
]

export {expiringContractColumns}
