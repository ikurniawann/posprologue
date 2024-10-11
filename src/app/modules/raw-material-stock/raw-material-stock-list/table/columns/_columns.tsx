// @ts-nocheck
import {Column} from 'react-table'
import {RawMaterialStockCustomHeader} from './RawMaterialStockCustomHeader'
import {RawMaterialStock} from '../../../core/_models'
import {IntlProvider, FormattedNumber} from 'react-intl'

const rawMaterialStockColumns: ReadonlyArray<Column<RawMaterialStock>> = [
  {
    Header: (props) => (
      <RawMaterialStockCustomHeader tableProps={props} title='No' className='pb-3' />
    ),
    id: 'no',
    Cell: (props) => {
      console.log({props})
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <RawMaterialStockCustomHeader tableProps={props} title='Name' className='min-w-125px pb-3' />
    ),
    accessor: 'name',
  },
  {
    Header: (props) => (
      <RawMaterialStockCustomHeader
        tableProps={props}
        title='Category'
        className='min-w-125px pb-3'
      />
    ),
    id: 'category',
    Cell: ({...props}) => <label>{props.data[props.row.index]?.category_data?.name!}</label>,
  },
  {
    Header: (props) => (
      <RawMaterialStockCustomHeader
        tableProps={props}
        title='Barcode'
        className='min-w-125px pb-3'
      />
    ),
    id: 'code',
    Cell: ({...props}) => (
      <div
        className=' w-100 py-3 d-flex flex-column'
        style={{borderColor: '#ccc', borderWidth: '1px'}}
      >
        <span>{props.data[props.row.index]?.barcode}</span>
        <span className='text-muted'>{props.data[props.row.index]?.sku}</span>
      </div>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockCustomHeader tableProps={props} title='Price' className='min-w-125px pb-3' />
    ),
    id: 'Sell Price',
    Cell: ({...props}) => (
      <div
        className=' w-100 py-3 d-flex flex-column'
        style={{borderColor: '#ccc', borderWidth: '1px'}}
      >
        <span>
          {' '}
          <IntlProvider locale='id'>
            Rp.{' '}
            <FormattedNumber
              value={
                props.data[props.row.index].price * props.data[props.row.index].conversion || 0
              }
            />
            {' / '}
            {props.data[props.row.index].large_unit_name}
          </IntlProvider>
        </span>
        <span className='text-muted'>
          {' '}
          <IntlProvider locale='id'>
            Rp. <FormattedNumber value={props.data[props.row.index].price || 0} />
            {' / '}
            {props.data[props.row.index].small_unit_name}
          </IntlProvider>
        </span>
      </div>
    ),
  },
  {
    Header: (props) => (
      <RawMaterialStockCustomHeader tableProps={props} title='Stock' className='min-w-125px pb-3' />
    ),
    id: 'Stock',
    Cell: ({...props}) => (
      <div
        className=' w-100 py-3 d-flex flex-column'
        style={{borderColor: '#ccc', borderWidth: '1px'}}
      >
        <span>
          {props.data[props.row.index].current_stock ? (
            <FormattedNumber
              value={
                props.data[props.row.index].current_stock /
                  props.data[props.row.index].conversion || 0
              }
            />
          ) : (
            '-'
          )}{' '}
          {props.data[props.row.index].large_unit_name}
        </span>
        <span className='text-muted'>
          {props.data[props.row.index].current_stock ? (
            <FormattedNumber value={props.data[props.row.index].current_stock || 0} />
          ) : (
            '-'
          )}{' '}
          {props.data[props.row.index].small_unit_name}
        </span>
      </div>
    ),
  },
  // {
  //   Header: (props) => (
  //     <RawMaterialStockCustomHeader
  //       tableProps={props}
  //       title='Status Stock'
  //       className='min-w-125px pb-3'
  //     />
  //   ),
  //   id: 'Status Stock',
  //   Cell: ({...props}) => {
  //     const isBelow = props.data[props.row.index].stock_status === 'Below Minimal'
  //     return (
  //       <div
  //         className={`badge text-${isBelow ? 'danger' : 'success'} bg-light-${
  //           isBelow ? 'danger' : 'success'
  //         }`}
  //       >
  //         {props.data[props.row.index].stock_status}
  //       </div>
  //     )
  //   },
  // },
]

export {rawMaterialStockColumns}
