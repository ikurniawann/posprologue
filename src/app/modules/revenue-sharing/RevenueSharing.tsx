import Select from 'react-select'
import { optionsBrand, optionsMonth, optionsOutlet, optionsSubBrand, optionsYear } from '../../utils'
import { InventoryAsset } from '../apps/dashboard/components/InventoryAsset'

const RevenueSharing = () => {
  return (
    <div>
      <div className="bg-white px-8">
        <ul className="nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bold">
          <li className="nav-item mt-2">
            <a className="nav-link text-active-primary ms-0 me-10 py-5 active" href="/metronic8/demo1/../demo1/account/overview.html">
              Overview
            </a>
          </li>
          <li className="nav-item mt-2">
            <a className="nav-link text-active-primary ms-0 me-10 py-5 " href="/apps/KPI/manager/detail">
              Detail
            </a>
          </li>
        </ul>
      </div>

      <div className="bg-white p-8 border border-secondary rounded-4 mt-8">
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

      <div className='mt-8'>
        <h4>Summary Information</h4>
        <div className='d-flex gap-3'>
          <div className='col-md-3'>
            <InventoryAsset
              className='card-xl mb-xl-8'
              // className='card-xl-stretch mb-xl-8'
              svgIcon='chart-simple'
              color='white'
              iconColor='primary'
              title='Rp 3.150.000.000'
              description='Inventory Asset'
            />
          </div>
          <div className='col-md-3'>
            <InventoryAsset
              className='card-xl mb-xl-8'
              // className='card-xl-stretch mb-xl-8'
              svgIcon='chart-simple'
              color='dark'
              iconColor='white'
              title='Rp 346.500.000'
              titleColor='white'
              descriptionColor='white'
              description='Inventory Asset'
            />
          </div>
          <div className='col-md-3'>
            <InventoryAsset
              className='card-xl mb-xl-8'
              // className='card-xl-stretch mb-xl-8'
              svgIcon='chart-simple'
              color='white'
              iconColor='primary'
              title='Rp500M'
              description='Inventory Asset'
            />
          </div>
          <div className='col-md-3'>
            <InventoryAsset
              className='card-xl mb-xl-8'
              // className='card-xl-stretch mb-xl-8'
              svgIcon='chart-simple'
              color='white'
              iconColor='primary'
              title='Rp500M'
              description='Inventory Asset'
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default RevenueSharing