import {ListViewProvider, useListView} from './core/ListViewProvider'
import {QueryRequestProvider} from './core/QueryRequestProvider'
import {QueryResponseProvider} from './core/QueryResponseProvider'
import {PartnersListHeader} from './components/header/PartnersListHeader'
import {PartnersTable} from './table/PartnersTable'
import {PartnerEditModal} from './partner-edit-modal/PartnerEditModal'
import {KTCard} from '../../../../../_metronic/helpers'
import {useLayout} from '../../../../../_metronic/layout/core'
import {useLayoutEffect} from 'react'

const PartnersList = () => {
  const {itemIdForUpdate} = useListView()
  const {config, updateConfig} = useLayout()

  useLayoutEffect(() => {
    updateConfig({
      ...config,
      app: {
        ...config.app,
        toolbar: {
          ...config.app?.toolbar,
          daterangepickerButton: false,
          filterButton: false,
          primaryButton: false,
        },
      },
    })
  }, [])

  return (
    <>
      <KTCard>
        <PartnersListHeader />
        <PartnersTable />
      </KTCard>
      {itemIdForUpdate !== undefined && <PartnerEditModal />}
    </>
  )
}

const PartnerListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <PartnersList />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export {PartnerListWrapper}
