import {FC} from 'react'
import {KitchenInventoryPage} from './KitchenInventoryPage'
import './KitchenInventoryWrapper.scss'

const KitchenInventoryWrapper: FC = () => (
  <div className='kitchen-inventory-fullscreen'>
    <KitchenInventoryPage />
  </div>
)

export default KitchenInventoryWrapper
