import { StockCardListFilter } from "./StockCardListFilter"

const StockCardListHeader = () => {
  return (
    <div className='card-header border-0 pt-6 justify-content-end'>
      <StockCardListFilter />
    </div>
  )
}

export {StockCardListHeader}
