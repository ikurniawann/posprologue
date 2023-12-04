/* eslint-disable jsx-a11y/anchor-is-valid */
import clsx from 'clsx'
import {FC} from 'react'
import {ContractEmployee} from '../../../core/_models'

type Props = {
  contractEmployee: ContractEmployee
}

const ContractEmployeeInfoCell: FC<Props> = ({contractEmployee}) => (
  <div className='d-flex align-items-center gap-5'>
    {/* begin:: Avatar */}
    <div className='symbol symbol-circle symbol-50px overflow-hidden me-3'>
      <a href='/apps/partner-organization/partners/partner-edit'>
        {contractEmployee?.employee_data?.url_profile_picture ? (
          <div className='symbol-label'>
            <img
              src={contractEmployee?.employee_data?.url_profile_picture}
              alt={contractEmployee?.employee_data?.fullname}
              className='w-100'
            />
          </div>
        ) : (
          <div
            className={clsx(
              'symbol-label fs-3'
              // `bg-light-${contractEmployee.initials?.state}`,
              // `text-${contractEmployee.initials?.state}`
            )}
          >
            {contractEmployee?.employee_data?.fullname}
          </div>
        )}
      </a>
    </div>
    <div className='d-flex flex-column'>
      <a
        href='/apps/partner-organization/partners/partner-edit'
        className='text-gray-800 text-hover-primary'
      >
        {contractEmployee.employee_data?.fullname}
      </a>
    </div>
  </div>
)

export {ContractEmployeeInfoCell}
