import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useCallback, useContext, useState} from 'react'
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
  isGeneratedVariantsValid: () => boolean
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
  isGeneratedVariantsValid: () => false,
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

  const isGeneratedVariantsValid = useCallback(() => {
    if (!generatedVariants) {
      /**
       * if generated variant is undefined, it will send empty array when create
       */
      return true
    }

    let isValid = true
    generatedVariants?.forEach((combination) => {
      if (!combination?.sku) {
        isValid = false
      }
      if (!combination?.barcode) {
        isValid = false
      }
      if (!combination?.result?.length) {
        isValid = false
      }
    })

    return isValid
  }, [generatedVariants])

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
        isGeneratedVariantsValid,
      }}
    >
      {children}
    </ProductFormContext.Provider>
  )
}

const useProductForm = () => useContext(ProductFormContext)

export {ProductFormProvider, useProductForm}
