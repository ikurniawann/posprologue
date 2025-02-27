import {FC} from 'react'
import {capitalizeFirst} from '@/app/utils'
import {TableGroup} from '../../../core/_models'

type Props = {
  data: TableGroup
}

const TableManagementGroupStatusCell: FC<Props> = ({data}) => {
  return (
    <div className='d-flex flex-column min-w-125px'>
      <span className='badge text-info bg-light-info'>{capitalizeFirst(data.status || '')}</span>
    </div>
  )
}

export {TableManagementGroupStatusCell}
