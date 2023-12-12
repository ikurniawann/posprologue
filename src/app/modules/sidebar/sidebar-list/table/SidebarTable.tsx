import {KTCardBody} from '@/_metronic/helpers'
import {TableLoading} from '@/_metronic/partials/content/table-loading/TableLoading'
import {useMemo} from 'react'
import {ColumnInstance, Row, useTable} from 'react-table'
import {
  useQueryResponse,
  useQueryResponseData,
  useQueryResponseLoading,
} from '../../core/QueryResponseProvider'
import {Sidebar} from '../../core/_models'
import {CustomHeaderColumn} from './columns/CustomHeaderColumn'
import {CustomRow} from './columns/CustomRow'
import {sidebarColumns} from './columns/_columns'

const SidebarTable = () => {
  const sidebars = useQueryResponseData()
  const isLoading = useQueryResponseLoading()
  const {keyword} = useQueryResponse()
  const data = useMemo(() => {
    const populatedSidebars: Array<Sidebar> = []

    const populate = (obj: Sidebar) => {
      if (!obj.sub_menu) {
        populatedSidebars.push(obj)
        return
      }

      populatedSidebars.push(obj)
      obj.sub_menu?.forEach((sub) => {
        populate(sub)
      })
    }

    sidebars.forEach((sidebar) => {
      populate(sidebar)
    })

    if (keyword?.length) {
      return populatedSidebars?.filter((x) =>
        x.text?.toLowerCase().includes(keyword?.toLowerCase())
      )
    }

    return populatedSidebars
  }, [sidebars, keyword])
  const columns = useMemo(() => sidebarColumns, [])
  const {getTableProps, getTableBodyProps, headers, rows, prepareRow} = useTable({
    columns,
    data,
  })

  return (
    <KTCardBody className='py-4'>
      <div className='table-responsive'>
        <table
          id='kt_table_purchase_order'
          className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
          {...getTableProps()}
        >
          <thead>
            <tr className='text-start text-muted fw-bolder fs-7 text-uppercase gs-0'>
              {headers.map((column: ColumnInstance<Sidebar>) => (
                <CustomHeaderColumn key={column.id} column={column} />
              ))}
            </tr>
          </thead>
          <tbody className='text-dark mb-1 fs-6' {...getTableBodyProps()}>
            {rows.length > 0 ? (
              rows.map((row: Row<Sidebar>, i) => {
                prepareRow(row)
                return <CustomRow row={row} key={`row-${i}-${row.id}`} />
              })
            ) : (
              <tr>
                <td colSpan={9}>
                  <div className='d-flex text-center w-100 align-content-center justify-content-center'>
                    No matching records found
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {/* <RawMaterialListPagination /> */}
      {isLoading && <TableLoading />}
    </KTCardBody>
  )
}

export {SidebarTable}
