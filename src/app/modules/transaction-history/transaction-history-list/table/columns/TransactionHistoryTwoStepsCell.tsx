import {FC} from 'react'

type Props = {
  two_steps?: string
}

const UserTwoStepsCell: FC<Props> = ({two_steps}) => (
  <>
    {two_steps === 'Completed' ? (
      <div className='badge badge-light-success fw-bolder'>{two_steps}</div>
    ) : (
      <div className='badge badge-light-warning fw-bolder'>{two_steps}</div>
    )}
  </>
)

export {UserTwoStepsCell}
