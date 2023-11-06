import {FC} from 'react'
import {FormattedNumber, IntlProvider} from 'react-intl'
import {PurchaseOrderDummy} from '../../../core/_models'

type Props = {
  po: PurchaseOrderDummy
}

const PurchaseOrderGrandTotalCell: FC<Props> = ({po}) => {
  return (
    <div className='d-flex align-items-center'>
      <IntlProvider locale='id'>
        Rp. <FormattedNumber value={po.grand_total} />
      </IntlProvider>
    </div>
  )
}

export {PurchaseOrderGrandTotalCell}
