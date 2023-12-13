import { KTIcon } from '@/_metronic/helpers/components/KTIcon'
import { useFilterReportTrendAnalysis } from '../../core/FilterReportTrendAnalysisProvider'

const ReportTrendAnalysisListToolbar = () => {
  const {handleShowModal} = useFilterReportTrendAnalysis()
  return (
    <div className='d-flex justify-content-end py-3 me-8'>
      <button
        type='button'
        className='btn btn-light-primary'
        data-kt-menu-trigger='click'
        data-kt-menu-placement='bottom-end'
        onClick={() => handleShowModal()}
      >
        <KTIcon iconName='filter' className='fs-2' />
        Filter
      </button>
    </div>
  )
}

export { ReportTrendAnalysisListToolbar }

