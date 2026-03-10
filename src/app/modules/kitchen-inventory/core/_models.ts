export interface KitchenInventorySummary {
  tenantNeedingRestock: number
  totalItemsToRestock: number
  inventoryHealthPercent: number
}

export type StockStatus = 'sufficient' | 'low'

export interface KitchenInventoryItem {
  id: string
  name: string
  stockStatus: StockStatus
  /** 0–100 */
  stockLevelPercent: number
  quantity: number
  unit: string
}

export interface KitchenInventoryTenant {
  id: string
  name: string
  items: KitchenInventoryItem[]
}

export interface KitchenInventoryData {
  summary: KitchenInventorySummary
  tenants: KitchenInventoryTenant[]
}

// Dummy data for development; replace with API later
export const dummyKitchenInventoryData: KitchenInventoryData = {
  summary: {
    tenantNeedingRestock: 5,
    totalItemsToRestock: 18,
    inventoryHealthPercent: 85,
  },
  tenants: [
    {
      id: 'tenant-1',
      name: 'Tenant 1',
      items: [
        { id: '1', name: 'Bread Flour', stockStatus: 'sufficient', stockLevelPercent: 75, quantity: 15, unit: 'kg' },
        { id: '2', name: 'Butter', stockStatus: 'low', stockLevelPercent: 20, quantity: 1, unit: 'kg' },
        { id: '3', name: 'Sugar', stockStatus: 'sufficient', stockLevelPercent: 90, quantity: 25, unit: 'kg' },
        { id: '4', name: 'Cooking Oil', stockStatus: 'low', stockLevelPercent: 15, quantity: 2, unit: 'L' },
        { id: '5', name: 'Eggs', stockStatus: 'sufficient', stockLevelPercent: 60, quantity: 120, unit: 'pcs' },
        { id: '6', name: 'Milk', stockStatus: 'sufficient', stockLevelPercent: 70, quantity: 10, unit: 'L' },
        { id: '7', name: 'Yeast', stockStatus: 'low', stockLevelPercent: 10, quantity: 0.5, unit: 'kg' },
        { id: '8', name: 'Salt', stockStatus: 'sufficient', stockLevelPercent: 95, quantity: 8, unit: 'kg' },
      ],
    },
    {
      id: 'tenant-2',
      name: 'Tenant 2',
      items: [
        { id: '9', name: 'All-Purpose Flour', stockStatus: 'sufficient', stockLevelPercent: 80, quantity: 20, unit: 'kg' },
        { id: '10', name: 'Chocolate Chips', stockStatus: 'low', stockLevelPercent: 25, quantity: 1, unit: 'kg' },
        { id: '11', name: 'Vanilla Extract', stockStatus: 'low', stockLevelPercent: 5, quantity: 0.2, unit: 'L' },
        { id: '12', name: 'Baking Powder', stockStatus: 'sufficient', stockLevelPercent: 65, quantity: 2, unit: 'kg' },
        { id: '13', name: 'Honey', stockStatus: 'sufficient', stockLevelPercent: 55, quantity: 3, unit: 'kg' },
        { id: '14', name: 'Cinnamon', stockStatus: 'low', stockLevelPercent: 18, quantity: 0.3, unit: 'kg' },
      ],
    },
    {
      id: 'tenant-3',
      name: 'Tenant 3',
      items: [
        { id: '15', name: 'Tomato Sauce', stockStatus: 'sufficient', stockLevelPercent: 72, quantity: 15, unit: 'kg' },
        { id: '16', name: 'Pasta', stockStatus: 'sufficient', stockLevelPercent: 88, quantity: 30, unit: 'kg' },
        { id: '17', name: 'Olive Oil', stockStatus: 'low', stockLevelPercent: 12, quantity: 1, unit: 'L' },
        { id: '18', name: 'Garlic', stockStatus: 'sufficient', stockLevelPercent: 50, quantity: 5, unit: 'kg' },
      ],
    },
  ],
}
