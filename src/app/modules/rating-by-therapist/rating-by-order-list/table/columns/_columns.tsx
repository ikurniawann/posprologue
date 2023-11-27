import {Column} from 'react-table'
import {RatingByOrder} from '../../../core/_models'
import {RatingByOrderActionsCell} from './RatingByOrderActionsCell'
import {RatingByOrderCommonCell} from './RatingByOrderCommonCell'
import {RatingByOrderCustomHeader} from './RatingByOrderCustomHeader'
import {RatingByOrderObjectNameCell} from './RatingByOrderObjectNameCell'
import {RatingByOrderRatingCell} from './RatingByOrderRatingCell'
import {RatingByOrderTotalCell} from './RatingByOrderTotalCell'
import {RatingByTherapistOrderCountCell} from './RatingByTherapistOrderCountCell'
import {RatingByTherapistOutletCell} from './RatingByTherapistOutletCell'

const ratingByOrderColumns: ReadonlyArray<Column<RatingByOrder>> = [
  {
    Header: (props) => <RatingByOrderCustomHeader tableProps={props} title='No' />,
    id: 'no',
    Cell: (props) => {
      //   return <label>{props.row.index + 1 + props.initialState.pageIndex * 10}</label>
      return <label>{props.row.index + 1}</label>
    },
  },
  {
    Header: (props) => <RatingByOrderCustomHeader tableProps={props} title='Therapist' />,
    id: 'therapist',
    Cell: (props) => (
      <RatingByOrderObjectNameCell order={props.data[props.row.index]} name='therapist' />
    ),
  },
  {
    Header: (props) => <RatingByOrderCustomHeader tableProps={props} title='Brand' />,
    id: 'brand',
    Cell: (props) => (
      <RatingByOrderObjectNameCell order={props.data[props.row.index]} name='brand' />
    ),
  },
  {
    Header: (props) => <RatingByOrderCustomHeader tableProps={props} title='Sub Brand' />,
    id: 'sub_brand',
    Cell: (props) => (
      <RatingByOrderObjectNameCell order={props.data[props.row.index]} name='sub_brand' />
    ),
  },
  {
    Header: (props) => <RatingByOrderCustomHeader tableProps={props} title='Outlet' />,
    id: 'outlet',
    Cell: (props) => (
      <RatingByTherapistOutletCell order={props.data[props.row.index]} name='outlet' />
    ),
  },
  {
    Header: (props) => <RatingByOrderCustomHeader tableProps={props} title='Order Count' />,
    id: 'order_count',
    Cell: (props) => <RatingByTherapistOrderCountCell order={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <RatingByOrderCustomHeader tableProps={props} title='Total' />,
    id: 'total',
    Cell: (props) => <RatingByOrderTotalCell order={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <RatingByOrderCustomHeader tableProps={props} title='Rating' />,
    id: 'rating',
    Cell: (props) => <RatingByOrderRatingCell order={props.data[props.row.index]} />,
  },
  {
    Header: (props) => (
      <RatingByOrderCustomHeader
        tableProps={props}
        title='Actions'
        className='text-end min-w-100px'
      />
    ),
    id: 'actions',
    Cell: ({...props}) => <RatingByOrderActionsCell order={props.data[props.row.index]} />,
  },
]

export {ratingByOrderColumns}
