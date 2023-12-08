import {ColumnInstance, TableInstance} from 'react-table'

const useInstance = (instance: TableInstance) => {
  const {allColumns} = instance

  let rowSpanHeaders: any[] = []

  allColumns.forEach((column: any, i) => {
    const {id, enableRowSpan} = column

    if (enableRowSpan !== undefined) {
      rowSpanHeaders = [...rowSpanHeaders, {id, topCellValue: null, topCellindex: 0}]
    }
  })

  Object.assign(instance, {rowSpanHeaders})
}

export {useInstance}
