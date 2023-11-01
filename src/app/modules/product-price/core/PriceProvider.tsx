import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useEffect, useState} from 'react'
import {useQueryResponse} from './QueryResponseProvider'
import {ProductByVariant} from './_models'

type PriceContextProps = {
  selectedProduct: ProductByVariant | undefined
  selectProduct: (product: ProductByVariant | undefined) => void
}

const PriceContext = createContext<PriceContextProps>({
  selectedProduct: undefined,
  selectProduct: () => {},
})

const PriceProvider: FC<WithChildren> = ({children}) => {
  const {response} = useQueryResponse()
  const [selectedProduct, setSelectedProduct] = useState<ProductByVariant | undefined>(undefined)

  useEffect(() => {
    if (response) {
      const data = response?.response?.data

      // generate price form
      const forms: any[] = []
      data?.forEach((x) => {
        x?.combination?.forEach((v) => {
          const obj = {
            product_variant_sku: v.sku,
            // price
          }

          forms.push(obj)
        })
      })
    }
  }, [response])

  const selectProduct = (product: ProductByVariant | undefined) => {
    setSelectedProduct(product)
  }

  return (
    <PriceContext.Provider
      value={{
        selectedProduct,
        selectProduct,
      }}
    >
      {children}
    </PriceContext.Provider>
  )
}

const useProductPrice = () => useContext(PriceContext)

export {PriceProvider, useProductPrice}
