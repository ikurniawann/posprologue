import {FC, useMemo} from 'react'
import clsx from 'clsx'

type Props = {
  status: string
  className?: string
}

const ColoredCell: FC<Props> = ({status, className}) => {
  const color = useMemo(() => {
    console.log({status})
    switch (status?.toLowerCase()) {
      case 'low':
      case 'draft':
        return 'badge-secondary'
      case 'medium':
      case 'partial':
        return 'badge-warning'
      case 'in process':
      case 'available':
        return 'badge-primary'
      case 'high':
      case 'very high':
      case 'not available':
        return 'badge-danger'
      case 'finished':
        return 'badge-success'
      default:
        return 'badge-secondary'
    }
  }, [status])

  return <span className={clsx('badge', color, className)}>{status}</span>
}

export {ColoredCell}
