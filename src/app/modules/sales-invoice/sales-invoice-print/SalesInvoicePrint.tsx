import { DetailResponseProvider } from "../core/DetailResponseProvider"
import { SalesInvoiceForm } from "./components/SalesInvoiceForm"

const SalesInvoicePrint = () => {
    return (
      <>
        <SalesInvoiceForm />
      </>
    )
  }
  
  const SalesInvoicePrintWrapper = () => {
    return (
      <DetailResponseProvider>
        <SalesInvoicePrint />
      </DetailResponseProvider> 
    )
  }
  
  export default SalesInvoicePrintWrapper