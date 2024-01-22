// @ts-nocheck
import { Column } from 'react-table'
import { JournalHistoryDetailCell } from './JournalHistoryDetailCell'
import { JournalHistoryCustomHeader } from './JournalHistoryCustomHeader'
import { JournalHistory } from '../../../core/_models'
import { IndexCell } from './IndexCell'
import moment from 'moment'
import { JournalHistoryActionCell } from './JournalHistoryActionsCell' 

const journalHistoryColumns: ReadonlyArray<Column<JournalHistory>> = [
  {
    Header: (props) => <JournalHistoryCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <IndexCell index={props.row.index + 1} />,
  },
  {
    Header: (props) => <JournalHistoryCustomHeader tableProps={props} title='Journal Date' className='min-w-125px' />,
    id: 'journal_date',
    Cell: (props) => <label>{moment(props.data[props.row.index].journal_date).format('yyyy-MM-DD')}</label>
  },
  {
    Header: (props) => <JournalHistoryCustomHeader tableProps={props} title='Journal Number' className='min-w-125px' />,
    accessor: 'journal_number',
  },
  {
    Header: (props) => <JournalHistoryCustomHeader tableProps={props} title='Outlet' className='min-w-125px' />,
    accessor: 'outlet_name',
  },
  {
    Header: (props) => <JournalHistoryCustomHeader tableProps={props} title='Category' className='min-w-125px' />,
    id: 'journal_type',
    Cell: (props) => {

      const color =
        props.data[props.row.index].journal_type === 'Journal Entry' ? 'primary' :
          props.data[props.row.index].journal_type === 'Purchase Order (Raw Material)' ? 'info' :
            props.data[props.row.index].journal_type === 'Purchase Order (Raw Material) Payment' ? 'info' : 'warning'

      return <label>
        <div
          className={`badge text-primary bg-light-primary`}>
          {props.data[props.row.index].journal_type}
        </div>
      </label>
    }
  },
  {
    Header: (props) => <JournalHistoryCustomHeader tableProps={props} title='' className='min-w-125px' />,
    id: 'detail',
    Cell: (props) => <JournalHistoryDetailCell journalHistory={props.data[props.row.index]}/>
  },
  {
    Header: (props) => <JournalHistoryCustomHeader tableProps={props} title='Created By' className='min-w-125px' />,
    accessor: 'created_by',
  },
  {
    Header: (props) => <JournalHistoryCustomHeader tableProps={props} title='Created At' className='min-w-125px' />,
    id: 'created_at',
    Cell: (props) => <label>{moment(props.data[props.row.index].created_at).format('yyyy-MM-DD HH:mm')}</label>
  },
  {
    Header: (props) => <JournalHistoryCustomHeader tableProps={props} title='Reference' className='min-w-125px' />,
    accessor: 'document_reference',
  },
  {
    Header: (props) => <JournalHistoryCustomHeader tableProps={props} title='Remarks' className='min-w-125px' />,
    accessor: 'memo',
  }, 
  {
    Header: (props) => <JournalHistoryCustomHeader tableProps={props} title='Attachment' className='min-w-125px' />,
    id: 'attachment',
    Cell: (props) => <JournalHistoryActionCell journalHistory={props.data[props.row.index]}/>
  },
]

export { journalHistoryColumns }

