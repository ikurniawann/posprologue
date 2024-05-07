import {capitalizeEachWord} from '@/app/utils'
import moment from 'moment'
import {FC} from 'react'
import {ContractEmployee} from '../../../core/_models'

type Props = {
  contract: ContractEmployee
}

const ContractInfoCell: FC<Props> = ({contract}) => {
  return (
    <div className='d-flex flex-column min-w-150px'>
      <span className='fw-bold'>{contract?.contract_type}</span>
      <span className='text-muted fst-italic'>Duration: {contract?.length_of_contract}</span>
      <span className='text-muted fst-italic'>Status: {capitalizeEachWord(contract?.status || '')}</span>
    </div>
  )
}

export {ContractInfoCell}
