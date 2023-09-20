import {useLayout} from '../../../../../_metronic/layout/core'
import {useLayoutEffect} from 'react'
import { CartTable } from './table/CartTable'
import { ListViewProvider } from '../../user-management/users-list/core/ListViewProvider'
import { QueryRequestProvider } from '../../user-management/users-list/core/QueryRequestProvider'
import { QueryResponseProvider } from '../../user-management/users-list/core/QueryResponseProvider'

const CartList = () => {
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
      <CartTable />
      {/* {cartValue !== undefined && <UserEditModal />} */}
    </>
  )
}

const CartListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <CartList />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export {CartListWrapper}
