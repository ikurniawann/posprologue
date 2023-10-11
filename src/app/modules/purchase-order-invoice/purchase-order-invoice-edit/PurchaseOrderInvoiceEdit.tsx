import { PurchaseOrderInvoiceForm } from "./components/PurchaseOrderInvoiceForm"

const PurchaseOrderInvoiceEdit = () => {
    return (
      <>
        <PurchaseOrderInvoiceForm />
      </>
    )
  }
  
  const PurchaseOrderInvoiceEditWrapper = () => {
    return (
    //   <DetailResponseProvider>
        <PurchaseOrderInvoiceEdit />
    //  </DetailResponseProvider> 
    )
  }
  
  export default PurchaseOrderInvoiceEditWrapper