import { FC, useCallback, useMemo } from 'react'
import { useProductPrice } from '../../../core/PriceProvider'

type Props = {
  product: any
}

const ProductShowCell: FC<Props> = ({ product }) => {
  const { form, setForm, ref } = useProductPrice()
  const combination = product.combination.find((x) => x.sku === product.alt_combination?.sku)

  const currentCombination = useMemo(() => {
    const comb = form.find((x) => x.product_variant_sku === combination.sku)
    return comb
  }, [form])

  const currentIndex = useMemo(() => {
    const comb = form.findIndex((x) => x.product_variant_sku === combination.sku)
    return comb
  }, [form])

  const renderPriceSet = () => {
    if (currentCombination?.price_guid) {
      return true
    }
    return false
  }

  return (
    <>
      {
        renderPriceSet() ? (
          <div className='min-w-125px'>
            <div className='d-flex flex-row align-items-center'>
              <input
                type='checkbox'
                // defaultChecked={currentCombination?.is_online}
                defaultChecked={ref?.current?.[currentIndex]?.is_online}
                name='is_online'
                id={`${currentCombination?.price_guid}--online`}
                onClick={(e) => {
                  // const copyForm = form.slice(0)
                  ref.current = ref.current.map((x) => {
                    if (x.product_variant_sku === combination.sku) {
                      return { ...x, is_online: !x.is_online }
                    }

                    return x
                  })
                  console.log({ ref: ref.current })
                  // setForm(
                  //   copyForm.map((x) => {
                  //     if (x.product_variant_sku === combination.sku) {
                  //       return { ...x, [e.target.name]: e.target.checked }
                  //     }
                  //
                  //     return x
                  //   })
                  // )
                }}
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
                onClick={(e) => {
                  // const copyForm = form.slice(0)
                  ref.current = ref.current.map((x) => {
                    if (x.product_variant_sku === combination.sku) {
                      return { ...x, is_offline: !x.is_offline }
                    }

                    return x
                  })
                  console.log({ ref: ref.current })
                  // setForm(
                  //   copyForm.map((x) => {
                  //     if (x.product_variant_sku === combination.sku) {
                  //       return { ...x, [e.target.name]: e.target.checked }
                  //     }
                  //
                  //     return x
                  //   })
                  // )
                }}
              />
              <label htmlFor={`${currentCombination?.price_guid}--offline`} className='ms-3'>
                Show Offline
              </label>
            </div>
          </div>
        ) : ''
      }
    </>
  )
}

export { ProductShowCell }
