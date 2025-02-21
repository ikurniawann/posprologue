import { capitalizeEachWord } from '@/app/utils'
import { FC } from 'react'
import { Printer } from '../../../core/_models'

type Props = {
  data: Printer
}

const MainStatusCell: FC<Props> = ({data}) => {
  const renderStatus = () => {
    let className = 'badge badge-info'

    if (data.is_main) {
      className = 'badge badge-success'
    }

    switch (data?.is_main) {
      case true:
        className = 'badge badge-success'
        break
      default:
        break
    }

    return <span className={className}>{capitalizeEachWord('Main')}</span>
  }
  if (data.is_main) {
    return <div className='d-flex align-items-center text-nowrap'>{renderStatus()}</div>
  } else {
    return <></>
  }
}

export { MainStatusCell }

