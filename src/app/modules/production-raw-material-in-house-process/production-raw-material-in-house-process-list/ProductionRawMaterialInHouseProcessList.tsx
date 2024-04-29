import {KTCard} from '@/_metronic/helpers'
import {ProductionRawMaterialInHouseProcessListHeader} from './components/header/ProductionRawMaterialInHouseProcessListHeader'
import {ProductionRawMaterialInHouseProcessTable} from './table/ProductionRawMaterialInHouseProcessTable'
import {ProductionRawMaterialInHouseProcessGrid} from './components/grid/ProductionRawMaterialInHouseProcessGrid'

const ProductionRawMaterialInHouseProcessList = () => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <ProductionRawMaterialInHouseProcessListHeader />
        <ProductionRawMaterialInHouseProcessGrid />
        <ProductionRawMaterialInHouseProcessTable />
      </KTCard>
    </>
  )
}

export {ProductionRawMaterialInHouseProcessList}
