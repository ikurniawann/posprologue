import saveAs from 'file-saver';
import { FC } from 'react';
import { generateRandomString } from '@/_metronic/helpers';
import { exportTransaction } from '../../core/_requests';
import { FilterTransactionHistory } from '../../core/_models';

type Props = {
  filter: FilterTransactionHistory
}

const TransactionHistoryListExport: FC<Props> = ({ filter }) => {

  
  const handleExport = async () => {
    const body = {
      set_outlet_guid: filter?.set_outlet_guid,
      param_outlet_guid: filter?.param_outlet_guid,
      set_date: Boolean(filter?.param_start_transaction_date) || Boolean(filter?.param_end_transaction_date),
      from_date: filter?.param_start_transaction_date,
      end_date: filter?.param_end_transaction_date,
      set_status: filter?.set_status,
      param_status: filter?.param_status,
      set_status_closed_shift: filter?.set_is_closed,
      status_closed_shift: filter?.is_closed
    }

    try {
      const response = await exportTransaction(body)
      // response to blob
      const blob = new Blob([response.data], { type: response.headers['content-type'] })
      // save to file
      saveAs(blob, generateRandomString(7) + '.xlsx') // Replace filename.ext with desired name
    } catch (error) {
      console.error('Error downloading file:', error)
      // Handle errors gracefully, e.g., display user-friendly messages
    }
  };

  return (
    <>
      <button
        type='button'
        className='btn btn-secondary ms-3'
        onClick={handleExport}
      >
        {/* <KTIcon iconName='filter' className='fs-2' /> */}
        Export
      </button>

    </>
  )
}

export { TransactionHistoryListExport }

