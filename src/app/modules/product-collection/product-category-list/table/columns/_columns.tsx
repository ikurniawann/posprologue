// @ts-nocheck
import {Column} from 'react-table'
import {ProductCollectionInfoCell} from './ProductCollectionInfoCell'
import {ProductCollectionSelectionCell} from './ProductCollectionSelectionCell'
import {ProductCollectionCustomHeader} from './ProductCollectionCustomHeader'
import {ProductCollectionSelectionHeader} from './ProductCollectionSelectionHeader'
import {ProductCollectionDescriptionCell} from './ProductCollectionDescriptionCell'
import {ProductCollectionActionsCell} from './ProductCollectionActionsCell'
import {ProductCollection} from '../../../core/_models'

const productCollectionsColumns: ReadonlyArray<Column<ProductCollection>> = [
  {
    Header: (props) => <ProductCollectionCustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
    },
  },
  {
    Header: (props) => (
      <ProductCollectionCustomHeader tableProps={props} title='Photo' className='min-w-125px' />
    ),
    id: 'image_thumbnail_url',
    Cell: ({...props}) => <ProductCollectionInfoCell product={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <ProductCollectionCustomHeader tableProps={props} title='Name' className='min-w-125px' />
    ),
    accessor: 'name',
  },
  {
    Header: (props) => (
      <ProductCollectionCustomHeader tableProps={props} title='Code' className='min-w-125px' />
    ),
    accessor: 'code_collection',
  },
  {
    Header: (props) => (
      <ProductCollectionCustomHeader
        tableProps={props}
        title='Description'
        className='min-w-125px'
      />
    ),
    id: 'description',
    Cell: ({...props}) => (
      <ProductCollectionDescriptionCell Collection={props.data[props.row.index]} />
    ),
  },
  {
    Header: (props) => (
      <ProductCollectionCustomHeader
        tableProps={props}
        title='Actions'
        className='text-end min-w-100px'
      />
    ),
    id: 'actions',
    Cell: ({...props}) => <ProductCollectionActionsCell id={props.data[props.row.index].id} />,
  },
]

export {productCollectionsColumns}
