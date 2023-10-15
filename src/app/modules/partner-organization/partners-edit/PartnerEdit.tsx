import { ListViewProvider } from '../core/ListViewProvider'
import { QueryRequestProvider } from '../core/QueryRequestProvider'
import { QueryResponseProvider } from '../core/QueryResponseProvider'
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
