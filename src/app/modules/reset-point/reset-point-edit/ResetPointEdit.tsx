import { ResetPointForm } from "./components/ResetPointForm"

const ResetPoint = () => {
    return (
      <>
        <ResetPointForm />
      </>
    )
  }
  
  const ResetPointWrapper = () => {
    return (
    //   <DetailResponseProvider>
        <ResetPoint />
    //  </DetailResponseProvider> 
    )
  }
  
  export default ResetPointWrapper