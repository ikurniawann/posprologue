import { PartnerEditBody } from "../partners-edit/components/body/PartnerEditBody"
import { PartnerEditHeader } from "../partners-edit/components/header/PartnerEditHeader"

const PartnerAdd = () => {
  return (
    <>
      <PartnerEditHeader />
      <PartnerEditBody />
    </>
  )
}

const PartnerAddWrapper = () => (

  <PartnerAdd />
)

export { PartnerAddWrapper }
