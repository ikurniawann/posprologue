import { FC} from 'react'
import { CmsForm } from './components/CmsForm'
import { DetailResponseProvider } from '../core/DetailResponseProvider'

const CmsEdit = () => {
  return (
    <>
      <CmsForm />
    </>
  )
}

const CmsEditWrapper = () => {
  return (
    <DetailResponseProvider>
      <CmsEdit />
    </DetailResponseProvider>
  )
}

export default CmsEditWrapper
