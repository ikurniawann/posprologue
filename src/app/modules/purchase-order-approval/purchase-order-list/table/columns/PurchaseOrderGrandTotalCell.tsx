import {FC} from 'react'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {PurchaseOrderApproval} from '../../../core/_models'

type Props = {
  po: PurchaseOrderApproval
}

const PurchaseOrderGrandTotalCell: FC<Props> = ({po}) => {
  return (
    <div className='d-flex align-items-center min-w-125px'>
      <IntlProvider locale='id'>
        Rp. <FormattedNumber value={po.request_value_data?.grand_total || 0} />
      </IntlProvider>
    </div>
  )
}

export {PurchaseOrderGrandTotalCell}
