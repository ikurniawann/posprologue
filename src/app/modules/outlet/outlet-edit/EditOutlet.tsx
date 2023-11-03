import {FC} from 'react'
import {OutletContent} from './components/OutletContent'
import {OutletHeader} from './components/OutletHeader'
import {OutletFormProvider} from './core/OutletFormProvider'
import {TabProvider} from './core/TabProvider'
import {DetailResponseProvider} from '../core/DetailResponseProvider'
import {QueryRequestProvider} from '../core/QueryRequestProvider'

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
    <QueryRequestProvider>
      <DetailResponseProvider>
        <TabProvider>
          <OutletFormProvider>
            <EditOutletPage />
          </OutletFormProvider>
        </TabProvider>
      </DetailResponseProvider>
    </QueryRequestProvider>
  )
}

export default EditOutletWrapper
