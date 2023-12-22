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
  setContentRef: (ref: React.LegacyRef<HTMLDivElement> | null) => void
  setStart: (date: Moment | null) => void
  setEnd: (date: Moment | null) => void
  setDetail: (detail: Boolean | null) => void
  setReportTransactionResponse: (reportTransaction: ReportTransaction | null) => void
}

const ReportTransactionRequestContext = createContext<ReportTransactionRequestProps>({
  contentRef: null, 
  start: null,
  end: null,
  isDetail: true,
  reportTransactionResponse: null,
  setContentRef: () => {},
  setStart: () => {},
  setEnd: () => {},
  setDetail: () => {},
  setReportTransactionResponse: () => {},
})

const ReportTransactionProvider: FC<WithChildren> = ({children}) => {
  const [contentRef, setContentRef] = useState<any | null>(null)
  const [start, setStart] = useState<Moment | null>(null)
  const [end, setEnd] = useState<Moment | null>(null)
  const [isDetail, setDetail] = useState<Boolean | null>(null)
  const [reportTransactionResponse, setReportTransactionResponse] = useState<ReportTransaction | null>(null)

  return (
    <ReportTransactionRequestContext.Provider value={{contentRef, setContentRef, start, end, setStart, setEnd, isDetail, setDetail, reportTransactionResponse, setReportTransactionResponse}}>
      {children}
    </ReportTransactionRequestContext.Provider>
  )
}

const useReportTransaction = () => useContext(ReportTransactionRequestContext)

export {ReportTransactionProvider, useReportTransaction}
