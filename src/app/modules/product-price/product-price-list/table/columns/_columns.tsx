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
import {ProductByVariant} from '../../../core/_models'
import {ProductNameCell} from './ProductNameCell'
import {ProductVariantCell} from './ProductVariantCell'
import {ProductBarcodeCell} from './ProductBarcodeCell'

const productsColumns: ReadonlyArray<Column<ProductByVariant>> = [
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
    id: 'name',
    Cell: (props) => <ProductNameCell product={props.data[props.row.index]} />,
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
    Cell: ({...props}) => {
      const product = props.data[props.row.index]
      return <ProductVariantCell product={product} />
    },
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Barcode' className='min-w-125px pb-3' />
    ),
    id: 'Barcode',
    Cell: ({...props}) => <ProductBarcodeCell product={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ProductCustomHeader tableProps={props} title='Price' className='min-w-125px pb-3' />
    ),
    id: 'Price',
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
      <ProductCustomHeader tableProps={props} title='HPP' className='min-w-125px pb-3 ps-3' />
    ),
    id: 'HPP',
    Cell: ({...props}) => (
      <div className='position-absolute left-0 right-0 top-0 bottom-0 w-100 h-100 ps-3'>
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
]

export {productsColumns}
