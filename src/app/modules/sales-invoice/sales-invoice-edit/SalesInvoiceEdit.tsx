import { DetailResponseProvider } from "../core/DetailResponseProvider"
import { SalesInvoiceForm } from "./components/SalesInvoiceForm"

const SalesInvoiceEdit = () => {
    return (
      <>
        <SalesInvoiceForm />
      </>
    )
  }
  
  const SalesInvoiceEditWrapper = () => {
    return (
      <DetailResponseProvider>
        <SalesInvoiceEdit />
      </DetailResponseProvider> 
    )
  }
  
  export default SalesInvoiceEditWrapper