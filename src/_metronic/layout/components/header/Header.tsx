import {FC, useEffect} from 'react'
import {useLayout} from '../../core'
import {MenuInner} from './MenuInner'

const Header: FC = () => {
  const {config} = useLayout()
  useEffect(() => {
    updateDOM()
  }, [config])

  return (
    <div
      id='kt_app_header_menu'
      className='
        menu
        menu-rounded
        menu-column
        menu-lg-row
        my-5
        my-lg-0
        align-items-stretch
        fw-semibold
        px-2 px-lg-0
    '
    >
      <MenuInner />
    </div>
  )
}

const updateDOM = () => {
  document.body.setAttribute('data-kt-app-header-fixed', 'true')
}

export {Header}
