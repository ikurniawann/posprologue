// @ts-nocheck
import { Column } from 'react-table'
import { IPegawai } from '../../core/_models'
import { PegawaiActionCell } from './PegawaiActionsCell'
import { PegawaiCustomHeader } from './PegawaiCustomHeader'
import { PegawaiImageCell } from './PegawaiImageCell'

const pegawaiColumns: ReadonlyArray<Column<IPegawai>> = [
  {
    Header: (props) => <PegawaiCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <label>{props.data[props.row.index].id}</label>
  },
  {
    Header: (props) => <PegawaiCustomHeader tableProps={props} title='Profile Picture' className='min-w-125px' />,
    id: 'url_image',
    Cell: ({...props}) => <PegawaiImageCell data={props.data[props.row.index].url_image} />,
  },
  {
    Header: (props) => <PegawaiCustomHeader tableProps={props} title='Fullname' className='min-w-125px' />,
    accessor: 'fullname',
  },
  {
    Header: (props) => <PegawaiCustomHeader tableProps={props} title='Nickname' className='min-w-125px' />,
    accessor: 'nickname',
  },
  {
    Header: (props) => <PegawaiCustomHeader tableProps={props} title='Job Title' className='min-w-125px' />,
    accessor: 'job_title',
  },
  {
    Header: (props) => <PegawaiCustomHeader tableProps={props} title='Phone Number' className='min-w-125px' />,
    accessor: 'phone_number',
  },
  {
    Header: (props) => <PegawaiCustomHeader tableProps={props} title='Email' className='min-w-125px' />,
    accessor: 'email',
  },
  {
    Header: (props) => <PegawaiCustomHeader tableProps={props} title='Join Date' className='min-w-125px' />,
    accessor: 'join_date',
  },
  {
    Header: (props) => (
      <PegawaiCustomHeader tableProps={props} title='Actions' className='text-center min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <PegawaiActionCell id={props.data[props.row.index].id} />,
  },
]

export { pegawaiColumns }

