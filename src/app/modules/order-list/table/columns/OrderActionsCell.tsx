import {FC, useState} from 'react'
import {AssignTherapistModal} from '../../../book-order/components/AssignTherapistModal'
import {useOrderAssign} from '../../core/OrderAssignProvider'

type Props = {
  data: any
}
const OrderActionsCell: FC<Props> = ({data}) => {
  // const [showAssignTherapist, setShowAssignTherapist] = useState<boolean>(false)
  const {assignAndShow} = useOrderAssign()

  return (
    <>
      <button className='btn btn-primary btn-sm' onClick={() => assignAndShow(data)}>
        Assign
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
