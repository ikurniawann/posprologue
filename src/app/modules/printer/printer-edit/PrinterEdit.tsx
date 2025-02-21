import { DetailResponseProvider } from '../core/DetailResponseProvider'
import { PrinterForm } from './components/PrinterForm'

const PrinterEdit = () => {
  return (
    <>
      <PrinterForm />
    </>
  )
}

const PrinterEditWrapper = () => {
  return (
    <DetailResponseProvider>
      <PrinterEdit />
    </DetailResponseProvider>
  )
}

export default PrinterEditWrapper
