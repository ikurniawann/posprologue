// @ts-nocheck
import { Column } from 'react-table'
import { FileDownloadCustomHeader } from './FileDownloadCustomHeader'
import { FileUpload } from '../../../../core/_models'
import moment from 'moment'
import { FileDownloadActionCell } from './FileDownloadActionsCell'

const fileDownloadColumns: ReadonlyArray<Column<FileUpload>> = [
  {
    Header: (props) => <FileDownloadCustomHeader tableProps={props} title='Name' className='min-w-125px' />,
    id: 'name',
    Cell: (props) => {
      if(!props.data[props.row.index]?.file_url){
        return <label/>
      }
      const parsedURL = props.data[props.row.index]?.file_url? new URL(props.data[props.row.index]?.file_url) : '';
      const filename = parsedURL.pathname.split('/').pop();
      return <label>{filename}</label>
    }
  },
  {
    Header: (props) => <FileDownloadCustomHeader tableProps={props} title='Actions' className='min-w-125px text-center' />,
    id: 'actions',
    Cell: (props) => <FileDownloadActionCell file_upload={props.data[props.row.index]}/>
  },
]

export { fileDownloadColumns }

