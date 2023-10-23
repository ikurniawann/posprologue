import { FC } from 'react'
import { IntlProvider, FormattedNumber } from 'react-intl'
import { MappingOutletPic } from '../../../core/_models'

type Props = {
  forecastTargetSales: MappingOutletPic,
}

const TreatmentTargetCell: FC<Props> = ({ forecastTargetSales }) => {

  return <>
    <span
      className='label'
      data-kt-pos-element='item-total'
    >
      {/* <IntlProvider locale='id'>
        <FormattedNumber
          value={
            forecastTargetSales.product_quantity_target || 0
          }
        />
      </IntlProvider> */}
    </span>
  </>
}

export { TreatmentTargetCell }
