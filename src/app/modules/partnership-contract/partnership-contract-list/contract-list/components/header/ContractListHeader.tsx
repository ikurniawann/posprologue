import {ContractListSearchComponent} from './ContractListSearchComponent'
import {ContractListToolbar} from './ContractListToolbar'

const ContractListHeader = () => {
  return (
    <div className='border-0 pt-6'>
      <h3 className='ps-9 pe-9 card-title fw-bold text-dark'>List of Partnership Contracts</h3>
      <div className='card-header'>
        <ContractListSearchComponent />
        <div className='card-toolbar'>
          <ContractListToolbar />
        </div>
      </div>
    </div>
  )
}

export {ContractListHeader}
