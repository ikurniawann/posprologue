import {FC} from 'react'
import {Sidebar} from '../../../core/_models'

type Props = {
  sidebar: Sidebar
}

const SidebarUrlPathCell: FC<Props> = ({sidebar}) => {
  return <div className='d-flex align-items-center min-w-200px'>{sidebar?.url_path || '-'}</div>
}

export {SidebarUrlPathCell}
