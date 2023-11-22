import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'

type DynamicFormContextProps = {
  toDelete: any[]
  toCreate: any[]
  setToDelete: (items: any[]) => void
  setToCreate: (items: any[]) => void
}

const DynamicFormContext = createContext<DynamicFormContextProps>({
  toDelete: [],
  toCreate: [],
  setToDelete: () => {},
  setToCreate: () => {},
})

const DynamicFormProvider: FC<WithChildren> = ({children}) => {
  const [toDelete, setToDelete] = useState<any[]>([])
  const [toCreate, setToCreate] = useState<any[]>([])

  return (
    <DynamicFormContext.Provider value={{toDelete, toCreate, setToDelete, setToCreate}}>
      {children}
    </DynamicFormContext.Provider>
  )
}

const useDynamicForm = () => useContext(DynamicFormContext)

export {DynamicFormProvider, useDynamicForm}
