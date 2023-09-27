import { useLayoutEffect } from 'react'
import { useLayout } from '../../../../../_metronic/layout/core'
import { ListViewProvider, useListView } from '../partners-list/core/ListViewProvider'
import { QueryRequestProvider } from '../partners-list/core/QueryRequestProvider'
import { QueryResponseProvider } from '../partners-list/core/QueryResponseProvider'
import { PartnerEditBody } from './components/body/PartnerEditBody'
import { PartnerEditHeader } from './components/header/PartnerEditHeader'

const PartnerEdit = () => {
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
        <PartnerEditHeader />
        <PartnerEditBody />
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

