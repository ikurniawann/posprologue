import { ProfitLossListFilter } from "./ProfitLossListFilter"

const ProfitLossListHeader = () => {
  return (
    <div className='card-header border-0 pt-6 justify-content-end'>
      <ProfitLossListFilter />
    </div>
  )
}

export {ProfitLossListHeader}
