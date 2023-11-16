import {FC} from 'react'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {PurchaseOrder} from '../../../core/_models'

type Props = {
  po: PurchaseOrder
}

const PurchaseOrderGrandTotalCell: FC<Props> = ({po}) => {
  return (
    <div className='d-flex align-items-center text-nowrap'>
      <IntlProvider locale='id'>
        Rp. <FormattedNumber value={po.grand_total || 0} />
      </IntlProvider>
    </div>
  )
}

export {PurchaseOrderGrandTotalCell}
