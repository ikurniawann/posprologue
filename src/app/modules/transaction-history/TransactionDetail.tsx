import TransactionHistoryDetail from "./transaction-history-detail/TransactionHistoryDetail"
import { DetailResponseProvider } from "./transaction-history-list/core/DetailResponseProvider"


const TransactionDetail = () => {
  return (
    <>
      <TransactionHistoryDetail />
    </>
  )
}

const TransactionHistoryDetailWrapper = () => {
  return (
    <DetailResponseProvider>
      <TransactionDetail />
    </DetailResponseProvider>
  )
}

export default TransactionHistoryDetailWrapper
