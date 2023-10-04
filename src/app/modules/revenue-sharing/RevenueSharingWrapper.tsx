import { useState } from "react"
import Overview from "./Overview"
import Select from 'react-select'
import { optionsBrand, optionsMonth, optionsOutlet, optionsSubBrand, optionsYear } from '../../utils'
import { PageLink, PageTitle } from "../../../_metronic/layout/core"
import { Detail } from "./Detail"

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

const RevenueSharingWrapper = () => {
  const [activeTab, setActiveTab] = useState<string>("overview")
  
  return (
    <>
      <PageTitle breadcrumbs={usersBreadcrumbs}>Dashboard Revenue Sharing</PageTitle>
      <div className="bg-white px-8">
        <ul className="nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bold">
          <li className="nav-item mt-2">
            <a onClick={() => setActiveTab("overview")} className={`cursor-pointer nav-link text-active-primary ms-0 me-10 py-5 ${activeTab === 'overview' ? "active" : ""}`}>
              Overview
            </a>
          </li>
          <li className="nav-item mt-2">
            <a onClick={() => setActiveTab("detail")} className={`cursor-pointer nav-link text-active-primary ms-0 me-10 py-5 ${activeTab === 'detail' ? "active" : ""}`}>
              Detail
            </a>
          </li>
        </ul>
      </div>

      <div className="bg-white p-8 border border-secondary rounded-4 mt-8 mb-8">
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

      {
        activeTab === "overview" ? (
          <Overview />
        ) : (
          <Detail />
        )
      }
    </>
  )
}

export default RevenueSharingWrapper