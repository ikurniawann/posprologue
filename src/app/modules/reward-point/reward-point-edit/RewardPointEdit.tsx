import { FC} from 'react'
import { RewardPointForm } from './components/RewardPointForm'
import { DetailResponseProvider } from '../core/DetailResponseProvider'

const RewardPointEdit = () => {
  return (
    <>
      <RewardPointForm />
    </>
  )
}

const RewardPointEditWrapper = () => {
  return (
    <DetailResponseProvider>
      <RewardPointEdit />
    </DetailResponseProvider>
  )
}

export default RewardPointEditWrapper
