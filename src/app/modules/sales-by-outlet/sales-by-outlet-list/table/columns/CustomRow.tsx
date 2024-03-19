// @ts-nocheck
import clsx from 'clsx'
import { FC } from 'react'
import { Row } from 'react-table'
import { SalesByOutletData } from '../../../core/_models'

type Props = {
  row: Row<SalesByOutletData>
}

const CustomRow: FC<Props> = ({ row, isFreeze = false }) => (
  <tr {...row.getRowProps()}>
    {row.cells.map((cell) => {
      // if (cell.column.id === 'freezed') {
      //   return (
      //     <div style={{ padding: 0 }}>
      //       <div
      //         {...cell.getCellProps()}
      //         className={
      //           cell.column.id === 'freezed'
      //             ? 'min-w-200px d-flex flex-row bg-white gap-8'
      //             : 'min-w-100px'
      //         }
      //         style={
      //           cell.column.id === 'freezed'
      //             ? {
      //               width: '350px',
      //               paddingTop: '16px',
      //               boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
      //               bottom: 0,
      //               top: 0,
      //             }
      //             : {}
      //         }
      //       >
      //         {cell.render('Cell')}
      //       </div>
      //       <td
      //         {...cell.getCellProps()}
      //       // className={
      //       //   cell.column.id === 'freezed'
      //       //     ? 'min-w-200px freeze-table freeze-table d-flex flex-row bg-white gap-8'
      //       //     : 'min-w-100px'
      //       // }
      //       // style={
      //       //   cell.column.id === 'freezed'
      //       //     ? {
      //       //       width: '350px',
      //       //       paddingTop: '16px',
      //       //       boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
      //       //     }
      //       //     : {}
      //       // }
      //       >
      //         {cell.render('Cell')}
      //       </td>
      //     </div>
      //   )
      // }
      return (
        <td
          {...cell.getCellProps()}
          className={clsx({
            'min-w-200px freeze-table freeze-table d-flex flex-row bg-white gap-8':
              cell.column.id === 'freezed',
            'min-w-100px': cell.column.id !== 'freezed',
            'w-350px d-flex': cell.column.id === 'non-freezed',
          })}
          style={
            cell.column.id === 'freezed'
              ? {
                width: '350px',
                paddingTop: '16px',
                boxShadow: '4px 4px 10px -3px rgba(0,0,0,0.16)',
              }
              : {}
          }
        >
          {cell.render('Cell')}
        </td>
      )
    })}
  </tr>
)

export { CustomRow }
