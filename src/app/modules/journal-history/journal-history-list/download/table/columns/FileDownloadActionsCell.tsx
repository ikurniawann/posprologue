/* eslint-disable jsx-a11y/anchor-is-valid */
import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon, KTSVG, QUERIES } from '@/_metronic/helpers'
import { useSwal } from '@/app/core/SwalProvider'
import { FC, useEffect, useState } from 'react'
import { useQueryClient, useMutation } from 'react-query'
import { Link } from 'react-router-dom'
import { FileUpload } from '../../../../core/_models'

type Props = {
  file_upload: FileUpload
}

const FileDownloadActionCell: FC<Props> = ({ file_upload }) => {


  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  return (
    <>
      <div className='d-flex justify-content-center flex-shrink-0'>
        <a
          className='text-primary'
          href={file_upload.file_url}
          target='_blank'
          download rel="noreferrer">
          DOWNLOAD
        </a>
      </div>
    </>
  )
}

export { FileDownloadActionCell }
