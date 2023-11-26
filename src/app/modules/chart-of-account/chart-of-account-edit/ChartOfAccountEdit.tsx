import { DetailResponseProvider } from '../core/DetailResponseProvider'
import ChartOfAccountForm from './components/ChartOfAccountForm'

const ChartOfAccountEdit = () => {
  return (
    <>
      <ChartOfAccountForm />
    </>
  )
}

const ChartOfAccountEditWrapper = () => {
  return (
    <DetailResponseProvider>
      <ChartOfAccountEdit />
    </DetailResponseProvider>
  )
}

export default ChartOfAccountEditWrapper
