/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC, useState} from 'react'
import {PageLink, PageTitle} from '../../../_metronic/layout/core'
import { optionsBrand, optionsMonth, optionsOutlet, optionsSubBrand, optionsYear } from '../../utils'
import Select from 'react-select'
import RushHourOverview from './RushHourOverview'
import RushHourDetail from './RushHourDetail'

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

const RushHourPage: FC = () => {

  return (
    <>
      <PageTitle breadcrumbs={usersBreadcrumbs}>Report Rush Hour</PageTitle>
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
            <Select options={optionsMonth} placeholder="Select Month" />
          </div>
          <div className="me-4">
            <Select options={optionsYear} placeholder="Select Year" />
          </div>
          <div className="me-4">
            <button className='border border-primary py-1 px-6 bg-primary rounded-1 text-white'>Search</button>
          </div>
        </div>
      </div>
      <RushHourOverview />
      <RushHourDetail/>
    </>
  )
}

const RushHourWrapper: FC = () => {
  return (
    <>
      <PageTitle breadcrumbs={[]}>Rush Hour</PageTitle>
      <RushHourPage />
    </>
  )
}

export {RushHourWrapper}
