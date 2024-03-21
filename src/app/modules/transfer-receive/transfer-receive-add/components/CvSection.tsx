import {useSwal} from '@/app/core/SwalProvider'
import {KTIcon} from '@/_metronic/helpers'
import {useFormik, useFormikContext} from 'formik'
import {FC, useMemo} from 'react'

type Props = {
  cv_file_url?: string
}

const CvSection: FC<Props> = ({cv_file_url}) => {
  const {swal} = useSwal()
  const {setFieldValue} = useFormikContext()

  const isImage = useMemo(() => !cv_file_url?.endsWith('.pdf'), [cv_file_url])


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
      </div>
    </div>
  )
}

export {CvSection}
