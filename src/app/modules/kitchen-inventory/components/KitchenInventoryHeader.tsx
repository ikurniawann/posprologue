import {FC} from 'react'
import './KitchenInventoryHeader.scss'

const KitchenInventoryHeader: FC = () => {
  return (
    <div className='kitchen-inventory-header'>
      <div className='kitchen-inventory-header__logo'>
        <img src='/media/logos/logo-main-svg.svg' alt='Logo' className='kitchen-inventory-header__logo-img' />
      </div>
      <div className='kitchen-inventory-header__text'>
        <h2 className='kitchen-inventory-header__title'>Kitchen Inventory Dashboard</h2>
        <p className='kitchen-inventory-header__subtitle'>Real Time Stock Monitoring</p>
      </div>
    </div>
  )
}

export {KitchenInventoryHeader}
