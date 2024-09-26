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
      <label className='text-nowrap'>
        {moment(data?.start_date_transaction).format(DATE_FORMAT.ONLY_DATE)}{' '}
        <b className='text-success'>
          {moment(data?.start_date_transaction).format(DATE_FORMAT.ONLY_TIME)}
        </b>
      </label>
      {/* {Boolean(data?.end_date_transaction) && (
        <label className='text-nowrap'>
          {moment(data?.end_date_transaction).format(DATE_FORMAT.ONLY_DATE)}{' '}
          <b>{moment(data?.end_date_transaction).format(DATE_FORMAT.ONLY_TIME)}</b>
        </label>
      )} */}
    </>
  )
}

export {ClosingShiftHistoryDateRangeCell}
