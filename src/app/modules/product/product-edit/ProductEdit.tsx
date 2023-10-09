import {useQuery} from 'react-query'
import {useParams} from 'react-router-dom'
import {isNotEmpty, QUERIES} from '../../../../_metronic/helpers'
import {DetailResponseProvider} from '../core/DetailResponseProvider'
import {ProductContent} from './components/ProductContent'
import {ProductHeader} from './components/ProductHeader'
import {TabProvider} from './core/TabProvider'

const ProductEdit = () => {
  const {id} = useParams()
  return (
    <>
      {id && <ProductHeader />}
      <ProductContent />
    </>
  )
}

const ProductEditWrapper = () => {
  return (
    <DetailResponseProvider>
      <TabProvider>
        <ProductEdit />
      </TabProvider>
    </DetailResponseProvider>
  )
}
export default ProductEditWrapper
