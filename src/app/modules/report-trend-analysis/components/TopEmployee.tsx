/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react'
import { toAbsoluteUrl } from '../../../../_metronic/helpers'

const topTherapist = [
  {
    name: 'Anna Simon',
    outlet: 'Jakarta',
    sales: 50,
  },
  {
    name: 'Anna Simon',
    outlet: 'Jakarta',
    sales: 48,
  },
  {
    name: 'Anna Simon',
    outlet: 'Jakarta',
    sales: 23,
  },
  {
    name: 'Anna Simon',
    outlet: 'Jakarta',
    sales: 20,
  },
  {
    name: 'Anna Simon',
    outlet: 'Jakarta',
    sales: 15,
  },
]

type Props = {
  className: string
}

const TopEmployees: React.FC<Props> = ({className}) => {
  return (
    <div className={`card ${className}`}>
      {/* begin::Header */}
      <div className='card-header border-0 pt-5'>
        <h3 className='card-title align-items-start flex-column'>
          <span className='card-label fw-bold fs-3'>Top 5 Therapist</span>
        </h3>
        <div className='card-toolbar' data-kt-buttons='true'>
          <a
            className='btn btn-sm btn-color-muted btn-active btn-active-primary active px-4 me-1'
            id='kt_charts_widget_2_year_btn'
          >
            Transaction
          </a>

          <a
            className='btn btn-sm btn-color-muted btn-active btn-active-primary px-4 me-1'
            id='kt_charts_widget_2_month_btn'
          >
            Sales
          </a>
        </div>
      </div>
      {/* end::Header */}  

      {/* begin::Body */}
      <div className='card-body'>
        {/* begin::Table container */}
        <div className='table-responsive'>
          {/* begin::Table */}
          <table className='table table-row-dashed table-row-gray-300 align-middle gs-0 gy-4'>
            {/* begin::Table head */}
            <thead>
              <tr className='fw-bold text-muted'>
                <th className='min-w-120px'>No</th>
                <th className='min-w-150px'>Name</th>
                <th className='min-w-140px'>Outlet</th>
                <th className='min-w-120px'>Sales</th>
              </tr>
            </thead>
            {/* end::Table head */}
            {/* begin::Table body */}
            <tbody>
              {topTherapist.map((therapist, index) => (
                <tr key={index}>
                  <td>
                    <a href='#' className='text-dark fw-bold text-hover-primary d-block fs-6'>
                      {index + 1}
                    </a>
                  </td>
                  <td>
                    <div className='d-flex align-items-center'>
                      <div className='d-flex justify-content-start flex-column'>
                        <a href='#' className='text-dark fw-bold text-hover-primary fs-6'>
                          {therapist.name}
                        </a>
                      </div>
                    </div>
                  </td>
                  <td>
                    <a href='#' className='text-dark fw-bold text-hover-primary d-block fs-6'>
                      {therapist.outlet}
                    </a>
                  </td>
                  <td className='text-end'>
                    <div className='d-flex flex-column w-100 me-2'>
                      <div className='d-flex flex-stack mb-2'>
                        <span className='text-dark me-2 fs-7 fw-semibold'>{therapist.sales}</span>
                      </div>
                    </div>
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
      {/* end::Body */}
    </div>
  )
}

export {TopEmployees}
