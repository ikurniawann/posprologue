import { FC } from 'react'
import { CreatedBy } from '../../../core/_models'

type Props = {
  data: CreatedBy
}

const TableOutletGroupTableCell: FC<Props> = ({data}) => {
  return (
    <div className='d-flex flex-column justify-content-center min-w-200px'>
      <span>{data?.name ?? '-'}</span>
    </div>
  )
}

export { TableOutletGroupTableCell }
