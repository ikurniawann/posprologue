import {FC, useMemo, useState} from 'react'
import {AssignTherapistModal} from '../../../book-order/components/AssignTherapistModal'
import {useOrderAssign} from '../../core/OrderAssignProvider'

type Props = {
  data: any
}
const OrderActionsCell: FC<Props> = ({data}) => {
  // const [showAssignTherapist, setShowAssignTherapist] = useState<boolean>(false)
  const {assignAndShow} = useOrderAssign()
  const isComplete = useMemo(() => {
    return data?.status_booking?.toLowerCase() === 'complete'
  }, [data])

  const buttonText = useMemo(() => {
    switch (data?.status_booking?.toLowerCase()) {
      case 'unassign':
        return 'Assign'
      case 'assigned':
      case 'in treatment':
      case 'confirmed':
      case 'order expired':
        return 'Edit'
      case 'complete':
      case 'canceled':
        return 'View'
      default:
        return 'View'
    }
  }, [isComplete])

  return (
    <>
      <button className='btn btn-primary btn-sm' onClick={() => assignAndShow(data)}>
        {buttonText}
      </button>
      {/* <AssignTherapistModal
        show={showAssignTherapist}
        closeModal={() => setShowAssignTherapist(false)}
        order={data}
      /> */}
    </>
  )
}

export {OrderActionsCell}
