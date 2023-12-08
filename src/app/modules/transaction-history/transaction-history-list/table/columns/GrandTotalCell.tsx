import { FC } from 'react'
import { FormattedNumber, IntlProvider } from 'react-intl'
import { TransactionHistory } from '../../core/_models'

type Props = {
  data: TransactionHistory
}

const GrandTotalCell: FC<Props> = ({data}) => {
  return (
    <div className='d-flex align-items-center text-nowrap'>
      <IntlProvider locale='id'>
        Rp. <FormattedNumber value={data.grandtotal || 0} />
      </IntlProvider>
    </div>
  )
}

export { GrandTotalCell }

