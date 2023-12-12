import clsx from 'clsx'
import {FC} from 'react'
import {Sidebar} from '../../../core/_models'
import parse from 'html-react-parser'

type Props = {
  sidebar: Sidebar
}

const SidebarNameCell: FC<Props> = ({sidebar}) => {
  return (
    <div
      className={clsx('d-flex align-items-center min-w-200px', {
        'fw-bold': sidebar?.level === 1,
      })}
      style={{
        paddingLeft: `calc(${sidebar.level} * 1rem)`,
      }}
    >
      {parse(sidebar?.text || '-')}
    </div>
  )
}

export {SidebarNameCell}
