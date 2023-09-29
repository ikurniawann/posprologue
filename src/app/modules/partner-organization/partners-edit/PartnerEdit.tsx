import { ListViewProvider } from '../partners-list/core/ListViewProvider'
import { QueryRequestProvider } from '../partners-list/core/QueryRequestProvider'
import { QueryResponseProvider } from '../partners-list/core/QueryResponseProvider'
import { PartnerEditBody } from './components/body/PartnerEditBody'
import { PartnerEditHeader } from './components/header/PartnerEditHeader'

const PartnerEdit = () => {
  return (
    <>
      <PartnerEditHeader />
      <PartnerEditBody id='1' isView={false} />
    </>
  )
}

const PartnerEditWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <PartnerEdit />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export { PartnerEditWrapper }
