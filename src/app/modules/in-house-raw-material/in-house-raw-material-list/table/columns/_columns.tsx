// @ts-nocheck
import {CustomHeader} from '@/components/table/CustomHeader'
import {Column} from 'react-table'
import {StringCell} from '@/components/table/StringCell'
import {capitalizeEachWord, formatRupiah} from '@/app/utils'
import {InHouseRawMaterialActionsCell} from './InHouseRawMaterialActionsCell'
import moment from 'moment'
import {ColoredCell} from './ColoredCell'

const productionRawMaterialInHouseColumns: ReadonlyArray<Column<InHouseRawMaterial>> = [
  {
    Header: (props) => <CustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Start Date' className='min-w-125px' />
    ),
    id: 'date',
    Cell: ({...props}) => (
      <StringCell
        text={moment(props.row.original.start_date).format('DD-MM-yyyy')}
        className='whitespace-nowrap'
      />
    ),
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='Due Date' className='min-w-125px' />,
    id: 'due_date',
    Cell: ({...props}) => (
      <StringCell
        text={moment(props.row.original.due_date).format('DD-MM-yyyy')}
        className='whitespace-nowrap'
      />
    ),
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='PIC' className='min-w-125px' />,
    accessor: 'pic_name',
    Cell: ({...props}) => (
      <StringCell className='whitespace-nowrap' text={formatRupiah(props.row.original.pic_name)} />
    ),
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Subtotal' className='min-w-125px whitespace-nowrap' />
    ),
    accessor: 'subtotal',
    Cell: ({...props}) => <StringCell text={formatRupiah(props.row.original.subtotal)} />,
  },
  {
    Header: (props) => (
      <CustomHeader
        tableProps={props}
        title='Grand Total'
        className='min-w-125px whitespace-nowrap'
      />
    ),
    accessor: 'grand_total',
    Cell: ({...props}) => <StringCell text={formatRupiah(props.row.original.grand_total)} />,
  },
  {
    Header: (props) => <CustomHeader tableProps={props} title='Status' className='min-w-125px' />,
    accessor: 'status_po',
    Cell: ({...props}) => <ColoredCell status={capitalizeEachWord(props.row.original.status_po)} />,
  },
  {
    Header: (props) => (
      <CustomHeader tableProps={props} title='Actions' className='text-end min-w-100px' />
    ),
    id: 'actions',
    Cell: ({...props}) => (
      <InHouseRawMaterialActionsCell
        id={props.data[props.row.index].guid}
        status={props.data[props.row.index].status_po}
        data={props.data[props.row.index]}
      />
    ),
  },
]

export {productionRawMaterialInHouseColumns}
