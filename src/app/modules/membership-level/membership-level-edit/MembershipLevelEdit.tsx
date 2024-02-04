import { FC} from 'react'
import { MembershipLevelForm } from './components/MembershipLevelForm'
import { DetailResponseProvider } from '../core/DetailResponseProvider'

const MembershipLevelEdit = () => {
  return (
    <>
      <MembershipLevelForm />
    </>
  )
}

const MembershipLevelEditWrapper = () => {
  return (
    <DetailResponseProvider>
      <MembershipLevelEdit />
    </DetailResponseProvider>
  )
}

export default MembershipLevelEditWrapper
