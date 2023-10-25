// @ts-nocheck
import {Column} from 'react-table'
import {ProductInfoCell} from './ProductInfoCell'
import {ProductSelectionCell} from './ProductSelectionCell'
import {ProductCustomHeader} from './ProductCustomHeader'
import {Product} from '../../core/_models'
import {ProductSelectionHeader} from './ProductSelectionHeader'
import {ProductActionsCell} from './ProductActionsCell'
import {ProductCategoryCell} from './ProductCategoryCell'
import {ProductDescriptionCell} from './ProductDescriptionCell'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'

const productsColumns: ReadonlyArray<Column<Product>> = [
  {
    Header: (props) => <ProductCustomHeader tableProps={props} title='No' className='pb-3' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Name' className='min-w-125px pb-3' />
    ),
    accessor: 'name',
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Category' className='min-w-125px pb-3' />
    ),
    id: 'category',
    Cell: ({...props}) => <ProductCategoryCell product={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Variant' className='min-w-125px pb-3' />
    ),
    id: 'variant',
    Cell: ({...props}) => (
      <div className='d-flex flex-column align-items-center h-100' style={{flexGrow: 1}}>
        <div
          className='border-bottom-dashed w-100 py-3 d-flex flex-column'
          style={{borderColor: '#ccc', borderWidth: '1px'}}
        >
          <span>Black - XL</span>
          <span className='text-muted'>SKU-001</span>
        </div>
        <div className='w-100 py-3 d-flex flex-column'>
          <span>White - XL</span>
          <span className='text-muted'>SKU-002</span>
        </div>
      </div>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Barcode' className='min-w-125px pb-3' />
    ),
    id: 'Barcode',
    Cell: ({...props}) => (
      <div className='position-absolute left-0 right-0 top-0 bottom-0 w-100 h-100'>
        <div className='d-flex flex-column align-items-center h-100'>
          <div
            className='border-bottom-dashed w-100 py-3 d-flex align-items-center'
            style={{borderColor: '#ccc', borderWidth: '1px', flex: 1}}
          >
            BAR-001
          </div>
          <div className='w-100 py-3 d-flex align-items-center' style={{flex: 1}}>
            BAR-001
          </div>
        </div>
      </div>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Stock' className='min-w-125px pb-3' />
    ),
    id: 'Stock',
    Cell: ({...props}) => (
      <div className='position-absolute left-0 right-0 top-0 bottom-0 w-100 h-100'>
        <div className='d-flex flex-column align-items-center h-100'>
          <div
            className='border-bottom-dashed w-100 py-3 d-flex align-items-center'
            style={{borderColor: '#ccc', borderWidth: '1px', flex: 1}}
          >
            75
          </div>
          <div className='w-100 py-3 d-flex align-items-center' style={{flex: 1}}>
            105
          </div>
        </div>
      </div>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Current Stock' className='min-w-125px pb-3' />
    ),
    id: 'Current Stock',
    Cell: ({...props}) => (
      <div className='position-absolute left-0 right-0 top-0 bottom-0 w-100 h-100'>
        <div className='d-flex flex-column align-items-center h-100'>
          <div
            className='border-bottom-dashed w-100 py-3 d-flex align-items-center'
            style={{borderColor: '#ccc', borderWidth: '1px', flex: 1}}
          >
            <input className='form-control py-1' />
          </div>
          <div className='w-100 py-3 d-flex align-items-center' style={{flex: 1}}>
            <input className='form-control py-1' />
          </div>
        </div>
      </div>
    ),
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Reason' className='min-w-125px pb-3 ps-3' />
    ),
    id: 'Reason',
    Cell: ({...props}) => (
      <div className='position-absolute left-0 right-0 top-0 bottom-0 w-100 h-100'>
        <div className='d-flex flex-column align-items-center h-100'>
          <div
            className='border-bottom-dashed w-100 py-3 d-flex align-items-center'
            style={{borderColor: '#ccc', borderWidth: '1px', flex: 1}}
          >
            <input className='form-control py-1 ms-3' />
          </div>
          <div className='w-100 py-3 d-flex align-items-center' style={{flex: 1}}>
            <input className='form-control py-1 ms-3' />
          </div>
        </div>
      </div>
    ),
  },
]

export {productsColumns}
