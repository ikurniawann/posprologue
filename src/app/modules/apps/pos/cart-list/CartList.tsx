import { useLayout } from '../../../../../_metronic/layout/core'
import { useLayoutEffect } from 'react'
import { CartTable } from './table/CartTable'
const CartList = () => {
  const { config, updateConfig } = useLayout()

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
  <CartList />
)

export { CartListWrapper }
