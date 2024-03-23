import {formatIntl, formatRupiah} from '@/app/utils'
import {CurrencyInputWithRef} from '@/_metronic/partials/content/currency-input/CurrencyInput'
import {isNaN} from 'lodash'
import {FC, useEffect, useImperativeHandle, useMemo, useRef} from 'react'
import {useProductPrice} from '../../../core/PriceProvider'
import {ProductByVariant} from '../../../core/_models'
import {ProductHppCellItem} from '../../components/price/ProductHppCellItem'

type Props = {
  product: any
}

export const REGEX_NUMERIC = /(?:[1-9][0-9]*|0)(?:\/[1-9][0-9]*)?/g

const ProductHppCell: FC<Props> = ({product}) => {
  const {form, selectedOutlet, ref} = useProductPrice()
  const combination = product.combination.find((x) => x.sku === product.alt_combination?.sku)
  const inputRef = useRef<any>(null)

  const currentCombination = useMemo(() => {
    const comb = form.find((x) => x.product_variant_sku === combination.sku)
    if (comb) {
      inputRef.current?.setAttribute('value', comb.hpp) // console.log({ comb })
    }
    return comb
  }, [form])

  useEffect(() => {
    inputRef.current?.setAttribute('value', '')
  }, [combination])

  const debounceFormat = useRef<any>()

  const onChange = (e) => {
    // let price = e.target.value?.replaceAll('.', '')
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
        return {...x, hpp: parseFloat(price)}
      }

      return x
    })

    // if (debounceFormat.current) {
    //   clearTimeout(debounceFormat.current)
    // }
    //
    // debounceFormat.current = setTimeout(() => {
    //   const tempValue = price?.toString().replaceAll('.', '')
    //   const inNum = Intl.NumberFormat('in-ID', {
    //     style: 'currency',
    //     currency: 'IDR',
    //     maximumFractionDigits: 9,
    //   })
    //     .format(parseFloat(tempValue || '0'))
    //     .replace('Rp', '')
    //     .trim()
    //   inputRef.current.value = inNum
    // }, 300)

    // setForm(
    //   copyForm.map((x) => {
    //     if (x.product_variant_sku === combination.sku) {
    //       return { ...x, hpp: price?.length ? formatRupiah(price) : '' }
    //     }
    //
    //     return x
    //   })
    // )
  }

  const renderPriceSet = () => {
    if (currentCombination?.price_guid) {
      return (
        <span className='text-success' style={{fontSize: 10}}>
          HPP sudah diset
        </span>
      )
    }
    return (
      <span className='text-danger' style={{fontSize: 10}}>
        HPP belum diset
      </span>
    )
  }

  const getValue = useMemo(() => {
    if (currentCombination?.hpp === '') {
      return ''
    }
    if (currentCombination?.hpp >= 0)
      return Intl.NumberFormat('in-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 9,
      })
        .format(parseFloat(currentCombination?.hpp || '0'))
        .replace('Rp', '')
        .trim()

    return '0'
  }, [currentCombination])

  return (
    <div className='w-100 h-100 min-w-100px'>
      {/* <div className='d-flex flex-column align-items-center h-100'> */}
      {/* {product.combination?.map((comb, i) => (
          <ProductHppCellItem
            isEnd={i < (product.combination || []).length - 1}
            combination={comb}
          />
        ))} */}
      <CurrencyInputWithRef
        defaultValue={getValue}
        ref={inputRef}
        onChange={onChange}
        className='mb-0'
      />

      {renderPriceSet()}
      {/* </div> */}
    </div>
  )
}

export {ProductHppCell}

// <>
//         <input
//           className='form-control py-2'
//           ref={inputRef}
//           defaultValue={getValue}
//           onChange={onChange}
//         />
//       </>
