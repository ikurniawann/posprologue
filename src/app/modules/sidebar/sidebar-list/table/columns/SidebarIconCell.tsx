import {KTIcon} from '@/_metronic/helpers'
import {FC} from 'react'
import {Sidebar} from '../../../core/_models'

type Props = {
  sidebar: Sidebar
}

const SidebarIconCell: FC<Props> = ({sidebar}) => {
  return (
    <div className='d-flex align-items-center min-w-75px'>
      <KTIcon iconName={sidebar?.icon || '-'} className='fs-1' />
    </div>
  )
}

export {SidebarIconCell}
