import { PartnerEditBody } from "../partners-edit/components/body/PartnerEditBody"
import { PartnerEditHeader } from "../partners-edit/components/header/PartnerEditHeader"

const PartnerDetail = () => {
  return (
    <>
      <PartnerEditHeader />
      <PartnerEditBody id='1' isView />
    </>
  )
}

const PartnerDetailWrapper = () => (

  <PartnerDetail />
)

export { PartnerDetailWrapper }
