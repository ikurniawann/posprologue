import { FC, useLayoutEffect, useMemo } from 'react'
import { ColumnInstance, Row, useTable } from 'react-table'
import { KTCard, KTCardBody } from '../../../../../_metronic/helpers'
import { PageTitle, useLayout } from '../../../../../_metronic/layout/core'
import { ModalProvider } from '../../../order/core/_ModalProvider'
import { IPegawai, IPegawaiDummyState } from './core/_models'
import { CustomHeaderColumn } from './table/columns/CustomHeaderColumn'
import { CustomRow } from './table/columns/CustomRow'
import { pegawaiColumns } from './table/columns/_columns'

const PegawaiListPage: FC = () => {
  const columns = useMemo(() => pegawaiColumns, [])
  const {getTableBodyProps, getTableProps, headers, rows, prepareRow} = useTable({
    columns,
    data: IPegawaiDummyState,
  })
  const {config, updateConfig} = useLayout()

  useLayoutEffect(() => {
    updateConfig({
      ...config,
      app: {
        ...config.app,
        toolbar: {
          ...config.app?.toolbar,
          daterangepickerButton: false,
          filterButton: false,
          primaryButton: false,
        },
        sidebar: {
          ...config.app?.sidebar,
          default: {
            ...config.app?.sidebar?.default,
            minimize: {
              ...config.app?.sidebar?.default?.minimize,
              desktop: {
                ...config.app?.sidebar?.default?.minimize?.desktop,
                default: true,
              },
            },
          },
        },
      },
    })
  }, [])

  return (
    <>
      <ModalProvider>
        <KTCard className='py-4'>
          <KTCardBody className='py-4'>
            <div className='table-responsive'>
              <table
                id='kt_table_transaction_history'
                className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
                {...getTableProps()}
              >
                <thead>
                  <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
                    {headers.map((column: ColumnInstance<IPegawai>) => (
                      <CustomHeaderColumn key={column.id} column={column} />
                    ))}
                  </tr>
                </thead>
                <tbody className='text-gray-600 fw-bold' {...getTableBodyProps()}>
                  {rows.length > 0 ? (
                    rows.map((row: Row<IPegawai>, i) => {
                      prepareRow(row)
                      return <CustomRow row={row} key={`row-${i}-${row.id}`} />
                    })
                  ) : (
                    <tr>
                      <td colSpan={12}>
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
        </KTCard>
      </ModalProvider>
    </>
  )
}

const PegawaiListWrapper: FC = () => {
  return (
    <>
      <PageTitle breadcrumbs={[]}>Pegawai</PageTitle>
      <PegawaiListPage />
    </>
  )
}

export default PegawaiListWrapper
