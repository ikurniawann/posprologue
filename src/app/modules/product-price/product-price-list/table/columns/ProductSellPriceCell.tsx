import {formatRupiah, removeDots} from '@/app/utils'
import {FC, useMemo} from 'react'
import {useProductPrice} from '../../../core/PriceProvider'
import {ProductByVariant} from '../../../core/_models'
import {ProductSellPriceCellItem} from '../../components/price/ProductSellPriceCellItem'

type Props = {
  product: any
}

const ProductSellPriceCell: FC<Props> = ({product}) => {
  const {form, setForm} = useProductPrice()
  const combination = product.combination.find((x) => x.sku === product.alt_combination?.sku)

  const currentCombination = useMemo(() => {
    const comb = form.find((x) => x.product_variant_sku === combination.sku)
    return comb
  }, [form])

  const onChange = (e) => {
    const copyForm = form.slice(0)
    setForm(
      copyForm.map((x) => {
        if (x.product_variant_sku === combination.sku) {
          return {...x, sell_price: e.target.value}
        }

        return x
      })
    )
  }

  const renderPriceSet = () => {
    if (currentCombination?.price_guid) {
      return (
        <span className='text-success' style={{fontSize: 10}}>
          Harga Jual sudah diset
        </span>
      )
    }
    return (
      <span className='text-danger' style={{fontSize: 10}}>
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
        ? parseInt(removeDots(currentCombination?.price?.toString()))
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

    return formatRupiah(price)
  }, [currentCombination])

  return (
    <div className='w-100 h-100 min-w-200px'>
      {/* <div className='d-flex flex-column align-items-center h-100'>
        {product.combination?.map((comb, i) => (
          <ProductSellPriceCellItem
            isEnd={i < (product.combination || []).length - 1}
            combination={comb}
          />
        ))}
      </div> */}
      <input
        className='form-control py-2'
        // value={currentCombination?.sell_price}
        value={getValue}
        onChange={onChange}
        readOnly
      />
      {renderPriceSet()}
    </div>
  )
}

export {ProductSellPriceCell}
