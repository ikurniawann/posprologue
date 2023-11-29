import { FC, useEffect, useMemo } from 'react'
import { ModalProvider } from '../../../../order/core/_ModalProvider'
import { FileUpload } from '../../../core/_models'
import { fileDownloadColumns } from './columns/_columns'
import { ColumnInstance, Row, useTable } from 'react-table'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'
import { CustomRow } from './columns/CustomRow'


type Props = {
  file_uploads: FileUpload[]
}

const JournalHistoryModalDownloadTable: FC<Props> = ({ file_uploads }) => {
  const data = useMemo(() => file_uploads, [file_uploads])
  const columns = useMemo(() => fileDownloadColumns, [])
  const { getTableProps, getTableBodyProps, headers, rows, prepareRow } = useTable({
    columns,
    data,
  })

  useEffect(() => {
    // console.log(data)
  }, [])

  return (
    <ModalProvider>
      <div className='table-responsive'>
        <table
          id='kt_table_journal_history'
          className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
          {...getTableProps()}
        >
          <thead>
            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
              {headers.map((column: ColumnInstance<FileUpload>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<FileUpload>, i) => {
                prepareRow(row)
                return <CustomRow row={row} key={`row-${i}-${row.id}`} />
              })
            ) : (
              <tr>
                <td colSpan={8}>
                  <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                    No matching records found
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
    </ModalProvider>
  )
}

export default JournalHistoryModalDownloadTable
