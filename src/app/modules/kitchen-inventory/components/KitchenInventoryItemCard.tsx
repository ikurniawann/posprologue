import {FC} from 'react'
import type {KitchenInventoryItem} from '../core/_models'
import './KitchenInventoryItemCard.scss'

type Props = {
  item: KitchenInventoryItem
}

const KitchenInventoryItemCard: FC<Props> = ({item}) => {
  const isLow = item.stockStatus === 'low'
  const quantityDisplay = `${item.quantity}${item.unit}`

  return (
    <div className='kitchen-item-card'>
      <div className='kitchen-item-card__name'>{item.name}</div>
      <div
        className={`kitchen-item-card__stock-label kitchen-item-card__stock-label--${item.stockStatus}`}
      >
        Stock
      </div>
      <div className='kitchen-item-card__progress-wrap'>
        <div className='kitchen-item-card__progress'>
          <div
            className={`kitchen-item-card__progress-bar kitchen-item-card__progress-bar--${item.stockStatus}`}
            style={{width: `${Math.min(100, Math.max(0, item.stockLevelPercent))}%`}}
          />
        </div>
        <span className='kitchen-item-card__quantity'>{quantityDisplay}</span>
      </div>
    </div>
  )
}

export {KitchenInventoryItemCard}
