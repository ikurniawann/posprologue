import {FC} from 'react'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {PurchaseOrderDummy, ReceivePurchaseOrder} from '../../../core/_models'

type Props = {
  po: ReceivePurchaseOrder
}

const PurchaseOrderGrandTotalCell: FC<Props> = ({po}) => {
  return (
    <div className='d-flex align-items-center min-w-150px'>
      <IntlProvider locale='id'>
        Rp. <FormattedNumber value={po.grand_total || 0} />
      </IntlProvider>
    </div>
  )
}

export {PurchaseOrderGrandTotalCell}
