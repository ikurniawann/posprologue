import {KTIcon} from '@/_metronic/helpers/components/KTIcon'
import moment from 'moment'
import {FC, useEffect, useMemo} from 'react'
import {useInView} from 'react-intersection-observer'
import {useAuth} from '../../auth'
import {BookingOrder} from '../../order-list/core/_models'
import {useUnassignedOrder} from '../core/UnAssignedOrderProvider'
import {OutletWithStatus} from '../core/_models'

type Props = {
  onSelectOrder: (order: BookingOrder) => void
  outlet?: OutletWithStatus | undefined
}

const UnAssignedOrder: FC<Props> = ({onSelectOrder, outlet}) => {
  const {ref, inView} = useInView()
  const {data, hasNextPage, fetchNextPage} = useUnassignedOrder()
  const {hasAccess} = useAuth()

  const orders = useMemo(() => data?.pages?.flatMap((x) => x.response?.data || []), [data])

  useEffect(() => {
    if (inView) {
      fetchNextPage()
    }
  }, [inView])

  return (
    <div className='card shadow-wit-2 h-100 p-4'>
      <div className='d-flex flex-row gap-3'>
        <h4>Unassigned Order</h4>
        {Boolean(data?.pages?.[0]?.response?.total_data) && (
          <span className='badge badge-circle badge-danger'>
            {data?.pages?.[0]?.response?.total_data || ''}
          </span>
        )}
      </div>
      <div className='d-flex flex-row align-items-center border mt-3 rounded'>
        <div className='d-flex align-items-center position-relative w-100'>
          <KTIcon iconName='magnifier' className='fs-3 position-absolute ms-3' />
          <input
            type='text'
            id='kt_filter_search'
            className='form-control form-control-white form-control-sm form-control-flush w-100 ps-10'
            placeholder='Search'
          />
        </div>
        <div>
          <button
            className='btn btn-icon'
            data-kt-menu-trigger='click'
            data-kt-menu-placement='bottom-end'
          >
            <KTIcon iconName='filter' className='fs-3 text-muted' />
          </button>
          <div className='menu menu-sub menu-sub-dropdown w-250px w-md-300px' data-kt-menu='true'>
            <div className='px-7 py-5'>
              <div className='fs-5 text-dark fw-bolder'>Filter Options</div>
            </div>
          </div>
        </div>
      </div>
      <div className='h-100 position-relative overflow-y-auto mt-3'>
        <div className='mh-100 w-100 position-absolute overflow-auto'>
          {orders?.map((x: BookingOrder) => {
            const rawStartTime = moment(x.booking_date)
            const startTime = rawStartTime.format('HH:mm')
            // const totalDuration = x.treatment.reduce(
            //   (partialSum, a) => partialSum + (a.duration || 0),
            //   0
            // )
            const endTime = rawStartTime.add(60, 'minutes').format('HH:mm')
            return (
              <div
                key={x.guid}
                className='d-flex flex-row justify-content-between align-items-center border-bottom py-3 pe-3'
              >
                <div className='d-flex flex-column'>
                  <span className='text-gray-400 fw-semibold mb-1'>
                    {moment(x.booking_date).format('DD MMMM yyyy')}
                  </span>
                  <h4 className='text-gray-800 fw-bold text-hover-primary mb-1'>
                    {startTime} - {endTime}
                  </h4>
                  <span>{x.type_facility === 'cabin' ? 'Cabin' : 'In Room'}</span>
                </div>
                <button
                  className='btn btn-secondary btn-sm'
                  style={{height: 'max-content'}}
                  onClick={() => {
                    // setSelectedOrder(x)
                    onSelectOrder(x)
                  }}
                >
                  {hasAccess?.is_update ? 'Assign' : 'View'}
                </button>
              </div>
            )
          })}
          {hasNextPage && (
            <div className='d-flex justify-content-center' ref={ref}>
              <div className='spinner-border' role='status'>
                <span className='visually-hidden'>Loading...</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default UnAssignedOrder
