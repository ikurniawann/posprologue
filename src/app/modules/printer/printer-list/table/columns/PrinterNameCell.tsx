import {FC} from 'react'

type Props = {
  data: any
}

const PrinterNameCell: FC<Props> = ({data}) => {
  return (
    <div className='d-flex flex-column min-w-125px'>
      <span>{data.name}</span>
    </div>
  )
}

export {PrinterNameCell}
