import {FC} from 'react'

type Props = {
  data: any
}

const PrinterIpAddressCell: FC<Props> = ({data}) => {
  return (
    <div className='d-flex flex-column min-w-125px'>
      <span>{data.name}</span>
      <span className='text-muted fst-italic'>{data.region?.city_name}</span>
      <span className='text-muted fst-italic'>
        {data.region?.region_name}, {data.region?.area}
      </span>
    </div>
  )
}

export {PrinterIpAddressCell}
