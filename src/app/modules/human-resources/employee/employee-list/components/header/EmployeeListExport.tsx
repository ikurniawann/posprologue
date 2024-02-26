import saveAs from 'file-saver';
import { exportEmployee } from '../../../core/_requests';
import { FilterEmployee } from '../../../core/_models';
import { FC } from 'react';
import { generateRandomString } from '@/_metronic/helpers';

type Props = {
  filter: FilterEmployee
}

const EmployeeListExport: FC<Props> = ({ filter }) => {

  const handleExport = async () => {
    const body = {
      set_brand_id: filter?.set_brand_id,
      brand_id: [filter?.brand_id ?? ''],
      set_outlet_id: filter?.set_outlet_id,
      outlet_id: [filter?.outlet_id ?? '']
    }

    try {
      const response = await exportEmployee(body)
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
        className='btn btn-secondary ms-5'
        onClick={handleExport}
      >
        {/* <KTIcon iconName='filter' className='fs-2' /> */}
        Export
      </button>

    </>
  )
}

export { EmployeeListExport }

