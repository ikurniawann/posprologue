/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC, useEffect} from 'react'
import {useMutation, useQueryClient} from 'react-query'
import {Link} from 'react-router-dom'
import {MenuComponent} from '@/_metronic/assets/ts/components'
import {ID, KTIcon, QUERIES} from '@/_metronic/helpers'
import {useListView} from '../../../core/ListViewProvider'
import {useQueryResponse} from '../../../core/QueryResponseProvider'
import {useSwal} from '@/app/core/SwalProvider'
import {deleteProduct} from '../../../core/_requests'
import {useProductPrice} from '../../../core/PriceProvider'
// import {deleteUser} from '../../core/_requests'

type Props = {
  product: any
}

const ProductActionsCell: FC<Props> = ({product}) => {
  const combination = product.combination.find((x) => x.sku === product.alt_combination?.sku)
  // const {setItemIdForUpdate} = useListView()
  const {request} = useQueryResponse()
  const queryClient = useQueryClient()
  const {selectProduct, setItemSku} = useProductPrice()
  const { setItemId, setItemIdForUpdate } = useListView()

  const {response: data} = useQueryResponse()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        <button
          className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'
          onClick={() => {
            setItemId!(product.id)
            setItemIdForUpdate(1)
            setItemSku(combination.sku)
          }}
        >
          <KTIcon iconName='pencil' className='fs-3 text-primary' />
        </button>
      </div>
      {/* end::Menu */}
    </>
  )
}

export {ProductActionsCell}
