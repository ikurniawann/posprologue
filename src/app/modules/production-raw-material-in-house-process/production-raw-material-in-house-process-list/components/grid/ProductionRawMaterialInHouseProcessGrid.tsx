import {KTCard, QUERIES} from '@/_metronic/helpers'
import {
  summaryFinished,
  summaryPartial,
} from '@/app/modules/production-raw-material-in-house/core/_request'
import {formatRupiah} from '@/app/utils'
import moment from 'moment'
import {useMemo} from 'react'
import {useQuery} from 'react-query'
import {summaryInProcess} from '../../../core/_request'
import {useProductionRawMaterialInHouseProcessRequest} from '../../../core/_store'

const ProductionRawMaterialInHouseProcessGrid = () => {
  const {state} = useProductionRawMaterialInHouseProcessRequest()

  const {data: summaryProcessData} = useQuery(
    `${QUERIES.PRODUCTION_RAW_MATERIAL_IN_HOUSE_PROCESS_SUMMARY_IN_PROCESS}-${JSON.stringify(
      state
    )}`,
    () => {
      return summaryInProcess({
        start_date_from: moment(state.filter?.start_date_from).format('yyyy-MM-DD'),
        start_date_to: moment(state.filter?.start_date_to).format('yyyy-MM-DD'),
      })
    }
  )

  const gridSummaryProcess = useMemo(() => {
    if (summaryProcessData?.response?.data) {
      return summaryProcessData?.response?.data
    }

    return {count: 0, grand_total: 0}
  }, [summaryProcessData])

  const {data: summaryPartialData} = useQuery(
    `${QUERIES.PRODUCTION_RAW_MATERIAL_IN_HOUSE_PROCESS_SUMMARY_PARTIAL}-${JSON.stringify(state)}`,
    () => {
      return summaryPartial({
        start_date_from: moment(state.filter?.start_date_from).format('yyyy-MM-DD'),
        start_date_to: moment(state.filter?.start_date_to).format('yyyy-MM-DD'),
      })
    }
  )

  const gridSummaryPartial = useMemo(() => {
    if (summaryPartialData?.response?.data) {
      return summaryPartialData?.response?.data
    }

    return {count: 0, grand_total: 0}
  }, [summaryPartialData])

  const {data: summaryFinishedData} = useQuery(
    `${QUERIES.PRODUCTION_RAW_MATERIAL_IN_HOUSE_PROCESS_SUMMARY_FINISHED}-${JSON.stringify(state)}`,
    () => {
      return summaryFinished({
        start_date_from: moment(state.filter?.start_date_from).format('yyyy-MM-DD'),
        start_date_to: moment(state.filter?.start_date_to).format('yyyy-MM-DD'),
      })
    }
  )

  const gridSummaryFinished = useMemo(() => {
    if (summaryFinishedData?.response?.data) {
      return summaryFinishedData?.response?.data
    }

    return {count: 0, grand_total: 0}
  }, [summaryFinishedData])

  return (
    <div className='row px-10 pt-6'>
      <div className='col-6 col-md-4 mb-6'>
        <KTCard className='shadow-wit-2 p-5'>
          <div className='d-flex flex-row align-items-center'>
            <i className='bi bi-repeat fs-1' />
            <div className='d-flex flex-column align-items-end w-100'>
              <span className='mb-3 badge badge-primary'>In Process</span>
              <h3>IDR {formatRupiah(gridSummaryProcess?.grand_total || 0)}</h3>
              <p className='mb-0'>from {gridSummaryProcess?.count || 0} documents</p>
            </div>
          </div>
        </KTCard>
      </div>
      <div className='col-6 col-md-4 mb-6'>
        <KTCard className='shadow-wit-2 p-5'>
          <div className='d-flex flex-row align-items-center'>
            <i className='bi bi-credit-card fs-1' />
            <div className='d-flex flex-column align-items-end w-100'>
              <p className='mb-3 badge badge-warning'>Partial</p>
              <h3>IDR {formatRupiah(gridSummaryPartial?.grand_total || 0)}</h3>
              <p className='mb-0'>from {gridSummaryPartial?.count || 0} documents</p>
            </div>
          </div>
        </KTCard>
      </div>
      <div className='col-6 col-md-4 mb-6'>
        <KTCard className='shadow-wit-2 p-5'>
          <div className='d-flex flex-row align-items-center'>
            <i className='bi bi-currency-dollar fs-1' />
            <div className='d-flex flex-column align-items-end w-100'>
              <p className='mb-3 badge badge-success'>Finished</p>
              <h3>IDR {formatRupiah(gridSummaryFinished?.grand_total || 0)}</h3>
              <p className='mb-0'>from {gridSummaryFinished?.count || 0} documents</p>
            </div>
          </div>
        </KTCard>
      </div>
    </div>
  )
}

export {ProductionRawMaterialInHouseProcessGrid}
