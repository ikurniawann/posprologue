/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react'
import {toAbsoluteUrl} from '../../../../../_metronic/helpers'

const inventories = [
  {
    name: 'Massage Oil',
    outlet: 2,
    hotel: 'Mercure Jakarta Simatupang'
  },
  {
    name: 'Face Massage Cream',
    outlet: 3,
    hotel: 'Ra Suite Simatupang'
  },
  {
    name: 'Candle',
    outlet: 3,
    hotel: 'Aston Simatupang'
  },
  {
    name: 'Hot Stone',
    outlet: 3,
    hotel: 'Mercure Jakarta Simatupang'
  },
  {
    name: 'Lavender Aromatherapy',
    outlet: 4,
    hotel: 'RA Premiere Simatupang'
  },
]

type Props = {
  className: string
}

const InventoryRestock: React.FC<Props> = ({className}) => {
  return (
    <div className={`card ${className}`}>
      {/* begin::Header */}
      <div className='card-header border-0 pt-5'>
        <h3 className='card-title align-items-start flex-column'>
          <span className='card-label fw-bold fs-3 mb-1'>Inventory Alert</span>
        </h3>
        <div
          className='card-toolbar'
          data-bs-toggle='tooltip'
          data-bs-placement='top'
          data-bs-trigger='hover'
          title='Click to add a user'
        ></div>
      </div>
      {/* end::Header */}
      {/* begin::Body */}
      <div className='card-body py-3'>
        {/* begin::Table container */}
        <div className='table-responsive'>
          {/* begin::Table */}
          <table className='table table-row-dashed table-row-gray-300 align-middle gs-0 gy-4'>
            {/* begin::Table head */}
            <thead>
              <tr className='fw-bold text-muted'>
                <th className='min-w-150px'>Name</th>
                <th className='min-w-140px'>Outlet</th>
                <th className='min-w-140px'>Stock</th>
              </tr>
            </thead>
            {/* end::Table head */}
            {/* begin::Table body */}
            <tbody className='text-dark'>
              {inventories.map((inv, index) => (
                <tr key={index}>
                  <td>
                    <div className='d-flex align-items-center'>
                      <div className='symbol symbol-45px me-5'>
                        <img src={toAbsoluteUrl('/media/logos/logo-square.png')} alt='' />
                      </div>
                      <div className='d-flex justify-content-start flex-column'>
                        <a href='#' className='text-dark fw-bold text-hover-primary fs-6'>
                          {inv.name}
                        </a>
                      </div>
                    </div>
                  </td>
                  <td>
                    {inv.hotel}
                  </td>
                  <td>
                    <a href='#' className='text-dark fw-bold text-hover-primary d-block fs-6'>
                      {inv.outlet}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
            {/* end::Table body */}
          </table>
          {/* end::Table */}
        </div>
        {/* end::Table container */}
      </div>
      {/* begin::Body */}
    </div>
  )
}

export {InventoryRestock}
