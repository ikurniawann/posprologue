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

const EndDateClosingShiftHistoryDateRangeCell: FC<Props> = ({data}) => {
  return data?.end_date_transaction ? (
    <>
      <div className='d-flex flex-column min-w-125px'>
        <label className='text-nowrap text-danger'>
          {moment(data?.end_date_transaction).format(DATE_FORMAT.ONLY_DATE)}{' '}
        </label>
        <label className='text-nowrap text-danger'>
          <b>{moment(data?.end_date_transaction).format(DATE_FORMAT.ONLY_TIME)}</b>
        </label>
      </div>
    </>
  ) : (
    <></>
  )
}

export {EndDateClosingShiftHistoryDateRangeCell}
