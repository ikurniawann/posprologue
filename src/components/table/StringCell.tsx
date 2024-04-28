/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC} from 'react'
import clsx from 'clsx'

type Props = {
  text: String
  className?: String
}

const StringCell: FC<Props> = ({text, className = ''}) => (
  <div className={clsx('d-flex align-items-center', className)}>{text || ''}</div>
)

export {StringCell}
