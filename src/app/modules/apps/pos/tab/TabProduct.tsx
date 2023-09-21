// @ts-nocheck
import { FC } from 'react'
import { dummyProduct } from '../product-list/_dummy'
import { CustomGrid } from '../product-list/grid/columns/CustomGrid'

type Props = {
    row: any,
    index: any,
}

const TabProduct: FC<Props> = ({ row, index }) => (
    <div className={`tab-pane fade show ${index === 0 ? 'active' : ''}`} id={row.id} >
        <div className='d-flex flex-wrap d-grid gap-5 gap-xxl-9'>
            {dummyProduct.filter((item: any) =>
                item.category_id.includes(row.id.toLowerCase())
            ).map((item, index) => (
                <CustomGrid key={index} index={index} row={item} />
            ))}
        </div>
    </div >
)

export { TabProduct }
