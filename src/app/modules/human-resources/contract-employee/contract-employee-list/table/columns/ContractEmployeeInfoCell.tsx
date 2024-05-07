/* eslint-disable jsx-a11y/anchor-is-valid */
import clsx from 'clsx'
import {FC} from 'react'
import {ContractEmployee} from '../../../core/_models'

type Props = {
  contractEmployee: ContractEmployee
}

const ContractEmployeeInfoCell: FC<Props> = ({contractEmployee}) => (
  <div className='d-flex align-items-center gap-5'>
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
