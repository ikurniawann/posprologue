import { FC} from 'react'
import { RedeemPointForm } from './components/RedeemPointForm'
import { DetailResponseProvider } from '../core/DetailResponseProvider'

const RedeemPointEdit = () => {
  return (
    <>
      <RedeemPointForm />
    </>
  )
}

const RedeemPointEditWrapper = () => {
  return (
    <DetailResponseProvider>
      <RedeemPointEdit />
    </DetailResponseProvider>
  )
}

export default RedeemPointEditWrapper
