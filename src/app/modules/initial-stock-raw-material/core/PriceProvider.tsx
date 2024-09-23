import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useEffect, useMemo, useState} from 'react'
import {useQueryResponse} from './QueryResponseProvider'
import {removeDots} from '@/app/utils'

type PriceContextProps = {
  selectedOutlet: any
  setSelectedOutlet: (outlet: any) => void
  form: any[]
  setForm: (form: any[]) => void
  isFormValid: boolean
}

const PriceContext = createContext<PriceContextProps>({
  form: [],
  setForm: () => {},
  isFormValid: false,
  selectedOutlet: undefined,
  setSelectedOutlet: () => {},
})

const PriceProvider: FC<WithChildren> = ({children}) => {
  const {response} = useQueryResponse()
  const [form, setForm] = useState<any[]>([])
  const [selectedOutlet, setSelectedOutlet] = useState<any>()

  useEffect(() => {
    if (response && form.length === 0) {
      const data = response?.response?.data
      // generate price form
      const forms: any[] = []
      data?.forEach((v) => {
        const obj: any = {
          guid: v.guid,
          name: v.name,
          price: v.price,
          outlet_id: selectedOutlet?.value,
          outlet_name: selectedOutlet?.label,
          minimal_stock: v.minimal_stock,
          is_add: !Boolean(v.price !== null),
          is_add_stock: !Boolean(v.minimal_stock !== null),
          raw_material_price_id: v.raw_material_price_id,
          conversion: v.conversion,
          small_unit_id: v.small_unit_id,
          small_unit_name: v.small_unit_name,
        }

        if (obj.price && obj.conversion) {
          obj.price = Math.round(obj.price * obj.conversion)
        }

        forms.push(obj)
      })
      console.log({forms})
      // console.log({forms})
      setForm(forms)
    }
  }, [response])

  const isFormValid = useMemo(() => {
    let isValid = true
    let isAllEmpty = true
    form.forEach((x) => {
      /**
       * jika sudah ada yang diisi, tapi yang lain tidak diisi, maka form tidak valid
       */

      if (
        parseInt(removeDots(x.price?.toString())) >= 0 ||
        parseInt(removeDots(x.minimal_stock?.toString())) >= 0
      ) {
        // console.log({x})
        if (!x.minimal_stock?.toString().length || !x.price?.toString().length) {
          isValid = false
        } else {
          isAllEmpty = false
        }
      }

      /**
       * jika form masih kosong, tidak create/update apapun, button submit didisable
       */
    })

    return !isAllEmpty && isValid
  }, [form])

  return (
    <PriceContext.Provider
      value={{
        selectedOutlet,
        setSelectedOutlet,
        form,
        setForm,
        isFormValid,
      }}
    >
      {children}
    </PriceContext.Provider>
  )
}

const useProductPrice = () => useContext(PriceContext)

export {PriceProvider, useProductPrice}
