import { FC} from 'react'
import { IntlProvider, FormattedNumber } from 'react-intl'

type Props = {
  total: number, 
}

const SalesCell: FC<Props> = ({ total }) => {
  return <>
    <span
      className='justify-center'
      data-kt-pos-element='item-total'
    >
      <div className='text-gray-600 fw-bold'>
        <IntlProvider locale='id'>
          <FormattedNumber
            value={
              total || 0
            }
          />
        </IntlProvider>
      </div>
    </span>
  </>
}

export { SalesCell }
