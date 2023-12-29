import {FC} from 'react'

type Props = {
  two_steps?: string
}

const SalesInvoiceStatusCell: FC<Props> = ({two_steps}) => (
  <>
    {two_steps === 'Paid' ? (
      <div className='badge badge-light-success fw-bolder'>{two_steps}</div>
    ) : two_steps === 'Partial' ? (
      <div className='badge badge-light-warning fw-bolder'>{two_steps}</div>
    ) : two_steps === 'Deleted' ? (
      <div className='badge badge-light-danger fw-bolder'>{two_steps}</div>
    ) : two_steps === 'Payment completed' ? (
      <div className='badge badge-light-success fw-bolder'>{two_steps}</div>
    ) :(
      <div className='badge badge-light-primary fw-bolder'>{two_steps}</div>
    )}
  </>
)

export {SalesInvoiceStatusCell}
