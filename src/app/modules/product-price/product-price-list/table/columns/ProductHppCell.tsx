import {formatRupiah} from '@/app/utils'
import {FC, useMemo} from 'react'
import {useProductPrice} from '../../../core/PriceProvider'
import {ProductByVariant} from '../../../core/_models'
import {ProductHppCellItem} from '../../components/price/ProductHppCellItem'

type Props = {
  product: any
}

const ProductHppCell: FC<Props> = ({product}) => {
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
          return {...x, hpp: price?.length ? formatRupiah(price) : ''}
        }

        return x
      })
    )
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
    const inNum =
      currentCombination?.hpp !== undefined
        ? currentCombination?.hpp?.toString().replaceAll('.', '')
        : -1
    if (inNum < 0) {
      return ''
    }
    return formatRupiah(inNum ?? 0)
  }, [currentCombination])

  return (
    <div className='w-100 h-100 min-w-200px'>
      {/* <div className='d-flex flex-column align-items-center h-100'> */}
      {/* {product.combination?.map((comb, i) => (
          <ProductHppCellItem
            isEnd={i < (product.combination || []).length - 1}
            combination={comb}
          />
        ))} */}
      <input className='form-control py-2' value={getValue} onChange={onChange} />
      {renderPriceSet()}
      {/* </div> */}
    </div>
  )
}

export {ProductHppCell}
