import TransactionHistoryDetail from "./closing-shift-history-detail/ClosingShiftHistoryDetail"
import { DetailResponseProvider } from "./closing-shift-history-list/core/DetailResponseProvider"


const ClosingShiftDetail = () => {
  return (
    <>
      <TransactionHistoryDetail />
    </>
  )
}

const TransactionHistoryDetailWrapper = () => {
  return (
    <DetailResponseProvider>
      <ClosingShiftDetail />
    </DetailResponseProvider>
  )
}

export default TransactionHistoryDetailWrapper
