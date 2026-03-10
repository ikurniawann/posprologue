import {FC} from 'react'
import {dummyKitchenInventoryData} from './core/_models'
import {KitchenInventoryHeader} from './components/KitchenInventoryHeader'
import {KitchenInventorySummaryCards} from './components/KitchenInventorySummaryCards'
import {KitchenInventoryTenantSection} from './components/KitchenInventoryTenantSection'

const KitchenInventoryPage: FC = () => {
  // TODO: replace with API data (e.g. useQuery) when backend is ready
  const data = dummyKitchenInventoryData

  return (
    <div className='kitchen-inventory-page'>
      <div className='mb-5'>
        <KitchenInventoryHeader />
      </div>
      <div className='mb-5 mb-xl-8'>
        <KitchenInventorySummaryCards summary={data.summary} />
      </div>
      <div>
        {data.tenants.map((tenant) => (
          <KitchenInventoryTenantSection key={tenant.id} tenant={tenant} />
        ))}
      </div>
    </div>
  )
}

export {KitchenInventoryPage}
