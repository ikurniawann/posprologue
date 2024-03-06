/* eslint-disable jsx-a11y/anchor-is-valid */
import { FC, useEffect } from 'react'
import { useMutation, useQueryClient } from 'react-query'
import { Link, useNavigate } from 'react-router-dom'
import { MenuComponent } from '@/_metronic/assets/ts/components'
import { ID, KTIcon, QUERIES } from '@/_metronic/helpers'
// import {useListView} from '../../../core/ListViewProvider'
// import {useQueryResponse} from '../../../core/QueryResponseProvider'
import { useSwal } from '@/app/core/SwalProvider'
import { useModalRating } from '../../../core/ModalRatingProvider'
import { RatingByTherapist } from '../../../core/_models'
import { useQueryRequest } from '../../../core/QueryRequestProvider'
// import {deleteProduct} from '../../../core/_requests'
// import {deleteUser} from '../../core/_requests'

type Props = {
  order: RatingByTherapist
}

const RatingByOrderActionsCell: FC<Props> = ({ order }) => {
  // const {setItemIdForUpdate} = useListView()
  //   const {request} = useQueryResponse()
  const queryClient = useQueryClient()
  const { setShow, setOrder } = useModalRating()
  const { state } = useQueryRequest()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const { swal } = useSwal()

  //   const deleteItem = useMutation(() => deleteProduct(id), {
  //     // 💡 response of the mutation is passed to onSuccess
  //     onSuccess: () => {
  //       // ✅ update detail view directly
  //       queryClient.invalidateQueries([`${QUERIES.PRODUCT_LIST}-${JSON.stringify(request)}`])
  //     },
  //   })
  const navigate = useNavigate()

  const onClickDetail = () => {
    const url = `/report/rating-by-therapist/${order?.employee?.guid}?req=${btoa(
      JSON.stringify(state?.filter)
    )}`
    navigate(url)
  }

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        <button
          // to={`/report/rating-by-therapist/${order?.employee?.guid}`}
          className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'
          onClick={onClickDetail}
        // type='button'
        // onClick={() => {
        //   setOrder(order)
        //   setShow(true)
        // }}
        >
          <KTIcon iconName='eye' className='fs-3 text-info' />
        </button>
      </div>
      {/* end::Menu */}
    </>
  )
}

export { RatingByOrderActionsCell }
