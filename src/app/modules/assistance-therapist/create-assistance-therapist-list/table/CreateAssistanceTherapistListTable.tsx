import { KTCardBody, KTIcon } from '@/_metronic/helpers'
import { useSwal } from '@/app/core/SwalProvider'
import { useEffect, useMemo, useState } from 'react'
import { ColumnInstance, useTable } from 'react-table'
import { useAssistanceTherapistForm } from '../../core/AssistanceTherapistFormProvider'
import { CustomHeaderColumn } from './columns/CustomHeaderColumn'
import { createAssistanceTherapistColumns } from './columns/_columns'

const CreateAssistanceTherapistTable = () => {
  const {updateAssistanceTherapistListValue, assistanceTherapistListValue} =
    useAssistanceTherapistForm()
  const columns = useMemo(() => createAssistanceTherapistColumns, [])
  const [table, setTable] = useState({
    columns,
    data: assistanceTherapistListValue,
  })
  const {getTableProps, getTableBodyProps, headers, rows, prepareRow} = useTable(table)
  const {swal} = useSwal()

  useEffect(() => {
    setTable({columns: table.columns, data: assistanceTherapistListValue})
  }, [assistanceTherapistListValue])

  return (
    <KTCardBody className='py-4'>
      <div className='table-responsive'>
        <table
          id='kt_table_transaction_history'
          className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
          {...getTableProps()}
        >
          <thead>
            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
              {headers.map((column: ColumnInstance<any>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
              {/* <th className='min-w-50px'>No</th>
              <th className='min-w-125px'>Employee</th>
              <th className='min-w-125px'>From</th>
              <th className='min-w-125px'>To</th>
              <th className='text-end min-w-100px'>Actions</th> */}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {assistanceTherapistListValue.length > 0 ? (
              assistanceTherapistListValue.map((row: any, i) => {
                // prepareRow(row)
                // return <CustomRow row={row} key={`row-${i}-${row.id}`} />
                return (
                  <tr>
                    <td>{i + 1}</td>
                    <td>{row.employee.label}</td>
                    <td>{row.outlet_from.label}</td>
                    <td>{row.outlet_to.label}</td>
                    <td className='text-end min-w-100px'>
                      <div className='d-flex justify-content-end flex-shrink-0'>
                        <button
                          className='btn btn-icon btn-bg-light btn-active-color-primary btn-sm'
                          type='button'
                          onClick={() => {
                            swal
                              ?.fire({
                                html: 'Apakah anda yakin ingin menghapus data ini?',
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
                                  updateAssistanceTherapistListValue(
                                    assistanceTherapistListValue.filter(
                                      (value, index) => index !== i
                                    )
                                  )
                                  swal.fire({
                                    title: 'Data berhasil dihapus',
                                    icon: 'success',
                                    buttonsStyling: false,
                                    confirmButtonText: 'Ok, mengerti!',
                                    customClass: {
                                      confirmButton: 'btn fw-bold btn-primary',
                                    },
                                  })
                                }
                              })
                          }}
                        >
                          <KTIcon iconName='trash' className='fs-3 text-danger' />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })
            ) : (
              <tr>
                <td colSpan={5}>
                  <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                    No matching records found
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </KTCardBody>
  )
}

export { CreateAssistanceTherapistTable }

