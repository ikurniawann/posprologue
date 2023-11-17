import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'
import {Product} from './_models'

type StockContextProps = {
  selectedProduct: Product | undefined
  selectProduct: (product: Product | undefined) => void
  selectedOutlet: any
  setSelectedOutlet: (outlet: any) => void
}

const StockContext = createContext<StockContextProps>({
  selectedProduct: undefined,
  selectProduct: () => {},
  selectedOutlet: undefined,
  setSelectedOutlet: () => {},
})

const StockProvider: FC<WithChildren> = ({children}) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | undefined>(undefined)
  const [selectedOutlet, setSelectedOutlet] = useState<any>()

  const selectProduct = (product: Product | undefined) => {
    setSelectedProduct(product)
  }
  return (
    <StockContext.Provider
      value={{
        selectedProduct,
        selectProduct,
        selectedOutlet,
        setSelectedOutlet,
      }}
    >
      {children}
    </StockContext.Provider>
  )
}

const useProductStock = () => useContext(StockContext)

export {StockProvider, useProductStock}
