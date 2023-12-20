import { BalanceSheetListFilter } from "./BalanceSheetListFilter"

const BalanceSheetListHeader = () => {
  return (
    <div className='card-header border-0 pt-6 justify-content-end'>
      <BalanceSheetListFilter />
    </div>
  )
}

export {BalanceSheetListHeader}
