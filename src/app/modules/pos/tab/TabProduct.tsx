import { FC, useMemo } from 'react'
import { dummyProduct } from '../product-list/_dummy'
import { CustomGrid } from '../product-list/grid/columns/CustomGrid'
import { useQueryResponseData } from '../product-list/core/QueryResponseProvider'

type Props = {
    row: any,
    index: any,
}

const TabProduct: FC<Props> = ({ row, index }) => {

    const products = useQueryResponseData()
    const data = useMemo(() => products, [products])
    return <div className={`tab-pane fade show ${index === 0 ? 'active' : ''}`} id={row.id} >
        <div className='d-flex flex-wrap d-grid gap-5 gap-xxl-9'>
            {data.map((item, index) => (
                <CustomGrid key={item.id} index={index} row={item} />
            ))}
        </div>
    </div >
}


export { TabProduct }
