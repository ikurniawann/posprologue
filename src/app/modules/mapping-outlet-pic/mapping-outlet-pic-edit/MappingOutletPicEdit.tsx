import { DetailResponseProvider } from "../core/DetailResponseProvider"
import { MappingOutletPicForm } from "./components/MappingOutletPicForm"

const MappingOutletPicEdit = () => {
    return (
      <>
        <MappingOutletPicForm />
      </>
    )
  }
  
  const MappingOutletPicEditWrapper = () => {
    return (
      <DetailResponseProvider>
        <MappingOutletPicEdit />
     </DetailResponseProvider> 
    )
  }
  
  export default MappingOutletPicEditWrapper