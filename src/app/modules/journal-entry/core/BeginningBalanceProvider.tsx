import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'

type BeginningBalanceContextProps = {
  accountCurrents: any
  setAccountCurrents: (accountCurrents: any) => void
}

const BeginningBalanceContext = createContext<BeginningBalanceContextProps>({
  accountCurrents: [],
  setAccountCurrents: () => {},
})

const BeginningBalanceProvider: FC<WithChildren> = ({children}) => {
  const [accountCurrents, setAccountCurrents] = useState<any[]>([])

  return (
    <BeginningBalanceContext.Provider
      value={{
        accountCurrents,
        setAccountCurrents,
      }}
    >
      {children}
    </BeginningBalanceContext.Provider>
  )
}

const useBeginningBalance = () => useContext(BeginningBalanceContext)

export {BeginningBalanceProvider, useBeginningBalance}
