import saveAs from 'file-saver';
import { FC, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { useListView } from '../../../core/ListViewProvider';

type Props = {
  filter: any
}

const ForecastTargetSalesImport: FC<Props> = ({filter}) => {

  const { setItemId } = useListView()

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles?.length) {
      processFile(acceptedFiles)
    }
  }, [])

  const {getInputProps} = useDropzone({onDrop, multiple: false})

  const processFile = async (acceptedFiles) => {
    const arrFiles: any = await Promise.all(
      acceptedFiles.map(async (file) => {
        try {
          // const res = await mediaUpload(file)
          // if (res?.message?.toLowerCase() === RESP.MSG_SUCCESS) {
          //   return res?.data?.url
          // }

          return ''
        } catch (error) {
          return ''
        }
      })
    )
  }

  function generateRandomString(length: number) {
		const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
		let result = '';
		for (let i = 0; i < length; i++) {
			result += characters.charAt(Math.floor(Math.random() * characters.length));
		}
		return result;
	}

  const handleImport = async () => {
    setItemId!('1')
	// 	const body = {
  //     set_brand_id: filter?.set_brand_id,
  //     brand_id: [filter?.brand_id ?? ''],
  //     set_outlet_id: filter?.set_outlet_id,
  //     outlet_id: [filter?.outlet_id ?? '']
  // }

	// 	try {
	// 		const response = await exportEmployee(body)
	// 		const blob = new Blob([response.data], { type: response.headers['content-type'] })
	// 		saveAs(blob, generateRandomString(7) + '.xlsx') // Replace filename.ext with desired name
	// 	} catch (error) {
	// 		console.error('Error downloading file:', error)
	// 		// Handle errors gracefully, e.g., display user-friendly messages
	// 	}
	};

  return (
    <>
      <button
        type='button'
        className='btn btn-secondary ms-5'
        onClick={handleImport}
      >
        {/* <KTIcon iconName='filter' className='fs-2' /> */}
        Import
      </button>
     
    </>
  )
}

export { ForecastTargetSalesImport }

