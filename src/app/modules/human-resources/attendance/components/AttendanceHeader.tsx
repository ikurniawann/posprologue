/* eslint-disable jsx-a11y/anchor-is-valid */
import clsx from 'clsx'
import React from 'react'
import { useDailyQueryRequest } from '../core/DailyQueryRequestProvider'
import { useMonthlyQueryRequest } from '../core/QueryRequestProvider'
import { useAttendanceTab } from '../core/TabProvider'

const AttendanceHeader: React.FC = () => {
  const {selectedTab, onChangeTab} = useAttendanceTab()
  const {updateState} = useMonthlyQueryRequest()
  const {updateDailyState} = useDailyQueryRequest()

  return (
    <div className='card mb-5 shadow-wit-2'>
      <div className={clsx('card-body pb-0 pt-0')}>
        <div className='d-flex overflow-auto h-55px'>
          <ul className='nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bolder flex-nowrap'>
            <li className='nav-item'>
              <button
                className={`nav-link text-active-primary me-6 ` + (selectedTab === 0 && 'active')}
                onClick={() => {
                  updateDailyState({
                    page: 1,
                    ...updateDailyState,
                  })
                  onChangeTab(0)
                }}
              >
                Monthly
              </button>
            </li>
            <li className='nav-item'>
              <button
                className={`nav-link text-active-primary me-6 ` + (selectedTab === 1 && 'active')}
                onClick={() => {
                  updateState({
                    page: 1,
                    ...updateState,
                  })
                  onChangeTab(1)
                }}
              >
                Daily
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export { AttendanceHeader }

