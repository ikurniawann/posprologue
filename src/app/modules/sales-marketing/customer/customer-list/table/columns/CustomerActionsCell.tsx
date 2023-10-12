/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC, useEffect} from 'react'
import {Link} from 'react-router-dom'
import { MenuComponent } from '../../../../../../../_metronic/assets/ts/components'
import { ID } from '../../../../../../../_metronic/helpers'

type Props = {
  id: ID
}

const CustomerActionsCell: FC<Props> = ({id}) => {
  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        <Link to='/sales-marketing/customer/customer-list/edit/true' className='link-primary'>
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <i className='ki-duotone ki-eye fs-3 text-info'>
              <span className='path1'></span>
              <span className='path2'></span>
              <span className='path3'></span>
            </i>
          </a>
        </Link>
        <Link to='/sales-marketing/customer/customer-list/edit/false' className='link-primary'>
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <i className='ki-duotone ki-pencil fs-3 text-primary'>
              <span className='path1' />
              <span className='path2' />
            </i>
          </a>
        </Link>
        <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm'>
          <i className='ki-duotone ki-trash fs-3 text-danger'>
            <span className='path1' />
            <span className='path2' />
            <span className='path3' />
            <span className='path4' />
            <span className='path5' />
          </i>
        </a>
      </div>
    </>
  )
}

export {CustomerActionsCell}
