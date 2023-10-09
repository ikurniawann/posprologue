import clsx from 'clsx'
import moment from 'moment'
import {useEffect, useState} from 'react'
import {MenuComponent} from '../../../../../../_metronic/assets/ts/components'
import {KTIcon} from '../../../../../../_metronic/helpers'
import { initialFilterOutlet } from '../../../core/_models'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
import { useQueryResponse } from '../../../core/QueryResponseProvider'

const OutletListFilter = () => {
  const {updateState} = useQueryRequest()
  const {isLoading} = useQueryResponse()

  const [outletName, setOutletName] = useState<string>('')
  const [area, setArea] = useState<string>('')
  const [region, setRegion] = useState<string>('')
  const [city, setCity] = useState<string>('')
  
  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const resetData = () => {
    setOutletName('')
    setArea('')
    setRegion('')
    setCity('')
    updateState({
      filter: {...initialFilterOutlet.filter, name: outletName, set_name: Boolean(outletName)},
      ...updateState,
    })
  }

  const filterData = () => {
    updateState({
      filter: {...initialFilterOutlet.filter, name: outletName, set_name: Boolean(outletName), },
      ...updateState,
    })
  }

  return (
    <>
      {/* begin::Filter Button */}
      <button
        // disabled={isLoading}
        type='button'
        className='btn btn-light-primary'
        data-kt-menu-trigger='click'
        data-kt-menu-placement='bottom-end'
      >
        <KTIcon iconName='filter' className='fs-2' />
        Filter
      </button>
      {/* end::Filter Button */}
      {/* begin::SubMenu */}
      <div
        className='menu menu-sub menu-sub-dropdown w-300px w-md-325px scroll h-500px'
        data-kt-menu='true'
      >
        {/* begin::Header */}
        <div className='px-7 py-5'>
          <div className='fs-5 text-dark fw-bolder'>Advanced Filter</div>
        </div>
        {/* end::Header */}

        {/* begin::Separator */}
        <div className='separator border-gray-200'></div>
        {/* end::Separator */}

        {/* begin::Content */}
        <div className='px-7 py-5' data-kt-user-table-filter='form'>
          {/* begin::Input group */}
          <div className='mb-10'>
            <label className='form-label fs-6 fw-bold'>Outlet Name:</label>
            <input
              type='text'
              data-kt-user-table-filter='search'
              className='form-control form-control-solid'
              placeholder='Outlet Name'
              value={outletName}
              onChange={(e) => setOutletName(e.target.value)}
            />
          </div>
          {/* end::Input group */}
          {/* begin::Input group */}
          <div className='mb-10'>
            <label className='form-label fs-6 fw-bold'>Brand:</label>
            <input
              type='text'
              data-kt-user-table-filter='search'
              className='form-control form-control-solid'
              placeholder='Brand'
              // value={searchTerm}
              // onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          {/* end::Input group */}
          {/* begin::Input group */}
          <div className='mb-10'>
            <label className='form-label fs-6 fw-bold'>Sub Brand:</label>
            <input
              type='text'
              data-kt-user-table-filter='search'
              className='form-control form-control-solid'
              placeholder='Sub Brand'
              // value={searchTerm}
              // onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          {/* end::Input group */}
          {/* begin::Input group */}
          <div className='mb-10'>
            <label className='form-label fs-6 fw-bold'>Area:</label>
            <input
              type='number'
              data-kt-user-table-filter='search'
              className='form-control form-control-solid'
              placeholder='Area'
              value={area}
              onChange={(e) => setArea(e.target.value)}
            />
          </div>
          {/* end::Input group */}
          {/* begin::Input group */}
          <div className='mb-10'>
            <label className='form-label fs-6 fw-bold'>Region:</label>
            <input
              type='text'
              data-kt-user-table-filter='search'
              className='form-control form-control-solid'
              placeholder='Region'
              value={region}
              onChange={(e) => setRegion(e.target.value)}
            />
          </div>
          {/* end::Input group */}
          {/* begin::Input group */}
          <div className='mb-10'>
            <label className='form-label fs-6 fw-bold'>City:</label>
            <input
              type='text'
              data-kt-user-table-filter='search'
              className='form-control form-control-solid'
              placeholder='City'
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
          {/* end::Input group */}
          {/* begin::Actions */}
          <div className='d-flex justify-content-end'>
            <button
              type='button'
              disabled={isLoading}
              onClick={filterData}
              className='btn btn-light btn-active-light-primary fw-bold me-2 px-6'
              data-kt-menu-dismiss='true'
              data-kt-user-table-filter='reset'
            >
              Reset
            </button>
            <button
              disabled={isLoading}
              type='button'
              onClick={resetData}
              className='btn btn-primary fw-bold px-6'
              data-kt-menu-dismiss='true'
              data-kt-user-table-filter='filter'
            >
              Apply
            </button>
          </div>
          {/* end::Actions */}
        </div>
        {/* end::Content */}
      </div>
      {/* end::SubMenu */}
    </>
  )
}

export {OutletListFilter}
