import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'
import {Moment} from 'moment'

type ProfitLossRequestProps = {
  start: Moment | null
  end: Moment | null
  setStart: (date: Moment | null) => void
  setEnd: (date: Moment | null) => void
}

const ProfitLossRequestContext = createContext<ProfitLossRequestProps>({
  start: null,
  end: null,
  setStart: () => {},
  setEnd: () => {},
})

const ProfitLossProvider: FC<WithChildren> = ({children}) => {
  const [start, setStart] = useState<Moment | null>(null)
  const [end, setEnd] = useState<Moment | null>(null)

  return (
    <ProfitLossRequestContext.Provider value={{start, end, setStart, setEnd}}>
      {children}
    </ProfitLossRequestContext.Provider>
  )
}

const useProfitLoss = () => useContext(ProfitLossRequestContext)

export {ProfitLossProvider, useProfitLoss}
