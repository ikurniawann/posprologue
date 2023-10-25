import { FC } from 'react'
import { IntlProvider, FormattedNumber } from 'react-intl'
import { MappingOutletPic } from '../../../core/_models'

type Props = {
  forecastTargetSales: MappingOutletPic,
}

const SalesTargetCell: FC<Props> = ({ forecastTargetSales }) => {

  return <>
    <span
      className='label'
      data-kt-pos-element='item-total'
    >
      {/* <IntlProvider locale='id'>
        <FormattedNumber
          value={
            forecastTargetSales.sales_target || 0
          }
        />
      </IntlProvider> */}
    </span>
  </>
}

export { SalesTargetCell }
