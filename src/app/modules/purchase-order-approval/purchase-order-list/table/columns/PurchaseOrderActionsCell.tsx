/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC, useEffect} from 'react'
import {useMutation, useQueryClient} from 'react-query'
import {Link} from 'react-router-dom'
import {MenuComponent} from '@/_metronic/assets/ts/components'
import {ID, KTIcon, QUERIES} from '@/_metronic/helpers'
// import {useListView} from '../../../core/ListViewProvider'
// import {useQueryResponse} from '../../../core/QueryResponseProvider'
import {useSwal} from '@/app/core/SwalProvider'
// import {deleteProduct} from '../../../core/_requests'
// import {deleteUser} from '../../core/_requests'

type Props = {
  id: string
  status: string
}

const actionEditDeleteStatus = ['waiting for approval']
const actionOnlyViewStatus = ['rejected', 'approved']

const PurchaseOrderActionsCell: FC<Props> = ({id, status}) => {
  // const {setItemIdForUpdate} = useListView()
  //   const {request} = useQueryResponse()
  const queryClient = useQueryClient()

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
        {actionOnlyViewStatus.includes(status) && (
          <Link to={`/raw-material/purchase-order/approval/detail/${id}`} className='link-primary'>
            <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
              <KTIcon iconName='eye' className='fs-3 text-info' />
            </a>
          </Link>
        )}

        {actionEditDeleteStatus.includes(status) && (
          <>
            <Link
              to={`/raw-material/purchase-order/approval/detail/${id}`}
              className='link-primary'
            >
              <a
                href='#'
                className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'
              >
                <KTIcon iconName='pencil' className='fs-3 text-primary' />
              </a>
            </Link>
          </>
        )}
      </div>
      {/* end::Menu */}
    </>
  )
}

export {PurchaseOrderActionsCell}
