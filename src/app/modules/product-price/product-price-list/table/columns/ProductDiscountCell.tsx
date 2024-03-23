import {FC, useCallback, useMemo, useRef, useState} from 'react'
import {useProductPrice} from '../../../core/PriceProvider'
import {ProductByVariant} from '../../../core/_models'
import {ProductDiscountCellItem} from '../../components/price/ProductDiscountCellItem'
import Select, {components} from 'react-select'
import clsx from 'clsx'
import {CurrencyInputWithRef} from '@/_metronic/partials/content/currency-input/CurrencyInput'
import {formatIntl} from '@/app/utils'

type Props = {
  product: any
}

const discountOpts = [
  {
    label: 'Nominal',
    value: 'decimal',
  },
  {
    label: 'Percent',
    value: 'percent',
  },
]

const ProductDiscountCell: FC<Props> = ({product}) => {
  const {form, setForm, ref} = useProductPrice()
  const combination = product.combination.find((x) => x.sku === product.alt_combination?.sku)
  const combIndex = product.combination.findIndex((x) => x.sku === product.alt_combination?.sku)
  const inputRef = useRef<any>(null)
  const [type, setType] = useState<any>({
    label: 'Nominal',
    value: 'decimal',
  })

  const calculateSellPrice = useCallback(
    (disc: any) => {
      let floatPrice = parseFloat(ref.current?.[combIndex]?.price)
      if (!isNaN(floatPrice)) {
        const discValue = disc || 0
        let discount = discValue
        if (ref.current?.[combIndex]?.discount_type?.value === 'percent') {
          discount = floatPrice * (discount / 100)
        }

        const sellPrice = floatPrice - discount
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
        console.log({inputEl})
        if (inputEl) {
          inputEl.value = formatted
        }
      }
    },
    [combination, combIndex, type]
  )

  const currentCombination = useMemo(() => {
    const comb = ref.current?.find((x) => x.product_variant_sku === combination.sku)
    setType(comb.discount_type)
    return comb
  }, [form, type])

  const onChange = useCallback(
    (e) => {
      const copyForm = ref.current.slice(0)
      ref.current = copyForm.map((x) => {
        if (x.product_variant_sku === combination.sku) {
          return {...x, discount: e.target.value}
        }

        return x
      })
      const disc = parseFloat(e.target.value)
      console.log({disc})
      if (!isNaN(disc)) calculateSellPrice(disc)
    },
    [form]
  )

  const onChangeType = (value) => {
    const copyForm = ref.current.slice(0)
    ref.current = copyForm.map((x) => {
      if (x.product_variant_sku === combination.sku) {
        return {...x, discount: 0, discount_type: value}
      }

      return x
    })
    inputRef.current.value = '0'
    setTimeout(() => {
      setType(value)
      const disc = parseFloat(inputRef.current.value)
      if (!isNaN(disc)) calculateSellPrice(disc)
    }, 300)
  }

  const renderPriceSet = () => {
    if (currentCombination?.price_guid) {
      return (
        <span className='text-success' style={{fontSize: 10}}>
          Discount sudah diset
        </span>
      )
    }
    return (
      <span className='text-danger' style={{fontSize: 10}}>
        Discount belum diset
      </span>
    )
  }

  const getDefaultValue = useMemo(() => {
    if (currentCombination?.discount === '') {
      return ''
    }
    if (currentCombination?.discount_type?.value === 'decimal') {
      return formatIntl({num: currentCombination?.discount || 0, fraction: 2})
    }
    return formatIntl({num: currentCombination?.discount || 0, fraction: 0})
  }, [currentCombination])

  const renderInput = () => (
    <div className='d-flex flex-row gap-3'>
      <div className='min-w-100px'>
        {type?.value === 'decimal' ? (
          <CurrencyInputWithRef
            defaultValue={getDefaultValue}
            ref={inputRef}
            onChange={onChange}
            className='mb-0'
          />
        ) : (
          <input
            className='form-control py-3'
            defaultValue={currentCombination?.discount}
            ref={inputRef}
            onChange={onChange}
            max={100}
          />
        )}
      </div>
      <div className='min-w-125px'>
        <Select
          styles={{
            control: (provided) => ({
              ...provided,
              padding: 0,
              minHeight: 43,
              height: 36,
            }),
            input: (provided) => ({
              ...provided,
              fontSize: 12,
            }),
            placeholder: (provided) => ({
              ...provided,
              fontSize: 12,
            }),
            singleValue: (provided) => ({
              ...provided,
              fontSize: 12,
            }),
          }}
          components={{
            IndicatorSeparator: null,
            Control: (props) => (
              <components.Control
                {...props}
                className={clsx(props.className, 'custom-dropdown-control')}
              />
            ),
            Input: (props) => (
              <components.Input
                {...props}
                className={clsx(props.className, 'custom-dropdown-input')}
              />
            ),
          }}
          options={discountOpts}
          defaultValue={currentCombination?.discount_type}
          value={type}
          onChange={onChangeType}
        />
      </div>
    </div>
  )

  return (
    <div className='w-100 h-100 min-w-200px'>
      {/* <div className='d-flex flex-column align-items-center h-100'> */}
      {/* {product.combination?.map((comb, i) => (
          <ProductDiscountCellItem
            isEnd={i < (product.combination || []).length - 1}
            combination={comb}
          />
        ))} */}
      {/* </div> */}
      {renderInput()}
      {renderPriceSet()}
    </div>
  )
}

export {ProductDiscountCell}
