import saveAs from 'file-saver';
import { FC } from 'react';
import { generateRandomString } from '@/_metronic/helpers';
import { exportTopProducts } from '../../../core/_requests';
import { ReportTopProductFilter } from '../../../core/_model';

type Props = {
  filter: ReportTopProductFilter
}

const ReportTopProductListExport: FC<Props> = ({ filter }) => {

  
  const handleExport = async () => {
    const body = {
      outlet_id: filter.outlet_id,
      set_status_transaction: filter.set_status_transaction,
      status_transaction: filter.status_transaction,
      set_date: filter.set_date,
      with_modifier: filter.with_modifier,
      date_from: filter.date_from,
      date_to: filter.date_to,
      order: filter.order, // product_name, total_qty, total_product
      sort: filter.sort
    }

    try {
      const response = await exportTopProducts(body)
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
        className='btn btn-secondary'
        onClick={handleExport}
      >
        {/* <KTIcon iconName='filter' className='fs-2' /> */}
        Export
      </button>

    </>
  )
}

export { ReportTopProductListExport }

