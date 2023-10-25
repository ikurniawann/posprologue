/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react'
import {KTIcon, toAbsoluteUrl} from '../../../../../_metronic/helpers'

type Props = {
  className: string
}

const TablesMonthly: React.FC<Props> = ({className}) => {
  return (
    <div className={`card ${className}`}>
      {/* begin::Header */}
      <div className='card-header border-0 pt-5'>
        <h3 className='card-title align-items-start flex-column'>
          <span className='card-label fw-bold fs-3 mb-1'>Attendance by Month</span>
          {/* <span className='text-muted mt-1 fw-semibold fs-7'>Over 500 new products</span> */}
        </h3>
        {/* <div className='card-toolbar'>
          <a href='#' className='btn btn-sm btn-light-primary'>
            <KTIcon iconName='plus' className='fs-2' />
            New Member
          </a>
        </div> */}
      </div>
      {/* end::Header */}
      {/* begin::Body */}
      <div className='card-body py-3'>
        {/* begin::Table container */}
        <div className='table-responsive'>
          {/* begin::Table */}
          <table className='table align-middle gs-0 gy-4 table-row-dashed dataTable no-footer'>
            {/* begin::Table head */}
            <thead>
              <tr className='fw-bold text-muted bg-light'>
                <th className='ps-4 min-w-50px rounded-start'>No</th>
                <th className='min-w-125px'>Date</th>
                <th className='min-w-250px'>Employee Name</th>
                <th className='min-w-125px'>Job Title</th>
                <th className='min-w-125px'>Job Level</th>
                <th className='min-w-125px'>Working Hour</th>
                <th className='min-w-125px'>Brand</th>
                <th className='min-w-125px'>Sub-Brand</th>
                <th className='min-w-125px'>Outlet</th>
              </tr>
            </thead>
            {/* end::Table head */}
            {/* begin::Table body */}
            <tbody className='text-dark mb-1 fs-6'>
              <tr>
                <td  className='ps-4 '>
                    <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                    1   
                    </div>
                    </div>
                </td>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                      Januari 2023
                    </div>
                  </div>
                </td>
                <td>
                  Yogie Nugroho
                </td>
                <td>
                  Manager
                </td>
                <td>
                  10
                </td>
                <td>
                  100 jam
                </td>
                <td>
                  Alaya
                </td>
                <td>
                    Alaya Spa
                </td>
                <td>
                    Hotel Padma Pasteur Bandung
                </td>
              </tr>
              <tr>
                <td className='ps-4 '>
                    <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                    2  
                    </div>
                    </div>
                </td>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                      Januari 2023
                    </div>
                  </div>
                </td>
                <td>
                  Yogie Nugroho
                </td>
                <td>
                  Manager
                </td>
                <td>
                  10
                </td>
                <td>
                  100 jam
                </td>
                <td>
                  Alaya
                </td>
                <td>
                    Alaya Spa
                </td>
                <td>
                    Hotel Padma Pasteur Bandung
                </td>
              </tr>
              <tr>
                <td  className='ps-4 '>
                    <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                    3  
                    </div>
                    </div>
                </td>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                      Februari 2023
                    </div>
                  </div>
                </td>
                <td>
                  Yogie Nugroho
                </td>
                <td>
                  Manager
                </td>
                <td>
                  10
                </td>
                <td>
                  100 jam
                </td>
                <td>
                  Alaya
                </td>
                <td>
                    Alaya Spa
                </td>
                <td>
                    Hotel Padma Pasteur Bandung
                </td>
              </tr>
              <tr>
                <td className='ps-4 '>
                    <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                    4   
                    </div>
                    </div>
                </td>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                      Maret 2023
                    </div>
                  </div>
                </td>
                <td>
                  Yogie Nugroho
                </td>
                <td>
                  Manager
                </td>
                <td>
                  10
                </td>
                <td>
                  100 jam
                </td>
                <td>
                  Alaya
                </td>
                <td>
                    Alaya Spa
                </td>
                <td>
                    Hotel Padma Pasteur Bandung
                </td>
              </tr>
              <tr>
                <td className='ps-4 '>
                    <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                    5   
                    </div>
                    </div>
                </td>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                      April 2023
                    </div>
                  </div>
                </td>
                <td>
                  Yogie Nugroho
                </td>
                <td>
                  Manager
                </td>
                <td>
                  10
                </td>
                <td>
                  100 jam
                </td>
                <td>
                  Alaya
                </td>
                <td>
                    Alaya Spa
                </td>
                <td>
                    Hotel Padma Pasteur Bandung
                </td>
              </tr>
              <tr>
                <td className='ps-4 '>
                    <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                    6   
                    </div>
                    </div>
                </td>
                <td>
                  <div className='d-flex align-items-center'>
                    <div className='d-flex justify-content-start flex-column'>
                      Mei 2023
                    </div>
                  </div>
                </td>
                <td>
                  Yogie Nugroho
                </td>
                <td>
                  Manager
                </td>
                <td>
                  10
                </td>
                <td>
                  100 jam
                </td>
                <td>
                  Alaya
                </td>
                <td>
                    Alaya Spa
                </td>
                <td>
                    Hotel Padma Pasteur Bandung
                </td>
              </tr>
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

export {TablesMonthly}
