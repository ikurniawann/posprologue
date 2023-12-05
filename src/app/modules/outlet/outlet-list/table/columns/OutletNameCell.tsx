import {FC} from 'react'

type Props = {
  outlet: any
}

const OutletNameCell: FC<Props> = ({outlet}) => {
  return (
    <div className='d-flex flex-column min-w-125px'>
      <span>{outlet.name}</span>
      <span className='text-muted fst-italic'>{outlet.region?.city_name}</span>
      <span className='text-muted fst-italic'>
        {outlet.region?.region_name}, {outlet.region?.area}
      </span>
    </div>
  )
}

export {OutletNameCell}
