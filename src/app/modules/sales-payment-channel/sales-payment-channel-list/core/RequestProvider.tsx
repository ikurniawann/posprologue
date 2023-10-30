import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'
import {Moment} from 'moment'

type SalesPaymentChannelRequestProps = {
  start: Moment | null
  end: Moment | null
  setStart: (date: Moment | null) => void
  setEnd: (date: Moment | null) => void
}

const SalesPaymentChannelRequestContext = createContext<SalesPaymentChannelRequestProps>({
  start: null,
  end: null,
  setStart: () => {},
  setEnd: () => {},
})

const SalesPaymentChannelProvider: FC<WithChildren> = ({children}) => {
  const [start, setStart] = useState<Moment | null>(null)
  const [end, setEnd] = useState<Moment | null>(null)

  return (
    <SalesPaymentChannelRequestContext.Provider value={{start, end, setStart, setEnd}}>
      {children}
    </SalesPaymentChannelRequestContext.Provider>
  )
}

const useSalesPaymentChannel = () => useContext(SalesPaymentChannelRequestContext)

export {SalesPaymentChannelProvider, useSalesPaymentChannel}
