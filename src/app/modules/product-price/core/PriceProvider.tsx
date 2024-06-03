import {capitalizeFirst} from '@/app/utils'
import {WithChildren} from '@/_metronic/helpers'
import {FormikProvider, useFormik} from 'formik'
import {
  createContext,
  FC,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import {FilterProductTreatment, ProductTreatmentRequest} from '../../order/core/_models'
import {useQueryResponse} from './QueryResponseProvider'
import {initialFilterProductByVariant, ProductByVariant} from './_models'

type PriceContextProps = {
  selectedProduct: ProductByVariant | undefined
  selectProduct: (product: ProductByVariant | undefined) => void
  selectedOutlet: any
  setSelectedOutlet: (outlet: any) => void
  form: any[]
  setForm: (form: any[]) => void
  isFormValid: boolean
  ref: any
  priceSellRef: any
  checkForm: () => void,
  itemSku: any,
  setItemSku: (sku: any) => void
}

const PriceContext = createContext<PriceContextProps>({
  selectedProduct: undefined,
  selectProduct: () => {},
  form: [],
  setForm: () => {},
  isFormValid: false,
  selectedOutlet: undefined,
  setSelectedOutlet: () => {},
  ref: null,
  priceSellRef: null,
  checkForm: () => {},
  itemSku: undefined,
  setItemSku: () => {}
})

const PriceProvider: FC<WithChildren> = ({children}) => {
  const {response} = useQueryResponse()
  const [selectedProduct, setSelectedProduct] = useState<ProductByVariant | undefined>(undefined)
  const [form, setForm] = useState<any[]>([])
  const [selectedOutlet, setSelectedOutlet] = useState<any>()
  const [itemSku, setItemSku] = useState<any>()

  const formRef = useRef<any>(null)
  const priceSellRef = useRef<any>()

  const formikPriceForm = useFormik({
    initialValues: {
      data: [],
    },
    onSubmit: (values: any) => {
      //
    },
    validateOnChange: false,
    validateOnBlur: true,
  })

  useEffect(() => {
    if (response && form.length === 0) {
      const data = response?.response?.data

      // generate price form
      const forms: any[] = []
      data?.forEach((x) => {
        x?.combination?.forEach((v) => {
          const obj: any = {
            product_variant_sku: v.sku,
            price_guid: undefined,
            price: '',
            sell_price: '',
            hpp: '',
            discount: '',
            discount_type: {value: 'decimal', label: 'Nominal'},
            minimal_stock: '',
            is_online: false,
            is_offline: false,
          }

          if (v.price) {
            const price = v.price?.[0]
            obj.price_guid = price?.id
            obj.price = price?.price
            obj.hpp = price?.hpp
            obj.sell_price = price?.sell_price
            obj.discount = price?.discount
            obj.discount_type = {
              label:
                price?.discount_type === 'decimal'
                  ? 'Nominal'
                  : capitalizeFirst(price?.discount_type || ''),
              value: price?.discount_type,
            }
            obj.minimal_stock = price?.minimal_stock
            obj.is_online = price?.is_online
            obj.is_offline = price?.is_offline
          }

          forms.push(obj)
        })
      })
      if (!formRef.current) {
        formRef.current = forms
      }
      setForm(forms)

      formikPriceForm.setFieldValue('data', forms)
    }
  }, [response])

  const isFormValid = useMemo(() => {
    let isValid = true
    let isAllEmpty = true
    form.forEach((x) => {
      /**
       * jika sudah ada yang diisi, tapi yang lain tidak diisi, maka form tidak valid
       */
      if (x.price || x.hpp || x.discount || x.minimal_stock) {
        if (
          !x.hpp?.toString().length ||
          !x.discount?.toString().length ||
          !x.minimal_stock?.toString().length
        ) {
          isValid = false
        } else {
          isAllEmpty = false
        }
      }
      // if (x.price || x.sell_price || x.hpp || x.discount || x.minimal_stock) {
      //   isAllEmpty = false
      // }
      // if (!x.price) {
      //   isValid = false
      // }

      /**
       * jika form masih kosong, tidak create/update apapun, button submit didisable
       */
    })

    return !isAllEmpty && isValid
  }, [form])

  const checkForm = () => {
    let isValid = true
    let isAllEmpty = true
    formRef.current.forEach((x) => {
      /**
       * jika sudah ada yang diisi, tapi yang lain tidak diisi, maka form tidak valid
       */
      if (x.price || x.hpp || x.discount || x.minimal_stock) {
        if (
          !x.hpp?.toString().length ||
          !x.discount?.toString().length ||
          !x.minimal_stock?.toString().length
        ) {
          isValid = false
        } else {
          isAllEmpty = false
        }
      }
      // if (x.price || x.sell_price || x.hpp || x.discount || x.minimal_stock) {
      //   isAllEmpty = false
      // }
      // if (!x.price) {
      //   isValid = false
      // }

      /**
       * jika form masih kosong, tidak create/update apapun, button submit didisable
       */
    })

    return !isAllEmpty && isValid
  }

  const selectProduct = (product: ProductByVariant | undefined) => {
    setSelectedProduct(product)
  }

  return (
    <PriceContext.Provider
      value={{
        selectedProduct,
        selectProduct,
        selectedOutlet,
        setSelectedOutlet,
        form,
        setForm,
        isFormValid,
        ref: formRef,
        checkForm,
        priceSellRef,
        itemSku,
        setItemSku
      }}
    >
      <FormikProvider value={formikPriceForm}>{children}</FormikProvider>
    </PriceContext.Provider>
  )
}

const useProductPrice = () => useContext(PriceContext)

export {PriceProvider, useProductPrice}
