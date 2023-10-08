import {FC} from 'react'
import {ContractEmployee} from '../../../core/_models'

type Props = {
  contractEmployee: ContractEmployee
}

const OutletCell: FC<Props> = ({contractEmployee}) => {
  return <div className='d-flex align-items-center'>{contractEmployee?.outlet_data?.name || '-'}</div>
}

export {OutletCell}
