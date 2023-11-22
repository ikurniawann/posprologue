import {formatRupiah, removeDots} from '@/app/utils'
import clsx from 'clsx'
import {FC, useMemo} from 'react'
import {useProductPrice} from '../../../core/PriceProvider'
import {VariantCombination} from '../../../core/_models'

type Props = {
  isEnd: boolean
  combination: VariantCombination
}

const ProductPriceCellItem: FC<Props> = ({isEnd, combination}) => {
  const {form, setForm} = useProductPrice()

  const currentCombination = useMemo(() => {
    const comb = form.find((x) => x.product_variant_sku === combination.sku)
    return comb
  }, [form])

  const onChange = (e) => {
    let price = e.target.value?.replaceAll('.', '')
    if (price?.length) {
      try {
        price = parseInt(price)?.toString()
      } catch (error) {
        price = '0'
      }
    }
    const copyForm = form.slice(0)
    setForm(
      copyForm.map((x) => {
        if (x.product_variant_sku === combination.sku) {
          return {...x, price: price?.length ? formatRupiah(price) : ''}
        }

        return x
      })
    )
  }

  const renderPriceSet = () => {
    if (currentCombination?.price_guid) {
      return (
        <span className='text-success' style={{fontSize: 10}}>
          Harga sudah diset
        </span>
      )
    }
    return (
      <span className='text-danger' style={{fontSize: 10}}>
        Harga belum diset
      </span>
    )
  }

  const getValue = useMemo(() => {
    const inNum = parseInt(removeDots(currentCombination?.price?.toString() || '0'))
    return formatRupiah(inNum ?? 0)
  }, [currentCombination])

  const isValueValid = useMemo(() => {
    const inNum = parseInt(removeDots(getValue))
    if (inNum) {
      return true
    }

    return false
  }, [getValue])

  if (isEnd) {
    return (
      <div
        className='border-bottom-dashed w-100 p-3 d-flex flex-column justify-content-center'
        style={{borderColor: '#ccc', borderWidth: '1px', flex: 1}}
      >
        <input
          className={clsx('form-control py-2', {
            'is-invalid': !isValueValid,
          })}
          value={getValue}
          onChange={onChange}
        />
        {renderPriceSet()}
      </div>
    )
  }
  return (
    <div className='w-100 p-3 d-flex flex-column justify-content-center' style={{flex: 1}}>
      <input
        className={clsx('form-control py-2', {
          'is-invalid': !isValueValid,
        })}
        value={getValue}
        onChange={onChange}
      />
      {renderPriceSet()}
    </div>
  )
}

export {ProductPriceCellItem}
