import { FC } from 'react'
import { useQueryRequest } from '../../product-list/core/QueryRequestProvider'
import { initialFilter } from '../../product-list/core/_models'
import { useAuth } from '@/app/modules/auth/core/Auth'
import { KTSVG, toAbsoluteUrl } from '@/_metronic/helpers'

type Props = {
    row: any,
    index: number,
    handleClickCategory: () => void;
}

const CustomRow: FC<Props> = ({ row, index, handleClickCategory }) => {

    const { updateState } = useQueryRequest()
    const { currentUser } = useAuth()

    const limitStringTo30Words = (str: string) => {
        const words = str.split(' ');
        const limitedWords = words.slice(0, 2);
        const limitedString = limitedWords.join(' ');
        return limitedString;
    };

    return <li className='nav-item mb-3 me-0'>
        <a
            className={`nav-link nav-link-border-solid btn btn-outline btn-flex btn-active-color-primary flex-column flex-stack pt-9 pb-7 page-bg show`}
            data-bs-toggle='pill'
            href={'#' + row.id}
            style={{ height: 150, width: 130 }}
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
                {row.id ? <img
                    src={row.image_thumbnail_url || toAbsoluteUrl('/media/logos/logo-alaya.png')}
                    className='w-50px'
                    alt=''
                    onError={({currentTarget}) => {
                        currentTarget.onerror = null
                        currentTarget.src = toAbsoluteUrl('/media/logos/logo-alaya.png')
                      }}
                /> :
                    <KTSVG
                        path='/media/icons/duotune/files/fil026.svg'
                        className='svg-icon-muted svg-icon-3hx'
                    />}
            </div>
            <div className=''>
                <span className='text-gray-800 fw-bold fs-4 d-block'>{limitStringTo30Words(row.name)}</span>
            </div>
        </a>
    </li>
}

export { CustomRow }
