/* eslint-disable jsx-a11y/anchor-is-valid */
import { MenuComponent } from '@/_metronic/assets/ts/components'
import { KTIcon, KTSVG, QUERIES } from '@/_metronic/helpers'
import { useSwal } from '@/app/core/SwalProvider'
import { FC, useEffect } from 'react'
import { useQueryClient, useMutation } from 'react-query'
import { Link } from 'react-router-dom'
import { useQueryResponse } from '../../../core/QueryResponseProvider'
import { JournalHistory } from '../../../core/_models'
import axios from 'axios'

type Props = {
  journalHistory: JournalHistory
}

const JournalHistoryActionCell: FC<Props> = ({ journalHistory }) => {

  const { request } = useQueryResponse()
  const queryClient = useQueryClient()

  useEffect(() => {
    MenuComponent.reinitialization()
  }, [])

  const downloadMultipleFiles = async () => {
    var temporaryDownloadLink = document.createElement("a");
    temporaryDownloadLink.style.display = 'none';
    document.body.appendChild(temporaryDownloadLink);
    journalHistory?.file_upload?.map(async (file_upload) => {
      if (journalHistory!.file_upload?.length! < 1 || !file_upload?.file_url) {
        return
      }

      // const proxyUrl = 'https://cors-server.fly.dev/';
      const fileURL = file_upload.file_url!;

      temporaryDownloadLink.setAttribute('href', fileURL);
      temporaryDownloadLink.setAttribute('download', file_upload.file_name! + '.' + file_upload.file_extension!);

      temporaryDownloadLink.click();

      // try {
      //   const response = await axios.get(fileURL, {
      //     responseType: 'blob',
      //   });
      //   const blob = await response.data;
      //   const url = URL.createObjectURL(blob);
      //   const link = document.createElement('a');
      //   link.href = url;
      //   link.setAttribute('download', file_upload.file_name! + '.' + file_upload.file_extension!);
      //   document.body.appendChild(link);
      //   link.click();
      // } catch (error) {
      //   console.error('Error downloading file:', error);
      // }
      return file_upload;
    })
    document.body.removeChild(temporaryDownloadLink);
  };

  return (
    <>
      <div className='d-flex justify-content-center flex-shrink-0'>
        <button
          className='btn btn-icon btn-active-color-primary btn-sm'
          type='button'
          disabled={journalHistory!.file_upload?.length! < 1}
          onClick={downloadMultipleFiles}
        >
          <KTSVG
            path='/media/icons/duotune/files/fil010.svg'
            className='svg-icon-muted svg-icon-2hx me-3 text-primary'
          />
        </button>
      </div>
    </>
  )
}

export { JournalHistoryActionCell }
