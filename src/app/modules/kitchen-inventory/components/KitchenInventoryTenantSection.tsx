import {FC} from 'react'
import type {KitchenInventoryTenant} from '../core/_models'
import {KitchenInventoryItemCard} from './KitchenInventoryItemCard'
import './KitchenInventoryTenantSection.scss'

type Props = {
  tenant: KitchenInventoryTenant
}

const KitchenInventoryTenantSection: FC<Props> = ({tenant}) => {
  return (
    <section className='kitchen-tenant-section'>
      <h3 className='kitchen-tenant-section__title'>{tenant.name}</h3>
      <div className='kitchen-tenant-section__grid'>
        {tenant.items.map((item) => (
          <KitchenInventoryItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  )
}

export {KitchenInventoryTenantSection}
