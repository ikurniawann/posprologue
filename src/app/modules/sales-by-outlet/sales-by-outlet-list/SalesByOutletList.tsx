import { KTCard } from '@/_metronic/helpers'
import React, { useEffect, useRef, useState } from 'react'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
import { QueryRequestProvider as QueryRequestBillingClientProvider, useQueryRequest } from '../../billing-client/core/QueryRequestProvider'
import { QueryResponseProvider as QueryResponseBillingClientProvider } from '../../billing-client/core/QueryResponseProvider'
import { SalesByOutletListHeader } from './components/header/SalesByOutletListHeader'
import { SalesByOutletTable } from './table/SalesByOutletTable'
import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { optionYearsNow } from '@/app/utils'
import { BillingClientExecutive } from '../../billing-client/report-billing-client/table/BIllingClientExecutive'
import { useLocation } from 'react-router-dom'

const SalesByOutletList = () => {
  const [selectedTabIndex, setSelectedTabIndex] = useState(0); // Initial selected tab
  const tabRef = useRef<HTMLAnchorElement>(null)
  const { updateState, state } = useQueryRequest()
  const handleTabClick = (index) => {
    setSelectedTabIndex(index);
  };
  const location = useLocation()

  const handleChangeYear = (e) => {
    updateState({
      param_set_years: e.length > 0 ? true : false,
      param_years: e.map((item: any) => item.value)
    })
  }

  useEffect(() => {
    if (location.search !== "") {
      setSelectedTabIndex(1)
      if (tabRef.current) {
        tabRef.current.click()
      }
    }
  }, [location.search])
  
  return (
    <>
      <KTCard className='py-4 shadow-wit-2 mb-10'>
        <div className="d-flex row">
          <div className="col-lg-3 d-flex align-items-center">
            {/*begin:::Tabs*/}
            <ul className='nav nav-custom nav-tabs nav-line-tabs nav-line-tabs-2x border-0 fs-4 fw-semibold mb-n2 ms-8'>
              {/*begin:::Tab item*/}
              <li className='nav-item'>
                <a
                  className={`nav-link text-active-primary pb-4 ${selectedTabIndex === 0 ? 'active' : ''}`}
                  data-bs-toggle='tab'
                  href='#kt_ecommerce_outlets'
                  onClick={() => handleTabClick(0)}
                >
                  See All Outlets
                </a>
              </li>
              {/*end:::Tab item*/}
              {/*begin:::Tab item*/}
              <li className='nav-item'>
                <a
                  className={`nav-link text-active-primary pb-4 ${selectedTabIndex === 1 ? 'active' : ''}`}
                  data-bs-toggle='tab'
                  href='#kt_ecommerce_executive'
                  onClick={() => handleTabClick(1)}
                  ref={tabRef}
                >
                  Executive
                </a>
              </li>
              {/*end:::Tab item*/}
            </ul>
            {/*end:::Tabs*/}
          </div>
          <div className="col-lg-9">
            {selectedTabIndex === 0 && ''}
            {selectedTabIndex === 1 &&
              <div className='d-flex justify-content-end px-4'>
                <DropdownSelect
                  options={optionYearsNow}
                  placeholder='Select Year'
                  value={state?.param_years && state?.param_years.length > 0 ? state.param_years?.map((item: any) => {return { label: item.toString(), value: item }}) : []}
                  onChange={handleChangeYear}
                  isClearable
                  isMulti
                />
              </div>}
          </div>
        </div>
      </KTCard>
      <div className='tab-content'>
        <div
          className='tab-pane fade show active'
          id='kt_ecommerce_outlets'
        >
          <KTCard className='shadow-wit-2'>
            <SalesByOutletListHeader />
            <SalesByOutletTable />
          </KTCard>
        </div>
        <div
          className='tab-pane fade'
          id='kt_ecommerce_executive'
        >
          <KTCard className='shadow-wit-2'>
            <BillingClientExecutive />
          </KTCard>
        </div>
      </div>
    </>
  )
}

const SalesByOutletListWrapper = () => {
  return (
    <>
      <QueryRequestProvider>
        <QueryRequestBillingClientProvider>
          <QueryResponseProvider>
            <QueryResponseBillingClientProvider>
              <SalesByOutletList />
            </QueryResponseBillingClientProvider>
          </QueryResponseProvider>
        </QueryRequestBillingClientProvider>
      </QueryRequestProvider>
    </>
  )
}

export { SalesByOutletListWrapper }
