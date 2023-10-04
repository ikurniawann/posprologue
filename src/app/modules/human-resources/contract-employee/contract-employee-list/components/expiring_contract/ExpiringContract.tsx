/* eslint-disable jsx-a11y/anchor-is-valid */
import React from 'react'
import { KTIcon, toAbsoluteUrl } from '../../../../../../../_metronic/helpers'
import { Dropdown1 } from '../../../../../../../_metronic/partials'

type Props = {
  className?: string
}

const ExpiringContract: React.FC<Props> = ({ className }) => {
  return (
    <div className={`card ${className}`}>
      {/* begin::Header */}
      <div className='card-header border-0'>
        <h3 className='card-title fw-bold text-dark'>Expiring Contracts in 2 Months</h3>
      </div>
      {/* end::Header */}
      {/* begin::Body */}
      <div className='card-body pt-2'>
        {/* begin::Item */}
        <div className='d-flex align-items-center mb-7'>
          {/* begin::Avatar */}
          <div className='symbol symbol-50px me-5'>
            <img src={toAbsoluteUrl('/media/avatars/300-6.jpg')} className='' alt='' />
          </div>
          {/* end::Avatar */}
          {/* begin::Text */}
          <div className='d-flex align-items-center flex-wrap flex-grow-1 mt-n2 mt-lg-n1'>
            <div className='d-flex flex-column flex-grow-1 my-lg-0 my-2 pe-3'>
              <a href='#' className='text-dark fw-bold text-hover-primary fs-6'>
                Emma Smith
              </a>
              <span className='text-muted d-block fw-semibold'>
                Project Manager {' - '}
                <a href='#' className='text-gray-400 fw-bold fs-7'>
                  Dummy Outlet
                </a>
              </span>
              {/* <div className='flex-grow-1'>
            <a href='#' className='text-gray-800 text-hover-primary fw-bold fs-6'>
              Create FireStone Logo
            </a>
            <span className='text-muted fw-semibold d-block'>Due in 2 Days</span>
          </div> */}
            </div>
          </div>
          {/*begin::Info*/}
          <div className='text-end py-lg-0 py-2'>
            <span className='card-title fw-bold text-dark'>01-10-2023</span>
          </div>
          {/*end::Info*/}
          {/* end::Text */}
        </div>
        {/* end::Item */}
        {/* begin::Item */}
        <div className='d-flex align-items-center mb-7'>
          {/* begin::Avatar */}
          <div className='symbol symbol-50px me-5'>
            <img src={toAbsoluteUrl('/media/avatars/300-5.jpg')} className='' alt='' />
          </div>
          {/* end::Avatar */}
          {/* begin::Text */}
          <div className='d-flex align-items-center flex-wrap flex-grow-1 mt-n2 mt-lg-n1'>
            <div className='d-flex flex-column flex-grow-1 my-lg-0 my-2 pe-3'>
              <a href='#' className='text-dark fw-bold text-hover-primary fs-6'>
                Project Manager
              </a>
              <span className='text-muted d-block fw-semibold'>
                PHP, SQLite, Artisan CLI {' - '}
                <a href='#' className='text-gray-400 fw-bold fs-7'>
                  Dummy Outlet
                </a>
              </span>
            </div>
          </div>
          {/*begin::Info*/}
          <div className='text-end py-lg-0 py-2'>
            <span className='card-title fw-bold text-dark'>01-10-2023</span>
          </div>
          {/*end::Info*/}
          {/* end::Text */}
        </div>
        {/* end::Item */}
        {/* begin::Item */}
        <div className='d-flex align-items-center mb-7'>
          {/* begin::Avatar */}
          <div className='symbol symbol-50px me-5'>
            <img src={toAbsoluteUrl('/media/avatars/300-11.jpg')} className='' alt='' />
          </div>
          {/* end::Avatar */}
          {/* begin::Text */}
          <div className='d-flex align-items-center flex-wrap flex-grow-1 mt-n2 mt-lg-n1'>
            <div className='d-flex flex-column flex-grow-1 my-lg-0 my-2 pe-3'>
              <a href='#' className='text-dark fw-bold text-hover-primary fs-6'>
                Brian Cox
              </a>
              <span className='text-muted d-block fw-semibold'>
                PHP, SQLite, Artisan CLI {' - '}
                <a href='#' className='text-gray-400 fw-bold fs-7'>
                  Dummy Outlet
                </a>
              </span>
            </div>
          </div>
          {/*begin::Info*/}
          <div className='text-end py-lg-0 py-2'>
            <span className='card-title fw-bold text-dark'>01-10-2023</span>
          </div>
          {/*end::Info*/}
          {/* end::Text */}
        </div>
        {/* end::Item */}
        {/* begin::Item */}
        <div className='d-flex align-items-center mb-7'>
          {/* begin::Avatar */}
          <div className='symbol symbol-50px me-5'>
            <img src={toAbsoluteUrl('/media/avatars/300-9.jpg')} className='' alt='' />
          </div>
          {/* end::Avatar */}
          {/* begin::Text */}
          <div className='d-flex align-items-center flex-wrap flex-grow-1 mt-n2 mt-lg-n1'>
            <div className='d-flex flex-column flex-grow-1 my-lg-0 my-2 pe-3'>
              <a href='#' className='text-dark fw-bold text-hover-primary fs-6'>
                Francis Mitcham
              </a>
              <span className='text-muted d-block fw-semibold'>
                PHP, SQLite, Artisan CLI {' - '}
                <a href='#' className='text-gray-400 fw-bold fs-7'>
                  Dummy Outlet
                </a>
              </span>
            </div>
          </div>
          {/*begin::Info*/}
          <div className='text-end py-lg-0 py-2'>
            <span className='card-title fw-bold text-dark'>01-10-2023</span>
          </div>
          {/*end::Info*/}
          {/* end::Text */}
        </div>
        {/* end::Item */}
        {/* begin::Item */}
        <div className='d-flex align-items-center mb-7'>
          {/* begin::Avatar */}
          <div className='symbol symbol-50px me-5'>
            <img src={toAbsoluteUrl('/media/avatars/300-23.jpg')} className='' alt='' />
          </div>
          {/* end::Avatar */}
          {/* begin::Text */}
          <div className='d-flex align-items-center flex-wrap flex-grow-1 mt-n2 mt-lg-n1'>
            <div className='d-flex flex-column flex-grow-1 my-lg-0 my-2 pe-3'>
              <a href='#' className='text-dark fw-bold text-hover-primary fs-6'>
                Dan Wilson
              </a>
              <span className='text-muted d-block fw-semibold'>
                PHP, SQLite, Artisan CLI {' - '}
                <a href='#' className='text-gray-400 fw-bold fs-7'>
                  Dummy Outlet
                </a>
              </span>
            </div>
          </div>
          {/*begin::Info*/}
          <div className='text-end py-lg-0 py-2'>
            <span className='card-title fw-bold text-dark'>01-10-2023</span>
          </div>
          {/*end::Info*/}
          {/* end::Text */}
        </div>
        {/* end::Item */}
      </div>
      {/* end::Body */}
    </div>
  )
}

export { ExpiringContract }
