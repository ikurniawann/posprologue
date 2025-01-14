import saveAs from 'file-saver';
import { FC } from 'react';
import { generateRandomString } from '@/_metronic/helpers';
import { exportProducts } from '../../core/_requests';
import { FilterReportByProduct } from '../../core/_models';

type Props = {
  filter: FilterReportByProduct
}

const SalesByProductListExport: FC<Props> = ({ filter }) => {

  
  const handleExport = async () => {
    const body = {
      set_brand_id: filter.set_brand_id,
      brand_id: filter.brand_id?.map((item) => item.value),
      set_sub_brand_id: filter.set_sub_brand_id,
      sub_brand_id: filter.sub_brand_id?.map((item) => item.value),
      set_area: filter.set_area,
      area: filter.area?.map((item) => item.value),
      set_region_id: filter.set_region_id,
      region_id: filter.region_id?.map((item) => item.value),
      set_city_id: filter.set_city_id,
      city_id: filter.city_id?.map((item) => item.value),
      set_outlet_id: filter.set_outlet_id,
      outlet_id: filter.outlet_id?.map((item) => item.value),
      start_date: filter?.start_date,
      end_date: filter?.end_date,
      view_by: filter?.view_by,
    }

    try {
      const response = await exportProducts(body)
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

export { SalesByProductListExport }

