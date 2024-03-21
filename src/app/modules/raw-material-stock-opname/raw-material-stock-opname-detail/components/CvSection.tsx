import {useSwal} from '@/app/core/SwalProvider'
import {KTIcon} from '@/_metronic/helpers'
import {useFormik, useFormikContext} from 'formik'
import {FC, useMemo} from 'react'

type Props = {
  cv_file_url?: string
  on_delete?: any
}

const CvSection: FC<Props> = ({cv_file_url, on_delete}) => {
  const {swal} = useSwal()
  // const {setFieldValue} = useFormikContext()

  const isImage = useMemo(() => !cv_file_url?.endsWith('.pdf'), [cv_file_url])
  const isReadOnly = useMemo(() => {
    if (typeof window === 'undefined') {
      return false
    }

    return window.location?.pathname?.includes('/detail')
  }, [window.location])

  return (
    <div className='col-3 h-100'>
      <div
        className='ratio ratio-1x1 w-100 border rounded-1 position-relative'
        title={isImage ? 'CV Image' : 'CV PDF'}
      >
        <a href={cv_file_url} target='_blank' className='w-100 h-100'>
          {isImage ? (
            <img src={cv_file_url} className='w-100 h-100 object-fit-cover rounded-1' />
          ) : (
            <div className='d-flex flex-row justify-content-center align-items-center cv-content w-100 h-100'>
              <i className='bi bi-file-earmark-pdf pb-0' />
            </div>
          )}
        </a>
        {!isReadOnly && (
          <button
            className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow position-absolute top-0 start-100 translate-middle z-10'
            data-kt-image-input-action='change'
            data-bs-toggle='tooltip'
            title='Change avatar'
            type='button'
            onClick={() => {
              swal
                ?.fire({
                  html: 'Apakah anda yakin ingin menghapus CV ini? Data yang sudah dihapus tidak bisa dikembalikan lagi.',
                  icon: 'warning',
                  buttonsStyling: false,
                  confirmButtonText: 'Ya, hapus!',
                  cancelButtonText: 'Tidak, batal',
                  showCancelButton: true,
                  customClass: {
                    confirmButton: 'btn fw-bold btn-danger',
                    cancelButton: 'btn fw-bold btn-active-light-primary',
                  },
                })
                .then(async (value) => {
                  if (value.isConfirmed) {
                    on_delete()
                    // setFieldValue('upload_file_url', '')
                  }
                })
            }}
          >
            <KTIcon iconName='abstract-11' />
          </button>
        )}
      </div>
    </div>
  )
}

export {CvSection}
