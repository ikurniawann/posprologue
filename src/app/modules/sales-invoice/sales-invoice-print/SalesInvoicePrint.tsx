import { DetailResponseProvider } from "../core/DetailResponseProvider"
import { SalesInvoicePrintProvider } from "../core/RequestProvider"
import { SalesInvoiceForm } from "./components/SalesInvoiceForm"
import { SalesInvoicePrintHeader } from "./components/SalesInvoicePrintHeader"

const SalesInvoicePrint = () => {
  return (
    <>
      <SalesInvoicePrintHeader />
      <SalesInvoiceForm />
    </>
  )
}

const SalesInvoicePrintWrapper = () => {
  return (
    <SalesInvoicePrintProvider>
      <DetailResponseProvider>
        <SalesInvoicePrint />
      </DetailResponseProvider>
    </SalesInvoicePrintProvider>
  )
}

export default SalesInvoicePrintWrapper