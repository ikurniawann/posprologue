import {FC} from 'react'
import {KTIcon} from '@/_metronic/helpers'
import type {KitchenInventorySummary} from '../core/_models'
import './KitchenInventorySummaryCards.scss'

type Props = {
  summary: KitchenInventorySummary
}

const KitchenInventorySummaryCards: FC<Props> = ({summary}) => {
  const cards = [
    {
      key: 'tenant-restock',
      title: 'Tenant Needing Restock',
      value: String(summary.tenantNeedingRestock),
      theme: 'yellow' as const,
      icon: 'cube',
    },
    {
      key: 'items-restock',
      title: 'Total Items to Restock',
      value: String(summary.totalItemsToRestock),
      theme: 'red' as const,
      icon: 'chart-line',
    },
    {
      key: 'health',
      title: 'Inventory Health',
      value: `${summary.inventoryHealthPercent}%`,
      theme: 'green' as const,
      icon: 'chart-simple',
    },
  ]

  return (
    <div className='kitchen-summary-cards'>
      {cards.map((c) => (
        <div key={c.key} className={`kitchen-summary-card kitchen-summary-card--${c.theme}`}>
          <KTIcon
            iconName={c.icon}
            className={`kitchen-summary-card__icon text-${
              c.theme === 'yellow' ? 'warning' : c.theme
            }`}
          />
          <div className='kitchen-summary-card__title'>{c.title}</div>
          <div className='kitchen-summary-card__value'>{c.value}</div>
        </div>
      ))}
    </div>
  )
}

export {KitchenInventorySummaryCards}
