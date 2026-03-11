import {FC} from 'react'
import {Employee} from '../../../core/_models'

type Props = {
  employee: Employee
}

const OutletCell: FC<Props> = ({employee}) => {
  const outlet = employee?.outlet
  const primary = outlet?.outlet_name || '-'
  const secondary = outlet
    ? [outlet.brand_name, outlet.sub_brand_name].filter(Boolean).join(' - ')
    : ''

  return (
    <div className='d-flex flex-column min-w-150px'>
      <span className='fw-bold'>{primary}</span>
      {secondary ? <span className='text-muted fs-7'>{secondary}</span> : null}
    </div>
  )
}

export {OutletCell}
