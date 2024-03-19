import { FC} from 'react'
import { DetailResponseProvider } from '../core/DetailResponseProvider'
import { MembershipTypeForm } from './components/MembershipTypeForm'

const MembershipTypeEdit = () => {
  return (
    <>
      <MembershipTypeForm />
    </>
  )
}

const MembershipTypeEditWrapper = () => {
  return (
    <DetailResponseProvider>
      <MembershipTypeEdit />
    </DetailResponseProvider>
  )
}

export default MembershipTypeEditWrapper
