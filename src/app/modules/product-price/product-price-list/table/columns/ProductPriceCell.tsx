import { formatIntl, formatRupiah, removeDots } from '@/app/utils'
import { CurrencyInputWithRef } from '@/_metronic/partials/content/currency-input/CurrencyInput'
import clsx from 'clsx'
import { isNaN } from 'lodash'
import { FC, useCallback, useMemo, useRef } from 'react'
import { useProductPrice } from '../../../core/PriceProvider'
import { ProductByVariant } from '../../../core/_models'
import { ProductPriceCellItem } from '../../components/price/ProductPriceCellItem'

type Props = {
  product: any
}

const ProductPriceCell: FC<Props> = ({ product }) => {
  const { form, priceSellRef, ref } = useProductPrice()
  const combination = product.combination.find((x) => x.sku === product.alt_combination?.sku)
  const combIndex = product.combination.findIndex((x) => x.sku === product.alt_combination?.sku)
  const inputRef = useRef<any>(null)
  // console.log({ priceSellRef })

  return (
    <div className='w-100 h-100 min-w-125px'>
      {combination.price ? combination.price.map((item) => (
        <div>
          <span className={`${item.status ? 'text-success' : ''}`}>
            {!item.status ? (<s>{item.sales_type?.name}</s>) : item.sales_type?.name}
          </span>{!item.status ? (<s> - {formatIntl({num: item.sell_price, fraction: 0, showSign: false})}</s>) : " - " + formatIntl({num: item.sell_price, fraction: 0, showSign: false})}
        </div>
      )) : '-'}
    </div>
  )
}

export { ProductPriceCell }
