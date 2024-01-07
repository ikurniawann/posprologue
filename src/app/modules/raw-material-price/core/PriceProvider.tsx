import {capitalizeFirst} from '@/app/utils'
import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useEffect, useMemo, useState} from 'react'
import {FilterProductTreatment, ProductTreatmentRequest} from '../../order/core/_models'
import {useQueryResponse} from './QueryResponseProvider'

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
          is_add: !Boolean(v.price),
          is_add_stock: !Boolean(v.minimal_stock),
          raw_material_price_id: v.raw_material_price_id,
          conversion: v.conversion
        }

        obj.price = obj.price * obj.conversion

        forms.push(obj)
      })
      // console.log(forms)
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
      if (x.price || x.sell_price || x.hpp || x.discount || x.minimal_stock) {
        isAllEmpty = false
        if (!x.price || !x.sell_price || !x.hpp || !x.discount || !x.minimal_stock) {
          // isValid = false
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
