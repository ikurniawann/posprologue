/* eslint-disable jsx-a11y/anchor-is-valid */
import clsx from 'clsx'
import React from 'react'
import { useProductTab } from '../core/TabProvider'

const OutletHeader: React.FC = () => {
  const {selectedTab, onChangeTab} = useProductTab()

  return (
    <div className='card mb-5 shadow-wit-2'>
      <div
        className={clsx('card-body pb-0 pt-0')}
      >
        <div className='d-flex overflow-auto h-55px'>
          <ul className='nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bolder flex-nowrap'>
            <li className='nav-item'>
              <button
                className={`nav-link text-active-primary me-6 ` + (selectedTab === 0 && 'active')}
                onClick={() => onChangeTab(0)}
              >
                General Information
              </button>
            </li>
            <li className='nav-item'>
              <button
                className={`nav-link text-active-primary me-6 ` + (selectedTab === 1 && 'active')}
                onClick={() => onChangeTab(1)}
              >
                Organization
              </button>
            </li>
            <li className='nav-item'>
              <button
                className={`nav-link text-active-primary me-6 ` + (selectedTab === 2 && 'active')}
                onClick={() => onChangeTab(2)}
              >
                Configuration
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export { OutletHeader }

