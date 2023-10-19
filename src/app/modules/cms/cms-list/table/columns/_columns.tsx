// @ts-nocheck
import { Column } from 'react-table'
import { CmsActionsCell } from './CmsActionsCell'
import { CmsCustomHeader } from './CmsCustomHeader'
import { Cms } from '../../../core/_models'
import { IndexCell } from './IndexCell'

const cmsColumns: ReadonlyArray<Column<Cms>> = [
  {
    Header: (props) => <CmsCustomHeader tableProps={props} title='No' className='min-w-50px' />,
    id: 'no',
    Cell: (props) => <IndexCell index={props.row.index + 1}/>
  },
  {
    Header: (props) => <CmsCustomHeader tableProps={props} title='Category' className='min-w-150px' />,
    id: 'category',
    Cell: (props) => 
    <label>{props.data[props.row.index].category_data?.map((item, index) => (
        <div
          key={index}
          className='badge text-primary bg-light-primary'
          style={{marginRight: 4}}>
          {item.category}
        </div>
      ))}
    </label>
  },
  {
    Header: (props) => <CmsCustomHeader tableProps={props} title='Title' className='min-w-125px' />,
    accessor: 'title',
  },
  {
    Header: (props) => <CmsCustomHeader tableProps={props} title='Tags' className='min-w-150px' />,
    id: 'tags',
    Cell: (props) => 
    <label>{props.data[props.row.index].tags_data?.map((item, index) => (
        <div
          key={index}
          className='badge text-info bg-light-info'
          style={{marginRight: 4}}>
          {item.category}
        </div>
      ))}
    </label>
  },
  {
    Header: (props) => <CmsCustomHeader tableProps={props} title='Status' className='min-w-50px' />,
    id: 'status_post',
    Cell: (props) => 
      <label>
          {props.data[props.row.index].status_post.slice(0, 1).toUpperCase() + props.data[props.row.index].status_post.slice(1, props.data[props.row.index].status_post.length)}
      </label>
  },
  {
    Header: (props) => (
      <CmsCustomHeader tableProps={props} title='Actions' className='text-end min-w-50px' />
    ),
    id: 'actions',
    Cell: ({ ...props }) => <CmsActionsCell id={props.data[props.row.index].guid} />,
  },
]

export { cmsColumns }

