import {FC} from 'react'
import {OutletContent} from './components/OutletContent'
import {OutletHeader} from './components/OutletHeader'
import {OutletFormProvider} from './core/OutletFormProvider'
import {TabProvider} from './core/TabProvider'
import {DetailResponseProvider} from '../core/DetailResponseProvider'

const EditOutletPage: FC = () => {
  return (
    <>
      <OutletHeader />
      <OutletContent />
    </>
  )
}

const EditOutletWrapper: FC = () => {
  return (
    <DetailResponseProvider>
      <TabProvider>
        <OutletFormProvider>
          <EditOutletPage />
        </OutletFormProvider>
      </TabProvider>
    </DetailResponseProvider>
  )
}

export default EditOutletWrapper
