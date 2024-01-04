import { StockCardListToolbar } from "./StockCardListToolbar"
import { StockCardSearchComponent } from "./StockCardSearchComponent"

const StockCardListHeader = () => {
  return (
    <div className='card-header border-0'>
            {/* <StockCardSearchComponent /> */}
            {/* begin::Card toolbar */}
            <div className='card-toolbar'>
              {/* begin::Group actions */}
              {/* {selected.length > 0 ? <TransactionHistoryListGrouping /> : <TransactionHistoryListToolbar />} */}
              {<StockCardListToolbar /> }
              {/* end::Group actions */}
              {/* begin::Add user */}
              {/* end::Add user */}
            </div>
            {/* end::Card toolbar */}
          </div>
  )
}

export {StockCardListHeader}
