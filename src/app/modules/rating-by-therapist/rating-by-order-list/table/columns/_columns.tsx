import {Column} from 'react-table'
import {RatingByTherapist} from '../../../core/_models'
import {RatingByOrderActionsCell} from './RatingByOrderActionsCell'
import {RatingByOrderCustomHeader} from './RatingByOrderCustomHeader'
import {RatingByOrderRatingCell} from './RatingByOrderRatingCell'
import {RatingByTherapistBrandCell} from './RatingByTherapistBrandCell'
import {RatingByTherapistOrderCountCell} from './RatingByTherapistOrderCountCell'
import {RatingByTherapistOrderTotalCell} from './RatingByTherapistOrderTotalCell'
import {RatingByTherapistOutletCell} from './RatingByTherapistOutletCell'
import {RatingByTherapistPicNameCell} from './RatingByTherapistPicNameCell'
import {RatingByTherapistSubBrandCell} from './RatingByTherapistSubBrandCell'

const ratingByOrderColumns: ReadonlyArray<Column<RatingByTherapist>> = [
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
    Cell: (props) => <RatingByTherapistPicNameCell order={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <RatingByOrderCustomHeader tableProps={props} title='Brand' />,
    id: 'brand',
    Cell: (props) => <RatingByTherapistBrandCell order={props.data[props.row.index]} />,
  },
  {
    Header: (props) => <RatingByOrderCustomHeader tableProps={props} title='Sub Brand' />,
    id: 'sub_brand',
    Cell: (props) => <RatingByTherapistSubBrandCell order={props.data[props.row.index]} />,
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
    Cell: (props) => <RatingByTherapistOrderTotalCell order={props.data[props.row.index]} />,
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
