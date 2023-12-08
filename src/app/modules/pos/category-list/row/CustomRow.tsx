import { FC } from 'react'
import { useQueryRequest } from '../../product-list/core/QueryRequestProvider'
import { initialFilter } from '../../product-list/core/_models'
import { useAuth } from '@/app/modules/auth/core/Auth'

type Props = {
    row: any,
    index: number,
}

const CustomRow: FC<Props> = ({ row, index }) => {

    const { updateState } = useQueryRequest()
    const {currentUser} = useAuth()
    
    return <li className='nav-item mb-3 me-0'>
        <a
            className={`nav-link nav-link-border-solid btn btn-outline btn-flex btn-active-color-primary flex-column flex-stack pt-9 pb-7 page-bg show`}
            data-bs-toggle='pill'
            href={'#' + row.id}
            style={{ height: 150, width: 130 }}
            onClick={() => {
                updateState({
                    filter: {...initialFilter.filter, 
                        set_category_id: Boolean(row.id), 
                        category_id: row.id, 
                        outlet_id: currentUser?.detail_data?.outlet?.outlet_id, 
                        set_outlet_id: true},
                    ...updateState,
                  })
            }}
        >
            <div className='nav-icon me-2'>
                <img
                    src={row.image_thumbnail_url}
                    className='w-50px'
                    alt=''
                />
            </div>
            <div className=''>
                <span className='text-gray-800 fw-bold fs-4 d-block'>{row.name}</span>
            </div>
        </a>
    </li>
}

export { CustomRow }
