import { FC, useMemo } from 'react'
import { useProductPrice } from '../../../core/PriceProvider'
import { ProductByVariant } from '../../../core/_models'
import { ProductMinimalStockCellItem } from '../../components/price/ProductMinimalStockCellItem'

type Props = {
  product: any
}

const ProductMinimalStockCell: FC<Props> = ({ product }) => {
  const { form, setForm, ref } = useProductPrice()
  const combination = product.combination.find((x) => x.sku === product.alt_combination?.sku)

  const currentCombination = useMemo(() => {
    const comb = form.find((x) => x.product_variant_sku === combination.sku)
    return comb
  }, [form])

  const onChange = (e) => {
    const copyForm = ref.current.slice(0)
    ref.current = copyForm.map((x) => {
      if (x.product_variant_sku === combination.sku) {
        return { ...x, minimal_stock: e.target.value }
      }

      return x
    })
    // setForm(
    //   copyForm.map((x) => {
    //     if (x.product_variant_sku === combination.sku) {
    //       return { ...x, minimal_stock: e.target.value }
    //     }
    
    //     return x
    //   })
    // )
  }

  const renderPriceSet = () => {
    if (currentCombination?.price_guid) {
      return (
        <span className='text-success' style={{ fontSize: 10 }}>
          Minimal stock sudah diset
        </span>
      )
    }
    return (
      <span className='text-danger' style={{ fontSize: 10 }}>
        Minimal stock belum diset
      </span>
    )
  }

  return (
    <div className='w-100 h-100 min-w-200px'>
      {/* <div className='d-flex flex-column align-items-center h-100'>
        {product.combination?.map((comb, i) => (
          <ProductMinimalStockCellItem
            isEnd={i < (product.combination || []).length - 1}
            combination={comb}
          />
        ))}
      </div> */}
      <input
        defaultValue={currentCombination?.minimal_stock}
        className='form-control py-3'
        // value={currentCombination?.minimal_stock}
        onChange={onChange}
      />
      {renderPriceSet()}
    </div>
  )
}

export { ProductMinimalStockCell }
