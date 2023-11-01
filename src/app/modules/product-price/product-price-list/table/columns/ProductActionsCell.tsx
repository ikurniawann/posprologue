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
  id: string
}

const ProductActionsCell: FC<Props> = ({id}) => {
  // const {setItemIdForUpdate} = useListView()
  const {request} = useQueryResponse()
  const queryClient = useQueryClient()
  const {selectProduct} = useProductPrice()

  const {response: data} = useQueryResponse()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const {swal} = useSwal()

  const deleteItem = useMutation(() => deleteProduct(id), {
    // 💡 response of the mutation is passed to onSuccess
    onSuccess: () => {
      // ✅ update detail view directly
      queryClient.invalidateQueries([`${QUERIES.PRODUCT_LIST}-${JSON.stringify(request)}`])
    },
  })

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        <button
          className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'
          onClick={() => {
            // const product = data?.response?.data?.find((product) => product.id === id)
            // if (product) {
            // selectProduct(product)
            // }
          }}
        >
          <KTIcon iconName='eye' className='fs-3' />
        </button>
      </div>
      {/* end::Menu */}
    </>
  )
}

export {ProductActionsCell}
