/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC} from 'react'
import {ShiftTransaction} from '../../core/_models'

type Props = {
  data: ShiftTransaction
}

const ClosingShiftHistoryOutletCell: FC<Props> = ({data}) => {
  return (
    <>
      <label className='text-nowrap fw-bold'>{data?.created_by?.name || ''}</label>
      <label className='text-nowrap text-italic text-muted'>
        {data?.outlet?.outlet_name || ''}
      </label>
    </>
  )
}

export {ClosingShiftHistoryOutletCell}
