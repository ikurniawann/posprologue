/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC, useState} from 'react'
import {PageLink, PageTitle} from '../../../_metronic/layout/core'
import { optionsBrand, optionsMonth, optionsOutlet, optionsPeriod, optionsSubBrand, optionsYear } from '../../utils'
import Select from 'react-select'
import RushHourOverview from './TrendAnalysisOverview'

const usersBreadcrumbs: Array<PageLink> = [
  {
    title: 'Report',
    path: '',
    isSeparator: false,
    isActive: false,
  },
  {
    title: '',
    path: '',
    isSeparator: true,
    isActive: false,
  },
  {
    title: 'Sales',
    path: '',
    isSeparator: false,
    isActive: false,
  },
  {
    title: '',
    path: '',
    isSeparator: true,
    isActive: false,
  },
]

const TrendAnalysisPage: FC = () => {

  return (
    <>
      <PageTitle breadcrumbs={usersBreadcrumbs}>Trend Analysis</PageTitle>
      <div className="bg-white p-8 border border-secondary rounded-4 mb-8">
        <div className="d-flex align-items-center">
          <div>
            <div className='me-4 text-primary fs-3'>
              <span
                className='bi fs-3 bi-chevron-left'
              />
              Back
            </div>
          </div>
          <div className="me-4">
            <Select options={optionsBrand} placeholder="All Brand" />
          </div>
          <div className="me-4">
            <Select options={optionsSubBrand} placeholder="All Sub Brand" />
          </div>
          <div className="me-4">
            <Select options={optionsOutlet} placeholder="All Outlet" />
          </div>
          <div className="me-4">
            <Select options={optionsPeriod} placeholder="Select Period" />
          </div>
          <div className="me-4">
            <button className='border border-primary py-1 px-6 bg-primary rounded-1 text-white'>Search</button>
          </div>
        </div>
      </div>
      <RushHourOverview />
    </>
  )
}

const TrendAnalysisWrapper: FC = () => {
  return (
    <>
      <PageTitle breadcrumbs={[]}>Trend Analysis</PageTitle>
      <TrendAnalysisPage />
    </>
  )
}

export {TrendAnalysisWrapper}
