/* eslint-disable jsx-a11y/anchor-is-valid */
import {MenuComponent} from '@/_metronic/assets/ts/components'
import {KTIcon} from '@/_metronic/helpers'
import {FC, useEffect} from 'react'
import {useQueryClient} from 'react-query'
// import {useListView} from '../../../core/ListViewProvider'
// import {useQueryResponse} from '../../../core/QueryResponseProvider'
import {useSwal} from '@/app/core/SwalProvider'
import {useModalRating} from '../../../core/ModalRatingProvider'
import {Rating} from '../../../core/_models'
// import {deleteProduct} from '../../../core/_requests'
// import {deleteUser} from '../../core/_requests'

type Props = {
  order: Rating
}

const RatingByOrderActionsCell: FC<Props> = ({order}) => {
  // const {setItemIdForUpdate} = useListView()
  //   const {request} = useQueryResponse()
  const queryClient = useQueryClient()
  const {setShow, setOrder} = useModalRating()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const {swal} = useSwal()

  //   const deleteItem = useMutation(() => deleteProduct(id), {
  //     // 💡 response of the mutation is passed to onSuccess
  //     onSuccess: () => {
  //       // ✅ update detail view directly
  //       queryClient.invalidateQueries([`${QUERIES.PRODUCT_LIST}-${JSON.stringify(request)}`])
  //     },
  //   })

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        <button
          className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'
          type='button'
          onClick={() => {
            setOrder(order)
            setShow(true)
          }}
        >
          <KTIcon iconName='eye' className='fs-3 text-info' />
        </button>
      </div>
      {/* end::Menu */}
    </>
  )
}

export {RatingByOrderActionsCell}
