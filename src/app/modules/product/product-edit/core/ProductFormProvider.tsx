import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'
import {FormVariantProps} from '../components/ProductVariant'

type ProductFormContextProps = {
  generalFormValid: boolean
  generalFormValue: any
  generatedVariants: any[]
  isVariantGenerated: boolean
  formVariant: any[]
  collections: any[]
  updateGeneralFormValue: (formValue: any) => void
  updateGeneralFormValid: (isValid: boolean) => void
  updateGeneratedVariants: (variants: any[]) => void
  setIsVariantGenerated: (isGenerated: boolean) => void
  setFormVariant: (variant: any) => void
  updateCollections: (collections: any[]) => void
}

const initialFormVariant: Array<FormVariantProps> = [
  {
    variantType: undefined,
    variants: [],
    sku: '',
    barcode: '',
  },
]

const productFormContextInitial: ProductFormContextProps = {
  generalFormValid: false,
  generalFormValue: null,
  generatedVariants: [],
  isVariantGenerated: false,
  formVariant: initialFormVariant,
  collections: [],
  updateGeneralFormValue: () => {},
  updateGeneralFormValid: () => {},
  updateGeneratedVariants: () => {},
  setIsVariantGenerated: () => {},
  setFormVariant: () => {},
  updateCollections: () => {},
}

const ProductFormContext = createContext<ProductFormContextProps>(productFormContextInitial)

const ProductFormProvider: FC<WithChildren> = ({children}) => {
  const [generalFormValid, setGeneralFormValid] = useState<boolean>(false)
  const [generalFormValue, setGeneralFormValue] = useState<any>(null)
  const [generatedVariants, setGeneratedVariants] = useState<any[]>([])
  const [isVariantGenerated, setIsVariantGenerated] = useState<boolean>(false)
  const [formVariant, setFormVariant] = useState(initialFormVariant)
  const [collections, setCollections] = useState<any[]>([])

  const updateGeneralFormValue = (newValue) => {
    setGeneralFormValue(newValue)
  }

  const updateGeneralFormValid = (isValid) => {
    setGeneralFormValid(isValid)
  }

  const updateGeneratedVariants = (variants) => {
    setGeneratedVariants(variants)
  }

  const updateCollections = (collections: any[]) => {
    setCollections(collections)
  }

  return (
    <ProductFormContext.Provider
      value={{
        generalFormValid,
        generalFormValue,
        generatedVariants,
        isVariantGenerated,
        formVariant,
        collections,
        updateGeneralFormValid,
        updateGeneralFormValue,
        updateGeneratedVariants,
        setIsVariantGenerated,
        setFormVariant,
        updateCollections,
      }}
    >
      {children}
    </ProductFormContext.Provider>
  )
}

const useProductForm = () => useContext(ProductFormContext)

export {ProductFormProvider, useProductForm}
