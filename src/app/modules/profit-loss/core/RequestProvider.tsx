import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'
import {Moment} from 'moment'

type ProfitLossRequestProps = {
  start: Moment | null
  end: Moment | null
  income: number | null
  setStart: (date: Moment | null) => void
  setEnd: (date: Moment | null) => void
  setIncome: (cost: number) => void
}

const ProfitLossRequestContext = createContext<ProfitLossRequestProps>({
  start: null,
  end: null,
  income: null,
  setStart: () => {},
  setEnd: () => {},
  setIncome: () => {},
})

const ProfitLossProvider: FC<WithChildren> = ({children}) => {
  const [start, setStart] = useState<Moment | null>(null)
  const [end, setEnd] = useState<Moment | null>(null)
  const [income, setIncome] = useState<number | null>(null)

  return (
    <ProfitLossRequestContext.Provider value={{start, end, income, setStart, setEnd, setIncome}}>
      {children}
    </ProfitLossRequestContext.Provider>
  )
}

const useProfitLoss = () => useContext(ProfitLossRequestContext)

export {ProfitLossProvider, useProfitLoss}
