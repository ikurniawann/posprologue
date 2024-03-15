import {FC, useCallback, useMemo} from 'react'
import {useProductPrice} from '../../../core/PriceProvider'

type Props = {
  product: any
}

const ProductShowCell: FC<Props> = ({product}) => {
  const {form, setForm} = useProductPrice()
  const combination = product.combination.find((x) => x.sku === product.alt_combination?.sku)

  const currentCombination = useMemo(() => {
    const comb = form.find((x) => x.product_variant_sku === combination.sku)
    return comb
  }, [form])

  const onChange = useCallback(
    (e) => {
      const copyForm = form.slice(0)
      setForm(
        copyForm.map((x) => {
          if (x.product_variant_sku === combination.sku) {
            return {...x, [e.target.name]: e.target.checked}
          }

          return x
        })
      )
    },
    [form]
  )

  return (
    <>
      <div className='min-w-125px'>
        <div className='d-flex flex-row align-items-center'>
          <input
            type='checkbox'
            defaultChecked={currentCombination?.is_online}
            name='is_online'
            id={`${currentCombination?.price_guid}--online`}
            onChange={onChange}
          />
          <label htmlFor={`${currentCombination?.price_guid}--online`} className='ms-3'>
            Show Online
          </label>
        </div>
        <div className='d-flex flex-row align-items-center'>
          <input
            type='checkbox'
            defaultChecked={currentCombination?.is_offline}
            name='is_offline'
            id={`${currentCombination?.price_guid}--offline`}
            onChange={onChange}
          />
          <label htmlFor={`${currentCombination?.price_guid}--offline`} className='ms-3'>
            Show Offline
          </label>
        </div>
      </div>
    </>
  )
}

export {ProductShowCell}
