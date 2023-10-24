import { JournalEntryForm } from "./components/JournalEntryForm"

const JournalEntry = () => {
    return (
      <>
        <JournalEntryForm />
      </>
    )
  }
  
  const JournalEntryWrapper = () => {
    return (
    //   <DetailResponseProvider>
        <JournalEntry />
    //  </DetailResponseProvider> 
    )
  }
  
  export default JournalEntryWrapper