import {KTCard} from '@/_metronic/helpers'
import {QueryResponseProvider} from '../core/QueryResponseProvider'
import {SidebarHeader} from './components/header/SidebarHeader'
import {SidebarTable} from './table/SidebarTable'

const SidebarList = () => {
  return (
    <>
      <KTCard>
        <SidebarHeader />
        <SidebarTable />
      </KTCard>
    </>
  )
}

const SidebarListWrapper = () => {
  return (
    <>
      <QueryResponseProvider>
        <SidebarList />
      </QueryResponseProvider>
    </>
  )
}

export {SidebarListWrapper}
