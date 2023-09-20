import { useMemo } from 'react'
import { useTable, ColumnInstance, Row } from 'react-table'
import { usersColumns } from '../../../user-management/users-list/table/columns/_columns'
import { KTCardBody, toAbsoluteUrl } from '../../../../../../_metronic/helpers'
import { useQueryResponseData, useQueryResponseLoading } from '../../../user-management/users-list/core/QueryResponseProvider'
import { dummyCategoryProduct } from '../_dummy'
import { CustomRow } from '../../category-list/row/CustomRow'
import { TabProduct } from '../../tab/TabProduct'

const ProductGrid = () => {
    const users = useQueryResponseData()
    const isLoading = useQueryResponseLoading()
    const data = useMemo(() => users, [users])
    const columns = useMemo(() => usersColumns, [])
    const { getTableProps, getTableBodyProps, headers, rows, prepareRow } = useTable({
        columns,
        data,
    })

    return (
        <KTCardBody className='py-4'>
            <div className='card card-flush card-p-0 bg-transparent border-0'>
                <div className='card-body'>
                    <ul className='nav nav-pills d-flex justify-content-between nav-pills-custom gap-3 mb-6'>
                        {dummyCategoryProduct.map((item, index) => (
                            <CustomRow key={index} row={item} index={index} />
                        ))}
                    </ul>
                    <div className='tab-content'>
                    {dummyCategoryProduct.map((item, index) => (
                            <TabProduct key={index} row={item} index={index}/>
                        ))}
                        
                    </div>
                </div>
            </div>
            {/* <UsersListPagination /> */}
            {/* {isLoading && <UsersListLoading />} */}
        </KTCardBody>
    )
}

export { ProductGrid }
