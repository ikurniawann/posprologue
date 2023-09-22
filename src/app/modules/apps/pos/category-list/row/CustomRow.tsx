// @ts-nocheck
import { FC } from 'react'

type Props = {
    row: any,
    index: number,
}

const CustomRow: FC<Props> = ({ row, index }) => (
    <li className='nav-item mb-3 me-0'>
        <a
            className={`nav-link nav-link-border-solid btn btn-outline btn-flex btn-active-color-primary flex-row flex-stack pt-9 pb-7 page-bg show ${index === 0 ? 'active' : ''}`}
            data-bs-toggle='pill'
            href={'#' + row.id}
            style={{ height: 40 }}
        >
            {/* <div className='nav-icon me-2'>
                <img
                    src={row.image}
                    className='w-30px'
                    alt=''
                />
            </div> */}
            <div className=''>
                <span className='text-gray-800 fw-bold fs-4 d-block'>{row.title}</span>
            </div>
        </a>
    </li>
)

export { CustomRow }
