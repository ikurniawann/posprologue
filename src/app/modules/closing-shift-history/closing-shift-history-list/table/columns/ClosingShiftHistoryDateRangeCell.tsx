/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC} from 'react'
import {ShiftTransaction} from '../../core/_models'
import moment from 'moment'

type Props = {
  data: ShiftTransaction
}

const DATE_FORMAT = {
  ONLY_TIME: 'HH:mm',
  ONLY_DATE: 'DD MMMM yyyy',
}

const ClosingShiftHistoryDateRangeCell: FC<Props> = ({data}) => {
  return (
    <>
      <div className='d-flex flex-column min-w-125px'>
        <label className='text-nowrap text-success'>
          {moment(data?.start_date_transaction).format(DATE_FORMAT.ONLY_DATE)}{' '}
        </label>
        <label className='text-nowrap text-success'>
          <b>{moment(data?.start_date_transaction).format(DATE_FORMAT.ONLY_TIME)}</b>
        </label>
      </div>
    </>
  )
}

export {ClosingShiftHistoryDateRangeCell}
