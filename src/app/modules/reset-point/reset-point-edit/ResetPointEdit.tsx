import { FC} from 'react'
import { ResetPointForm } from './components/ResetPointForm'
import { DetailResponseProvider } from '../core/DetailResponseProvider'

const ResetPointEdit = () => {
  return (
    <>
      <ResetPointForm />
    </>
  )
}

const ResetPointEditWrapper = () => {
  return (
    <DetailResponseProvider>
      <ResetPointEdit />
    </DetailResponseProvider>
  )
}

export default ResetPointEditWrapper
