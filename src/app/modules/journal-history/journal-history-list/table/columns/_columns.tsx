// @ts-nocheck
import { Column } from 'react-table'
import { IOutlet } from '../../core/_models'
import { JournalHistoryDetailCell } from './JournalHistoryDetailCell'
import { JournalHistoryCustomHeader } from './JournalHistoryCustomHeader'

const outletColumns: ReadonlyArray<Column<IOutlet>> = [
  {
    Header: (props) => <JournalHistoryCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.data[props.row.index].id}</label>
  },
  {
    Header: (props) => <JournalHistoryCustomHeader tableProps={props} title='Journal Number' className='min-w-125px' />,
    accessor: 'brand',
  },
  {
    Header: (props) => <JournalHistoryCustomHeader tableProps={props} title='Outlet' className='min-w-125px' />,
    accessor: 'sub_brand',
  },
  {
    Header: (props) => <JournalHistoryCustomHeader tableProps={props} title='Category' className='min-w-125px' />,
    id: 'area',
    Cell: (props) => {

      const color =
        props.data[props.row.index].area === 'Journal Entry' ? 'primary' :
          props.data[props.row.index].area === 'Purchase Order (Raw Material)' ? 'info' :
            props.data[props.row.index].area === 'Purchase Order (Raw Material) Payment' ? 'info' : 'warning'

            console.log(color);
      return <label>
        <div 
          className={`badge text-${color} bg-light-${color}`}>
          {props.data[props.row.index].area}
        </div>
      </label>
    }
  },
  {
    Header: (props) => <JournalHistoryCustomHeader tableProps={props} title='' className='min-w-125px' />,
    id: 'outlet_name',
    Cell: (props) => <JournalHistoryDetailCell />
  },
  {
    Header: (props) => <JournalHistoryCustomHeader tableProps={props} title='Created By' className='min-w-125px' />,
    accessor: 'created_by',
  },
  {
    Header: (props) => <JournalHistoryCustomHeader tableProps={props} title='Created At' className='min-w-125px' />,
    accessor: 'created_at',
  },
  {
    Header: (props) => <JournalHistoryCustomHeader tableProps={props} title='Reference' className='min-w-125px' />,
    accessor: 'reference',
  },
  {
    Header: (props) => <JournalHistoryCustomHeader tableProps={props} title='Remarks' className='min-w-125px' />,
    accessor: 'remarks',
  },
]

export { outletColumns }

