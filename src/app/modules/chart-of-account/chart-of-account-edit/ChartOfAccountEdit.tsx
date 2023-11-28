import { DetailResponseProvider } from '../core/DetailResponseProvider'
import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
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
      <QueryRequestProvider>
        <QueryResponseProvider>
          <ListViewProvider>
            <ChartOfAccountEdit />
          </ListViewProvider>
        </QueryResponseProvider>
      </QueryRequestProvider>
    </DetailResponseProvider>
  )
}

export default ChartOfAccountEditWrapper
