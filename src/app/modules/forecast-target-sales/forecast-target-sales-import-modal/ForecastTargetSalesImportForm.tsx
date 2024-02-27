import { KTIcon } from "@/_metronic/helpers"
import { useCallback, useState } from "react"
import { useDropzone } from "react-dropzone"
import { useListView } from "../core/ListViewProvider"
import { RESP } from "@/_metronic/helpers/network/network-consts"
import { toast } from "react-toastify"
import { importForecastTargetSales } from "../core/_requests"
import { useQueryResponse } from "../core/QueryResponseProvider"
import { Spinner } from "react-bootstrap"

type Props = {
  data?: any
}

const ForecastTargetSalesImportForm: React.FC<Props> = ({ data }) => {

  const { setItemId } = useListView()
  const { refetch } = useQueryResponse()

  const [file, setFile] = useState<any>()
  const [isLoading, setLoading] = useState<any>()

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles?.length) {
      processFile(acceptedFiles)
    }
  }, [])

  const { getInputProps } = useDropzone({
    onDrop,
    multiple: false,
    accept: {
      'application/xlsx': ['.xlsx'],
    },
  })

  const processFile = async (acceptedFiles) => {
    setFile(acceptedFiles?.[0])
  }

  const onUpload = () => {
    setLoading(true)
    importForecastTargetSales(file)
      .then((data) => {
        if (data?.response?.code === RESP.SUCCESS) {
          toast.success(data?.response?.message_en)
          setItemId!(undefined!)
          refetch()
          return
        }

        toast.error(data?.response?.message_en)
      })
      .catch((err) => {
        console.error(err)
        toast.error(err?.response?.data?.message)
      }
      )
      .finally(() => {
        setLoading(false)
      })
  }


  return (
    <div className="d-flex flex-column flex-row-fluid gap-7 gap-lg-10">
      <div className='pt-0'>
        <div className='fv-row mb-2 position-relative'>
          <input
            {...getInputProps()}
            className='opacity-0 position-absolute top-0 left-0 w-100 h-100'
            style={{ display: 'block' }}
          />
          <div className='dropzone d-flex flex-row justify-content-center align-items-center' id='kt_ecommerce_add_product_media'>
            {!file && <div className='dz-message needsclick'>
              <i className='ki-duotone ki-file-up text-primary fs-3x'>
                <span className='path1' />
                <span className='path2' />
              </i>
              <div className='ms-4'>
                <h3 className='fs-5 fw-bold text-gray-900 mb-1'>
                  Drop files here or click to upload.
                </h3>
                <span className='fs-7 fw-semibold text-gray-400'>
                  Upload up to 1 file
                </span>
              </div>
            </div>}
            {file && <div className='col-5'>
              <div className='image-input image-input-empty image-input-outline image-input-placeholder w-100'>
                <div className='ratio ratio-1x1 w-100 border rounded overflow-hidden'>
                  <div className='d-flex flex-row justify-content-center align-items-center cv-content'>
                    <i className='ki-duotone ki-document text-primary fs-5x'>
                      <span className='path1' />
                      <span className='path2' />
                    </i>
                  </div>
                </div>
                <button
                  className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                  data-kt-image-input-action='change'
                  data-bs-toggle='tooltip'
                  title='Change File'
                  onClick={() => {
                    setFile(null)
                  }}
                >
                  <KTIcon iconName='abstract-11' />
                </button>
              </div>
              <div className='mt-4'>
                <h3 className='fs-5 fw-bold text-gray-900 mb-1'>
                  {file?.path ?? ''}
                </h3>
              </div>
            </div>}
          </div>
        </div>
        <div className='text-muted fs-7'>
          Only *.xlsx image files are accepted.
        </div>
      </div>
      <div className='d-flex justify-content-end'>
        <button
          type='reset'
          onClick={() => setItemId!(undefined!)}
          className='btn btn-light me-3'
          data-kt-users-modal-action='cancel'
        >
          Cancel
        </button>
        <button
          disabled={!file || isLoading}
          type='submit'
          className='btn btn-primary'
          onClick={onUpload}>
          {isLoading ? (
            <Spinner animation='border' color='white' size='sm' />
          ) : 'Upload'}
        </button>
      </div>
    </div>
  )
}

export { ForecastTargetSalesImportForm }
