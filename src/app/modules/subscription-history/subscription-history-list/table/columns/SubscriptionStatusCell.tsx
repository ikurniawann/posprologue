import { ProductModifier } from '@/app/modules/product-modifier/core/_models'
import {FC} from 'react'
import { Toggle } from '@/_metronic/partials/content/toggle/Toggle'
import { RESP } from '@/_metronic/helpers/network/network-consts'
import { toast } from 'react-toastify'
import { useQueryResponse } from '../../../core/QueryResponseProvider'
import { Subscription } from '@/app/modules/subscription/core/_models'

type Props = {
  subscription: Subscription
}

const SubscriptionStatusCell: FC<Props> = ({subscription}) => {
  return <Toggle
  // label="Is Active"
  id={`isActive`}
  checked={subscription.is_active}
  disabled={true}
/>
}

export {SubscriptionStatusCell}
