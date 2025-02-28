import { FC } from 'react'

type Props = {
  product: any
}

const ProductFavoriteCell: FC<Props> = ({product}) => {

  return (
    <div className='d-flex flex-column justify-content-center min-w-200px'>
      {product.collection?.length ? (
        <div className="d-flex flex-wrap gap-1">
          {product.collection.map((item, index) => (
            <span 
              key={index}
              className="badge text-info bg-light-info me-1"
            >
              {item.name}
            </span>
          ))}
        </div>
      ) : (
        <span>-</span>
      )}
    </div>
  )
}

export { ProductFavoriteCell }

