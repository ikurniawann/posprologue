import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'
import {Moment} from 'moment'

type BalanceSheetRequestProps = {
  start: Moment | null
  end: Moment | null
  setStart: (date: Moment | null) => void
  setEnd: (date: Moment | null) => void
}

const BalanceSheetRequestContext = createContext<BalanceSheetRequestProps>({
  start: null,
  end: null,
  setStart: () => {},
  setEnd: () => {},
})

const BalanceSheetProvider: FC<WithChildren> = ({children}) => {
  const [start, setStart] = useState<Moment | null>(null)
  const [end, setEnd] = useState<Moment | null>(null)

  return (
    <BalanceSheetRequestContext.Provider value={{start, end, setStart, setEnd}}>
      {children}
    </BalanceSheetRequestContext.Provider>
  )
}

const useBalanceSheet = () => useContext(BalanceSheetRequestContext)

export {BalanceSheetProvider, useBalanceSheet}
