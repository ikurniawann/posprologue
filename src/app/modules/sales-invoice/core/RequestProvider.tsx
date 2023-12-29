import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'
import {Moment} from 'moment'

type SalesInvoicePrintRequestProps = {
  contentRef: any | null
  isDetail: Boolean | null
  setContentRef: (ref: React.LegacyRef<HTMLDivElement> | null) => void
  setDetail: (detail: Boolean | null) => void
}

const SalesInvoicePrintRequestContext = createContext<SalesInvoicePrintRequestProps>({
  contentRef: null, 
  isDetail: true,
  setContentRef: () => {},
  setDetail: () => {},
})

const SalesInvoicePrintProvider: FC<WithChildren> = ({children}) => {
  const [contentRef, setContentRef] = useState<any | null>(null)
  const [isDetail, setDetail] = useState<Boolean | null>(null)

  return (
    <SalesInvoicePrintRequestContext.Provider value={{contentRef, setContentRef, isDetail, setDetail}}>
      {children}
    </SalesInvoicePrintRequestContext.Provider>
  )
}

const useSalesInvoicePrint = () => useContext(SalesInvoicePrintRequestContext)

export {SalesInvoicePrintProvider, useSalesInvoicePrint}
