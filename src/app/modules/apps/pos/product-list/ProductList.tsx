import { ListViewProvider, useListView } from '../../user-management/users-list/core/ListViewProvider'
import { QueryRequestProvider, useQueryRequest } from '../../user-management/users-list/core/QueryRequestProvider'
import { QueryResponseProvider } from '../../user-management/users-list/core/QueryResponseProvider'
import { KTCard, toAbsoluteUrl } from '../../../../../_metronic/helpers'
import { useLayout } from '../../../../../_metronic/layout/core'
import { useLayoutEffect } from 'react'
import { UsersListHeader } from '../../user-management/users-list/components/header/UsersListHeader'
import { UsersTable } from '../../user-management/users-list/table/UsersTable'
import { UserEditModal } from '../../user-management/users-list/user-edit-modal/UserEditModal'
import { ProductGrid } from './grid/ProductGrid'
import { ProductListHeader } from './components/header/ProductListHeader'

const ProductList = () => {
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
            <KTCard>
                <ProductListHeader />
                <ProductGrid />
            </KTCard>
            {/* {itemIdForUpdate !== undefined && <UserEditModal />} */}
        </>
    )
}

const ProductListWrapper = () => (
    <QueryRequestProvider>
        <QueryResponseProvider>
            <ListViewProvider>
                <ProductList/>
            </ListViewProvider>
        </QueryResponseProvider>
    </QueryRequestProvider>
)

export { ProductListWrapper }
