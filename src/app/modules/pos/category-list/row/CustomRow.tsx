import { FC } from 'react'
import { useQueryRequest } from '../../product-list/core/QueryRequestProvider'
import { initialFilter } from '../../product-list/core/_models'
import { useAuth } from '@/app/modules/auth/core/Auth'
import { KTSVG, toAbsoluteUrl } from '@/_metronic/helpers'
import { usePaymentContext } from '../../core/PaymentProvider'

type Props = {
  row: any
  index: number
  handleClickCategory: () => void
}

const CustomRow: FC<Props> = ({ row, index, handleClickCategory }) => {
  const { updateState } = useQueryRequest()
  const { currentUser } = useAuth()
  const { headerSelected } = usePaymentContext()

  const limitStringTo30Words = (str: string) => {
    const words = str.split(' ')
    const limitedWords = words.slice(0, 2)
    const limitedString = limitedWords.join(' ')
    return limitedString
  }

  // Utility function to uppercase the first character of a string
const capitalizeFirstLetter = (str: string) => {
  if (str.length === 0) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
};

  return (
    <li className='nav-item me-0'>
      <a
        className={`nav-link nav-link-border-solid border-1 btn btn-outline btn-flex btn-active-color-primary text-active-primary text-gray-600 flex-row flex-stack page-bg show py-2`}
        data-bs-toggle='pill'
        href={'#' + row.id}
        onClick={handleClickCategory}
      // onClick={() => {
      //     updateState({
      //         filter: {
      //             ...initialFilter.filter,
      //             set_category_id: Boolean(row.id),
      //             category_id: row.id,
      //             outlet_id: currentUser?.detail_data?.outlet?.outlet_id,
      //             set_outlet_id: true
      //         },
      //         ...updateState,
      //     })
      // }}
      >
        <div className='nav-icon me-2'>
          {row.image_thumbnail_url ? (
            <img
              src={row.image_thumbnail_url || toAbsoluteUrl('/media/logos/logo-twothirds.png')}
              className='w-50px'
              alt=''
              onError={({ currentTarget }) => {
                currentTarget.onerror = null
                currentTarget.src = toAbsoluteUrl('/media/logos/logo-twothirds.png')
              }}
            />
          ) : (
            <span className="svg-icon svg-icon-muted svg-icon-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 2H10C10.6 2 11 2.4 11 3V10C11 10.6 10.6 11 10 11H3C2.4 11 2 10.6 2 10V3C2 2.4 2.4 2 3 2Z" fill="currentColor"></path>
                <path opacity="0.3" d="M14 2H21C21.6 2 22 2.4 22 3V10C22 10.6 21.6 11 21 11H14C13.4 11 13 10.6 13 10V3C13 2.4 13.4 2 14 2Z" fill="currentColor"></path>
                <path opacity="0.3" d="M3 13H10C10.6 13 11 13.4 11 14V21C11 21.6 10.6 22 10 22H3C2.4 22 2 21.6 2 21V14C2 13.4 2.4 13 3 13Z" fill="currentColor"></path>
                <path opacity="0.3" d="M14 13H21C21.6 13 22 13.4 22 14V21C22 21.6 21.6 22 21 22H14C13.4 22 13 21.6 13 21V14C13 13.4 13.4 13 14 13Z" fill="currentColor"></path>
              </svg>
            </span>
          )}
        </div>
        <div className=''>
          <span className='fw-bold fs-6 d-block'>
            {limitStringTo30Words(row.name === 'All Category' ? ('All ' + capitalizeFirstLetter(headerSelected ?? 'Category')) : row.name)}
          </span>
        </div>
      </a>
    </li>
  )
}

export { CustomRow }
