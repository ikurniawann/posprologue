import {FC} from 'react'
import {Invoice} from '../../../core/_models'

type Props = {
  two_steps?: Invoice
}

const PurchaseOrderInvoiceStatusCell: FC<Props> = ({two_steps}) => {
  console.log({two_steps})
  return (
    <>
      {/* {two_steps === null ? ( */}
      <div className='badge badge-secondary fw-bolder'>Not Published</div>
      {/* ) :(
      <div className={`badge ${two_steps?.status === 'active'? 'badge-primary' : two_steps?.status === 'partial'? 'badge-warning' : two_steps?.status === 'draft'? 'badge-secondary' : 'badge-success'} fw-bolder`}>{two_steps!.status === 'payment completed' || two_steps!.status === 'payment_completed'? 'Paid' : (two_steps!.status!.charAt(0).toUpperCase() + two_steps?.status!.slice(1))}</div>
    )} */}
    </>
  )
}

export {PurchaseOrderInvoiceStatusCell}
