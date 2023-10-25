// @ts-nocheck
import {Column} from 'react-table'
import {ProductCategoryInfoCell} from './ProductCategoryInfoCell'
import {ProductCategorySelectionCell} from './ProductCategorySelectionCell'
import {ProductCategoryCustomHeader} from './ProductCategoryCustomHeader'
import {ProductCategorySelectionHeader} from './ProductCategorySelectionHeader'
import {ProductCategoryActionsCell} from './ProductCategoryActionsCell'
import {ProductCategoryDescriptionCell} from './ProductCategoryDescriptionCell'

const productCategoriesColumns: ReadonlyArray<Column<Product>> = [
  {
    Header: (props) => <ProductCategoryCustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <ProductCategoryCustomHeader tableProps={props} title='Photo' className='min-w-125px' />
    ),
    id: 'image_thumbnail_url',
    Cell: ({...props}) => <ProductCategoryInfoCell product={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ProductCategoryCustomHeader tableProps={props} title='Name' className='min-w-125px' />
    ),
    accessor: 'name',
  },
  {
    Header: (props) => (
      <ProductCategoryCustomHeader tableProps={props} title='Code' className='min-w-125px' />
    ),
    accessor: 'code_category',
  },
  {
    Header: (props) => (
      <ProductCategoryCustomHeader tableProps={props} title='Description' className='min-w-125px' />
    ),
    id: 'description',
    Cell: ({...props}) => <ProductCategoryDescriptionCell category={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ProductCategoryCustomHeader
        tableProps={props}
        title='Actions'
        className='text-end min-w-100px'
      />
    ),
    id: 'actions',
    Cell: ({...props}) => <ProductCategoryActionsCell id={props.data[props.row.index].id} />,
  },
]

export {productCategoriesColumns}
