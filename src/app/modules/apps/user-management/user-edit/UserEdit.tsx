import { useLayoutEffect } from 'react'
import { useLayout } from '../../../../../_metronic/layout/core'
import { ListViewProvider, useListView } from '../users-list/core/ListViewProvider'
import { QueryRequestProvider } from '../users-list/core/QueryRequestProvider'
import { QueryResponseProvider } from '../users-list/core/QueryResponseProvider'
import { UserEditBody } from './components/body/UserEditBody'
import { UserEditHeader } from './components/header/UserEditHeader'

const UserEdit = () => {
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
        <UserEditHeader />
        <UserEditBody />
    </>
  )
}

const UserEditWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <UserEdit />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export { UserEditWrapper }

