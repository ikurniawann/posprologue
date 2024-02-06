import { BeginningBalanceProvider } from "../core/BeginningBalanceProvider"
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
      <BeginningBalanceProvider>
        <JournalEntry />
      </BeginningBalanceProvider> 
    )
  }
  
  export default JournalEntryWrapper