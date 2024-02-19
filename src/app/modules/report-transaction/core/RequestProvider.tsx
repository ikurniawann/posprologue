import {WithChildren} from '@/_metronic/helpers'
import {createContext, FC, useContext, useState} from 'react'
import {Moment} from 'moment'
import { ReportTransaction } from './_models'

type ReportTransactionRequestProps = {
  contentRef: any | null
  start: Moment | null
  end: Moment | null
  isDetail: Boolean | null
  reportTransactionResponse: ReportTransaction | null
  isInit: Boolean | null
  setContentRef: (ref: React.LegacyRef<HTMLDivElement> | null) => void
  setStart: (date: Moment | null) => void
  setEnd: (date: Moment | null) => void
  setDetail: (detail: Boolean | null) => void
  setReportTransactionResponse: (reportTransaction: ReportTransaction | null) => void,
  setInit: (init: Boolean | null) => void
}

const ReportTransactionRequestContext = createContext<ReportTransactionRequestProps>({
  contentRef: null, 
  start: null,
  end: null,
  isDetail: true,
  reportTransactionResponse: null,
  isInit: false, 
  setContentRef: () => {},
  setStart: () => {},
  setEnd: () => {},
  setDetail: () => {},
  setReportTransactionResponse: () => {},
  setInit: () => {},
})

const ReportTransactionProvider: FC<WithChildren> = ({children}) => {
  const [contentRef, setContentRef] = useState<any | null>(null)
  const [start, setStart] = useState<Moment | null>(null)
  const [end, setEnd] = useState<Moment | null>(null)
  const [isDetail, setDetail] = useState<Boolean | null>(null)
  const [isInit, setInit] = useState<Boolean | null>(null)
  const [reportTransactionResponse, setReportTransactionResponse] = useState<ReportTransaction | null>(null)

  return (
    <ReportTransactionRequestContext.Provider value={{contentRef, setContentRef, start, end, setStart, setEnd, isDetail, setDetail, reportTransactionResponse, setReportTransactionResponse, isInit, setInit}}>
      {children}
    </ReportTransactionRequestContext.Provider>
  )
}

const useReportTransaction = () => useContext(ReportTransactionRequestContext)

export {ReportTransactionProvider, useReportTransaction}
