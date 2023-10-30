import {FC, useMemo} from 'react'
import {dummyProduct} from '../product-list/_dummy'
import {CustomGrid} from '../product-list/grid/columns/CustomGrid'
import {useQueryResponseData} from '../product-list/core/QueryResponseProvider'

const TabProduct: FC = () => {
  const products = useQueryResponseData()
  const data = useMemo(() => products, [products])
  console.log({product: data})
  return (
    <div className={`tab-pane fade show`}>
      <div className='row'>
        {data.map((item, index) => (
          <CustomGrid key={item.id} index={index} row={item} />
        ))}
      </div>
    </div>
  )
}

export {TabProduct}
