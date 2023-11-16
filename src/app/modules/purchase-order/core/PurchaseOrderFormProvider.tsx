import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'

type PurchaseOrderFormContextProps = {
  toDelete: any[]
  toCreate: any[]
  setToDelete: (items: any[]) => void
  setToCreate: (items: any[]) => void
}

const PurchaseOrderFormContext = createContext<PurchaseOrderFormContextProps>({
  toDelete: [],
  toCreate: [],
  setToDelete: () => {},
  setToCreate: () => {},
})

const PurchaseOrderFormProvider: FC<WithChildren> = ({children}) => {
  const [toDelete, setToDelete] = useState<any[]>([])
  const [toCreate, setToCreate] = useState<any[]>([])

  return (
    <PurchaseOrderFormContext.Provider value={{toDelete, toCreate, setToDelete, setToCreate}}>
      {children}
    </PurchaseOrderFormContext.Provider>
  )
}

const usePurchaseOrderForm = () => useContext(PurchaseOrderFormContext)

export {PurchaseOrderFormProvider, usePurchaseOrderForm}
