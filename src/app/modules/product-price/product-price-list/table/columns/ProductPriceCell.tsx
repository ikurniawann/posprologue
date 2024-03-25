import { formatRupiah, removeDots } from '@/app/utils'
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

  const calculateSellPrice = useCallback(
    (price: any) => {
      let floatPrice = parseFloat(price)
      if (!isNaN(floatPrice)) {
        const discValue = combination?.discount || 0
        let discount = discValue
        if (combination?.discount_type?.value === 'percent') {
          discount = floatPrice * (discount / 100)
        }

        const sellPrice = price - discount
        const formatted = Intl.NumberFormat('in-ID', {
          style: 'currency',
          currency: 'IDR',
          maximumFractionDigits: 9,
        })
          .format(sellPrice)
          .replace('Rp', '')
          .trim()
        const inputEl: HTMLInputElement | null = document.getElementById(
          `${product.alt_combination?.sku}`
        ) as HTMLInputElement
        if (inputEl) {
          inputEl?.setAttribute('value', formatted)
        }
      }
    },
    [combination, combIndex]
  )

  const currentCombination = useMemo(() => {
    const comb = form.find((x) => x.product_variant_sku === combination.sku)
    if (comb) {
      calculateSellPrice(comb?.price)
    }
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
        return { ...x, price: parseFloat(price) }
      }

      return x
    })

    calculateSellPrice(price)
  }

  const renderPriceSet = () => {
    if (currentCombination?.price_guid) {
      return (
        <span className='text-success' style={{ fontSize: 10 }}>
          Harga sudah diset
        </span>
      )
    }
    return (
      <span className='text-danger' style={{ fontSize: 10 }}>
        Harga belum diset
      </span>
    )
  }

  const getValue = useMemo(() => {
    // const inNum = currentCombination?.price
    //   ? parseInt(removeDots(currentCombination?.price?.toString() || '0'))
    //   : -1
    // if (inNum < 0) {
    //   return ''
    // }
    // return formatRupiah(inNum ?? 0)
    if (currentCombination?.price === '') {
      return ''
    }
    if (currentCombination?.price >= 0)
      return Intl.NumberFormat('in-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 9,
      })
        .format(parseFloat(currentCombination?.price || '0'))
        .replace('Rp', '')
        .trim()

    return '0'
  }, [currentCombination])

  const isValueValid = useMemo(() => {
    const inNum = parseInt(removeDots(getValue))
    if (inNum) {
      return true
    }

    return false
  }, [getValue])

  return (
    <div className='w-100 h-100 min-w-125px'>
      {/* <div className='d-flex flex-column align-items-center h-100'>
        {product.combination?.map((comb, i) => (
          <ProductPriceCellItem
            isEnd={i < (product.combination || []).length - 1}
            combination={comb}
          />
        ))}
      </div> */}
      <CurrencyInputWithRef
        defaultValue={getValue}
        ref={inputRef}
        onChange={onChange}
        className='mb-0'
      />
      {renderPriceSet()}
    </div>
  )
}

export { ProductPriceCell }
