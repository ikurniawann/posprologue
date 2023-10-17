import {WithChildren} from '@/_metronic/helpers'
import {OptionType} from '@/_metronic/partials/content/dropdown-select/DropdownSelectAsyncPaginate'
import {createContext, FC, useCallback, useContext, useState} from 'react'
import {Collection} from '../../core/_models'
import {FormVariantProps} from '../components/ProductVariant'

type CollectionCheck = {
  toRemove?: string[]
  toAdd?: string[]
}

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
  checkCollections: (dataCollections: Collection[]) => CollectionCheck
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
  checkCollections: () => ({toAdd: [], toRemove: []}),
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
    generatedVariants?.forEach((combination, i) => {
      if (!combination?.sku) {
        isValid = false
      }
      if (!combination?.barcode) {
        isValid = false
      }
      if (!combination?.result?.length) {
        isValid = false
      }

      // check duplicate sku
      generatedVariants?.forEach((comb, idx) => {
        if (idx !== i) {
          if (combination?.sku === comb?.sku) {
            isValid = false
          }
          if (combination?.barcode === comb?.barcode) {
            isValid = false
          }
        }
      })
    })

    return isValid
  }, [generatedVariants])

  const checkCollections = useCallback(
    (dataCollections) => {
      const mappedCols = collections?.map((x) => x.value)
      const mappedIds = dataCollections?.map((x) => x.id)
      const toRemove: string[] = [],
        toAdd: string[] = []
      dataCollections?.forEach((coll) => {
        if (!mappedCols.includes(coll.id)) {
          // removed
          toRemove.push(coll.id_mapping)
        }
      })
      collections?.forEach((coll) => {
        if (!mappedIds.includes(coll.value)) {
          // new collection
          toAdd.push(coll.value)
        }
      })

      return {toRemove, toAdd}
    },
    [collections]
  )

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
        checkCollections,
      }}
    >
      {children}
    </ProductFormContext.Provider>
  )
}

const useProductForm = () => useContext(ProductFormContext)

export {ProductFormProvider, useProductForm}
