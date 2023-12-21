import { WithChildren } from '@/_metronic/helpers'
import { createContext, FC, useContext, useState } from 'react'

type RawMaterialFormContextProps = {
  toDelete: any[]
  toCreate: any[]
  setToDelete: (items: any[]) => void
  setToCreate: (items: any[]) => void
}

const RawMaterialFormContext = createContext<RawMaterialFormContextProps>({
  toDelete: [],
  toCreate: [],
  setToDelete: () => {},
  setToCreate: () => {},
})

const RawMaterialFormProvider: FC<WithChildren> = ({children}) => {
  const [toDelete, setToDelete] = useState<any[]>([])
  const [toCreate, setToCreate] = useState<any[]>([])

  return (
    <RawMaterialFormContext.Provider value={{toDelete, toCreate, setToDelete, setToCreate}}>
      {children}
    </RawMaterialFormContext.Provider>
  )
}

const useRawMaterialForm = () => useContext(RawMaterialFormContext)

export { RawMaterialFormProvider, useRawMaterialForm }

