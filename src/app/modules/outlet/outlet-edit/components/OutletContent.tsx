import { useProductTab } from '../core/TabProvider'
import { ConfigurationFormPage } from './ConfigurationForm'
import { GeneralInformationFormPage } from './GeneralInformationForm'
import { OrganizationFormPage } from './OrganizationForm'

const OutletContent = () => {
  const {selectedTab} = useProductTab()
  return (
    <>
      {selectedTab === 0 && <GeneralInformationFormPage />}
      {selectedTab === 1 && <OrganizationFormPage />}
      {selectedTab === 2 && <ConfigurationFormPage />}
    </>
  )
}

export { OutletContent }

