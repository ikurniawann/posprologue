import { capitalizeEachWord } from '@/app/utils'
import { FC } from 'react'
import { ClosingShiftHistory } from '../../core/_models'

type Props = {
  data: ClosingShiftHistory
}

const TypeCell: FC<Props> = ({data}) => {
  return (
    <div className='d-flex align-data-center'>
      {capitalizeEachWord(data?.booking_data?.type_order || 'Point of Sales')}
    </div>
  )
}

export { TypeCell }

