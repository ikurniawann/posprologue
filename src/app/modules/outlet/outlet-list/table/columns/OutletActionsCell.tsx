/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC, useEffect} from 'react'
import {Link} from 'react-router-dom'
import {MenuComponent} from '../../../../../../_metronic/assets/ts/components'
import {ID, KTIcon} from '../../../../../../_metronic/helpers'

type Props = {
  id: ID
}

const OutletActionCell: FC<Props> = ({id}) => {
  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  return (
    <>
      <div className='d-flex justify-content-end flex-shrink-0'>
        <Link to='/outlet/outlet-list/edit/true' className='link-primary'>
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <KTIcon iconName='eye' className='fs-3' />
          </a>
        </Link>
        <Link to='/outlet/outlet-list/edit/false' className='link-primary'>
          <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-5'>
            <KTIcon iconName='pencil' className='fs-3' />
          </a>
        </Link>
        <a href='#' className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm'>
          <KTIcon iconName='trash' className='fs-3' />
        </a>
      </div>
    </>
  )
}

export {OutletActionCell}
