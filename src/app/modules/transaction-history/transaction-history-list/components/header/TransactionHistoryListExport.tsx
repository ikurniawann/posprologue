import {generateRandomString} from '@/_metronic/helpers'
import saveAs from 'file-saver'
import {FC, useState} from 'react'
import {Dropdown} from 'react-bootstrap'
import {FilterTransactionHistory} from '../../core/_models'
import {exportTransaction, exportTransactionWithProduct} from '../../core/_requests'

type Props = {
  filter: FilterTransactionHistory
}

const TransactionHistoryListExport: FC<Props> = ({filter}) => {
  const [showExportModal, setShowExportModal] = useState<boolean>(false)

  const handleExportWithProduct = async () => {
    const body = {
      set_outlet_guid: filter?.set_outlet_guid,
      param_outlet_guid: filter?.param_outlet_guid,
      set_date:
        Boolean(filter?.param_start_transaction_date) ||
        Boolean(filter?.param_end_transaction_date),
      from_date: filter?.param_start_transaction_date,
      end_date: filter?.param_end_transaction_date,
      set_status: filter?.set_status,
      param_status: filter?.param_status,
      set_status_closed_shift: filter?.set_is_closed,
      status_closed_shift: filter?.is_closed,
    }

    try {
      const response = await exportTransactionWithProduct(body)
      // response to blob
      const blob = new Blob([response.data], {type: response.headers['content-type']})
      // save to file
      saveAs(blob, generateRandomString(7) + '.xlsx') // Replace filename.ext with desired name
    } catch (error) {
      console.error('Error downloading file:', error)
      // Handle errors gracefully, e.g., display user-friendly messages
    }

    setShowExportModal(false)
  }

  const handleExportTransaction = async () => {
    const body = {
      set_outlet_guid: filter?.set_outlet_guid,
      param_outlet_guid: filter?.param_outlet_guid,
      set_date:
        Boolean(filter?.param_start_transaction_date) ||
        Boolean(filter?.param_end_transaction_date),
      from_date: filter?.param_start_transaction_date,
      end_date: filter?.param_end_transaction_date,
      set_status: filter?.set_status,
      param_status: filter?.param_status,
      set_status_closed_shift: filter?.set_is_closed,
      status_closed_shift: filter?.is_closed,
    }

    try {
      const response = await exportTransaction(body)
      // response to blob
      const blob = new Blob([response.data], {type: response.headers['content-type']})
      // save to file
      saveAs(blob, generateRandomString(7) + '.xlsx') // Replace filename.ext with desired name
    } catch (error) {
      console.error('Error downloading file:', error)
      // Handle errors gracefully, e.g., display user-friendly messages
    }

    setShowExportModal(false)
  }

  return (
    // <>
    //   <button
    //     type='button'
    //     className='btn btn-secondary ms-3'
    //     onClick={() => setShowExportModal(true)}
    //   >
    //     Export
    //   </button>
    //   <Modal show={showExportModal} onHide={() => setShowExportModal(false)} centered>
    //     <div className='modal-content d-flex justify-content-center align-items-center'>
    //     <div className='modal-header d-flex align-items-center d-flex flex-column text-dark fw-semibold fs-3'>
    //       <span>Export</span>
    //     </div>
    //       <div className='modal-body d-flex flex-row align-items-center'>
    //         <button
    //           type='button'
    //           className='btn btn-light-primary btn-active-primary me-5'
    //           onClick={handleExportTransaction}
    //         >
    //           Transaction
    //         </button>
    //         <button
    //           type='button'
    //           className='btn btn-light-primary btn-active-primary'
    //           onClick={handleExportWithProduct}
    //         >
    //           Transaction with Product
    //         </button>
    //       </div>
    //     </div>
    //   </Modal>
    // </>
    <>
      <Dropdown>
        <Dropdown.Toggle className='btn btn-secondary ms-3'>Export</Dropdown.Toggle>

        <Dropdown.Menu>
          <Dropdown.Item onClick={handleExportTransaction}>
            <i className='fa fa-download me-2'></i> {/* Font Awesome icon */}
            Transaction
          </Dropdown.Item>
          <Dropdown.Item onClick={handleExportWithProduct}>
            <i className='fa fa-download me-2'></i> {/* Font Awesome icon */}
            Transaction with Product
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </>
  )
}

export {TransactionHistoryListExport}
