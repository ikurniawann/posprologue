import { DetailResponseProvider } from "../core/DetailResponseProvider"
import { ForecastTargetSalesForm } from "./components/ForecastTargetSalesForm"

const ForecastTargetSalesEdit = () => {
    return (
      <>
        <ForecastTargetSalesForm />
      </>
    )
  }
  
  const ForecastTargetSalesEditWrapper = () => {
    return (
      <DetailResponseProvider>
        <ForecastTargetSalesEdit />
     </DetailResponseProvider> 
    )
  }
  
  export default ForecastTargetSalesEditWrapper