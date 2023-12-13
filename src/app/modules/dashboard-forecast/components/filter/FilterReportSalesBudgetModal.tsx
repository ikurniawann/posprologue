import { FC } from 'react'
import { Modal } from 'react-bootstrap'
import { FilterReportSalesBudgetForm } from './FilterReportSalesBudgetForm'
import { FilterReportSalesBudgetModalHeader } from './FilterReportSalesBudgetModalHeader'

type Props = {
  show: boolean
  closeModal: () => void
}

const FilterReportSalesBudgetModal: FC<Props> = ({show, closeModal}) => {
  return (
    <>
      <Modal className='modal fade' dialogClassName='modal-xl' show={show} onHide={closeModal}>
        <div className='modal-content'>
          <FilterReportSalesBudgetModalHeader closeModal={closeModal} />
          <div className='modal-body scroll-y'>
            <FilterReportSalesBudgetForm closeModal={closeModal} />
          </div>
        </div>
      </Modal>
    </>
  )
}

export { FilterReportSalesBudgetModal }

