import {Column} from 'react-table'
import {Sidebar} from '../../../core/_models'
import {SidebarActionsCell} from './SidebarActionsCell'
import {SidebarCustomHeader} from './SidebarCustomHeader'
import {SidebarIconCell} from './SidebarIconCell'
import {SidebarNameCell} from './SidebarNameCell'
import {SidebarUrlPathCell} from './SidebarUrlPathCell'

const sidebarColumns: ReadonlyArray<Column<Sidebar>> = [
  {
    Header: (props) => <SidebarCustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      //   return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
      return <label>{props.row.index + 1}</label>
    },
  },
  {
    Header: (props) => <SidebarCustomHeader tableProps={props} title='Text' />,
    id: 'text',
    Cell: (props) => {
      return <SidebarNameCell sidebar={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <SidebarCustomHeader tableProps={props} title='Icon' />,
    id: 'icon',
    Cell: (props) => {
      return <SidebarIconCell sidebar={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => <SidebarCustomHeader tableProps={props} title='URL Path' />,
    id: 'url_path',
    Cell: (props) => {
      return <SidebarUrlPathCell sidebar={props.data[props.row.index]} />
    },
  },
  {
    Header: (props) => (
      <SidebarCustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => <SidebarActionsCell id={props.data[props.row.index].id} />,
  },
]

export {sidebarColumns}
