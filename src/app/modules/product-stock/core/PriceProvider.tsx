import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'
import {Product} from './_models'

type PriceContextProps = {
  selectedProduct: Product | undefined
  selectProduct: (product: Product | undefined) => void
  selectedOutlet: any
  setSelectedOutlet: (outlet: any) => void
}

const PriceContext = createContext<PriceContextProps>({
  selectedProduct: undefined,
  selectProduct: () => {},
  selectedOutlet: undefined,
  setSelectedOutlet: () => {},
})

const PriceProvider: FC<WithChildren> = ({children}) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | undefined>(undefined)
  const [selectedOutlet, setSelectedOutlet] = useState<any>()

  const selectProduct = (product: Product | undefined) => {
    setSelectedProduct(product)
  }
  return (
    <PriceContext.Provider
      value={{
        selectedProduct,
        selectProduct,
        selectedOutlet,
        setSelectedOutlet,
      }}
    >
      {children}
    </PriceContext.Provider>
  )
}

const useProductPrice = () => useContext(PriceContext)

export {PriceProvider, useProductPrice}
