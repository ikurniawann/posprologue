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
      case 'in process':
      case 'partial':
        return 'badge-warning'
      case 'finished':
        return 'badge-success'
      default:
        return 'badge-secondary'
    }
  }, [status])

  return <span className={clsx('badge', color, className)}>{status}</span>
}

export {ColoredCell}
