/* eslint-disable jsx-a11y/anchor-is-valid */
import {useSwal} from '@/app/core/SwalProvider'
import {FC, useEffect} from 'react'
import {useQueryClient} from 'react-query'
import {Link} from 'react-router-dom'
import {MenuComponent} from '../../../../../../_metronic/assets/ts/components'
import {KTIcon} from '../../../../../../_metronic/helpers'
import {useQueryResponse} from '../../core/QueryResponseProvider'
import {List} from '@/app/modules/report-transaction/core/_models'
import moment from 'moment'
import {ShiftTransaction} from '../../core/_models'

type Props = {
  id: string
  list: ShiftTransaction
}

const ClosingShiftHistoryActionsCell: FC<Props> = ({id, list}) => {
  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const {swal} = useSwal()

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        {Boolean(list.end_date_transaction) && (
          <Link
            to={`/apps/closing-shift-history/detail/${id}/${moment(
              list?.start_date_transaction
            ).format('yyyy-MM-DD')}/${moment(list?.end_date_transaction).format('yyyy-MM-DD')}`}
            className='link-primary'
          >
            <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
              <KTIcon iconName='eye' className='fs-3 text-info' />
            </a>
          </Link>
        )}
      </div>
      {/* end::Menu */}
    </>
  )
}

export {ClosingShiftHistoryActionsCell}
