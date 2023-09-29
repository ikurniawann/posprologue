import {FC, useState} from 'react'
import {AssignTherapistModal} from '../../../apps/book-order/components/AssignTherapistModal'

type Props = {
  data: any
}
const OrderActionsCell: FC<Props> = ({data}) => {
  const [showAssignTherapist, setShowAssignTherapist] = useState<boolean>(false)

  return (
    <>
      <td>
        <button className='btn btn-primary btn-sm' onClick={() => setShowAssignTherapist(true)}>
          Assign
        </button>
      </td>
      <AssignTherapistModal
        show={showAssignTherapist}
        closeModal={() => setShowAssignTherapist(false)}
        order={data}
      />
    </>
  )
}

export {OrderActionsCell}
