/* eslint-disable jsx-a11y/anchor-is-valid */
import React, {FC} from 'react'
import {toAbsoluteUrl} from '../../../../../_metronic/helpers'
import {QueryResponseProvider, useQueryResponseData} from './core/QueryResponseProvider'
import {ExpiringContractListPagination} from './components/pagination/ExpiringContractListPagination'
import {QueryRequestProvider} from '../core/QueryRequestProvider'
import moment from 'moment'

type Props = {
  className?: string
}

const ExpiringContractList: React.FC<Props> = ({className}) => {
  const contractEmployees = useQueryResponseData()

  return (
    <div className={`card h-100 shadow-wit-2 pb-3`}>
      {/* begin::Header */}
      <div className='card-header border-0'>
        <h3 className='card-title fw-bold text-dark'>Expiring Contracts in 2 Months</h3>
      </div>
      {/* end::Header */}
      {/* begin::Body */}
      <div className='card-body pt-2'>
        {/* begin::Item */}
        {contractEmployees.length > 0 ? (
          contractEmployees.map((row, index) => {
            return (
              <div key={index} className='d-flex align-items-center mb-7'>
                {/* begin::Avatar */}
                <div className='symbol symbol-50px me-5'>
                  <img src={row.employee_data?.url_profile_picture} className='' alt='' />
                </div>
                <div className='d-flex align-items-center flex-wrap flex-grow-1 mt-n2 mt-lg-n1'>
                  <div className='d-flex flex-column flex-grow-1 my-lg-0 my-2 pe-3'>
                    <a href='#' className='text-dark fw-bold text-hover-primary fs-6'>
                      {row.employee_data?.fullname}
                    </a>
                    <span className='text-muted d-block fw-semibold'>
                      <a href='#' className='text-gray-400 fw-bold fs-7'>
                        {row.outlet_data?.name} {' - '}
                      </a>
                      {row.department}
                    </span>
                  </div>
                </div>
                <div className='text-end py-lg-0 py-2'>
                  <span className='card-title fw-bold text-danger text-nowrap'>
                    {moment(row.end_of_contract).format('DD-MMM-yyyy')}
                  </span>
                </div>
              </div>
            )
          })
        ) : (
          <div className='d-flex text-center w-100 align-content-center justify-content-center'>
            No matching records found
          </div>
        )}
        {/* end::Item */}
      </div>
      {/* end::Body */}
      <ExpiringContractListPagination />
    </div>
  )
}

const ExpiringContractListWrapper: FC = () => {
  return (
    <QueryResponseProvider>
      <ExpiringContractList />
    </QueryResponseProvider>
  )
}

export default ExpiringContractListWrapper

// export { ExpiringContractList }
