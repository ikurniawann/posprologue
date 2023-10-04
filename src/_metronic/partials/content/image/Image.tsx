import {FC} from 'react'

type Props = {
  src: string | undefined
  className?: string | undefined
  placeholder?: string | undefined
  placeholderType?: string | undefined
}

const Image: FC<Props> = ({src, className, placeholder, placeholderType}) => {
  return (
    <object data={placeholder} type={placeholderType} className={className}>
      <img src={src} className={className} />
    </object>
  )
}

export {Image}
