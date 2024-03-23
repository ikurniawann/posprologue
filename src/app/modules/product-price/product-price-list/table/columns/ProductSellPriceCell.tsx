import {formatIntl, formatRupiah, removeDots} from '@/app/utils'
import clsx from 'clsx'
import {FC, useMemo, useRef} from 'react'
import {useProductPrice} from '../../../core/PriceProvider'
import {ProductByVariant} from '../../../core/_models'
import {ProductSellPriceCellItem} from '../../components/price/ProductSellPriceCellItem'

type Props = {
  product: any
}

const ProductSellPriceCell: FC<Props> = ({product}) => {
  const {form, priceSellRef, ref} = useProductPrice()
  const combination = product.combination.find((x) => x.sku === product.alt_combination?.sku)
  const inputRef = useRef<any>(null)

  const currentCombination = useMemo(() => {
    const comb = form.find((x) => x.product_variant_sku === combination.sku)
    return comb
  }, [form])

  const currentIndex = useMemo(() => {
    const comb = form.findIndex((x) => x.product_variant_sku === combination.sku)
    return comb
  }, [form])

  const onChange = (e) => {
    let price = e.target.value
    if (price?.length) {
      // price = e.target.value?.replaceAll(REGEX_NUMERIC, '')
      try {
        let intPrice = parseFloat(price)
        if (isNaN(intPrice)) {
          throw Error('')
        }
      } catch (error) {
        // inputRef.current.value = '0'
        price = '0'
      }
    }
    // const copyForm = form.slice(0)
    ref.current = ref.current.map((x) => {
      if (x.product_variant_sku === combination.sku) {
        return {...x, sell_price: parseFloat(price)}
      }

      return x
    })
  }

  const renderPriceSet = () => {
    if (currentCombination?.price_guid) {
      return (
        <span className='text-success max-single-lines' style={{fontSize: 10}}>
          Harga Jual sudah diset
        </span>
      )
    }
    return (
      <span className='text-danger max-single-lines' style={{fontSize: 10}}>
        Harga Jual belum diset
      </span>
    )
  }

  const getValue = useMemo(() => {
    let discount = 0,
      price = 0

    // change from formatted value to number
    const currentPrice =
      currentCombination?.price && currentCombination?.price?.toString().length
        ? currentCombination?.price
        : -1
    const currentDiscount =
      parseInt(removeDots(currentCombination?.discount?.toString() || '0')) ?? 0

    if (currentPrice < 0) {
      return ''
    }

    // run the discount logic
    if (currentCombination?.discount_type?.value === 'percent') {
      discount = currentDiscount ? (currentDiscount / 100) * currentPrice : 0
      price = currentPrice - discount
    } else {
      price = currentPrice - currentDiscount
    }

    // return formatRupiah(price)
    if (price && price?.toString().length) {
      return Intl.NumberFormat('in-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 9,
      })
        .format(price)
        .replace('Rp', '')
        .trim()
    }
    return ''
  }, [currentCombination])

  const getDefaultValue = useMemo(() => {
    return formatIntl({num: currentCombination?.sell_price || 0, fraction: 2})
  }, [currentCombination])

  return (
    <div className='d-flex flex-column min-w-100px'>
      <input
        className={clsx('form-control py-3 bg-gray-200 bg-gray-200-focus text-gray-500', {
          // 'is-invalid': !isValueValid,
        })}
        // value={getValue}
        defaultValue={getDefaultValue}
        id={`${product.alt_combination?.sku}`}
        onChange={onChange}
        style={{marginTop: '-2px', marginBottom: '4px'}}
        readOnly
      />
      {renderPriceSet()}
    </div>
  )
}

export {ProductSellPriceCell}
