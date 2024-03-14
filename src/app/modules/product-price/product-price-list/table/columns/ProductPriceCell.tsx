import {formatRupiah, removeDots} from '@/app/utils'
import clsx from 'clsx'
import {FC, useMemo} from 'react'
import {useProductPrice} from '../../../core/PriceProvider'
import {ProductByVariant} from '../../../core/_models'
import {ProductPriceCellItem} from '../../components/price/ProductPriceCellItem'

type Props = {
  product: any
}

const ProductPriceCell: FC<Props> = ({product}) => {
  const {form, setForm} = useProductPrice()
  const combination = product.combination.find((x) => x.sku === product.alt_combination?.sku)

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
    const inNum = currentCombination?.price
      ? parseInt(removeDots(currentCombination?.price?.toString() || '0'))
      : -1
    if (inNum < 0) {
      return ''
    }
    return formatRupiah(inNum ?? 0)
  }, [currentCombination])

  const isValueValid = useMemo(() => {
    const inNum = parseInt(removeDots(getValue))
    if (inNum) {
      return true
    }

    return false
  }, [getValue])

  return (
    <div className='w-100 h-100 min-w-100px'>
      {/* <div className='d-flex flex-column align-items-center h-100'>
        {product.combination?.map((comb, i) => (
          <ProductPriceCellItem
            isEnd={i < (product.combination || []).length - 1}
            combination={comb}
          />
        ))}
      </div> */}
      <input
        className={clsx('form-control py-2', {
          // 'is-invalid': !isValueValid,
        })}
        value={getValue}
        onChange={onChange}
      />
      {renderPriceSet()}
    </div>
  )
}

export {ProductPriceCell}
