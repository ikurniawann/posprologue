import {FC, useMemo} from 'react'
import {useProductPrice} from '../../../core/PriceProvider'
import {VariantCombination} from '../../../core/_models'

type Props = {
  isEnd: boolean
  combination: VariantCombination
}

const ProductMinimalStockCellItem: FC<Props> = ({isEnd, combination}) => {
  const {form, setForm} = useProductPrice()

  const currentCombination = useMemo(() => {
    const comb = form.find((x) => x.product_variant_sku === combination.sku)
    return comb
  }, [form])

  const onChange = (e) => {
    const copyForm = form.slice(0)
    setForm(
      copyForm.map((x) => {
        if (x.product_variant_sku === combination.sku) {
          return {...x, minimal_stock: e.target.value}
        }

        return x
      })
    )
  }

  const renderPriceSet = () => {
    if (currentCombination?.price_guid) {
      return (
        <span className='text-success' style={{fontSize: 10}}>
          Minimal stock sudah diset
        </span>
      )
    }
    return (
      <span className='text-danger' style={{fontSize: 10}}>
        Minimal stock belum diset
      </span>
    )
  }

  if (isEnd) {
    return (
      <div
        className='border-bottom-dashed w-100 p-3 d-flex flex-column justify-content-center'
        style={{borderColor: '#ccc', borderWidth: '1px', flex: 1}}
      >
        <input
          className='form-control py-2'
          value={currentCombination?.minimal_stock}
          onChange={onChange}
        />
        {renderPriceSet()}
      </div>
    )
  }
  return (
    <div className='w-100 p-3 d-flex flex-column justify-content-center' style={{flex: 1}}>
      <input
        className='form-control py-2'
        value={currentCombination?.minimal_stock}
        onChange={onChange}
      />

      {renderPriceSet()}
    </div>
  )
}

export {ProductMinimalStockCellItem}
