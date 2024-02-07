// import saveAs from 'file-saver';
import { FC } from 'react';
import { FilterOutlet } from '../../../core/_models';
import { exportOutlet } from '../../../core/_requests';
import { saveAs } from 'file-saver';

type Props = {
  filter: FilterOutlet
}

const OutletListExport: FC<Props> = ({filter}) => {

  function generateRandomString(length: number) {
		const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
		let result = '';
		for (let i = 0; i < length; i++) {
			result += characters.charAt(Math.floor(Math.random() * characters.length));
		}
		return result;
	}

  const handleExport = async () => {
		const body = {
      set_brand: filter?.set_brand_id,
      brand_id: [filter?.brand_id ?? ''],
      set_sub_brand: filter?.set_sub_brand_id,
      sub_brand_id: [filter?.sub_brand_id ?? ''],
      set_area: false,
      area: [],
      set_region: filter?.set_region_id,
      region_id: [filter?.region_id ?? ''],
      set_city: filter?.set_city_id,
      city_id: [filter?.city_id ?? '']
  }

		try {
			const response = await exportOutlet(body)
			const blob = new Blob([response.data], { type: response.headers['content-type'] })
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

export { OutletListExport }

