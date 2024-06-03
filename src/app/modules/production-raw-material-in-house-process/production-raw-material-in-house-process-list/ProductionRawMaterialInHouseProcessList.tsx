import {KTCard} from '@/_metronic/helpers'
import {ProductionRawMaterialInHouseProcessGrid} from './components/grid/ProductionRawMaterialInHouseProcessGrid'
import {ProductionRawMaterialInHouseProcessListHeader} from './components/header/ProductionRawMaterialInHouseProcessListHeader'
import {ProductionRawMaterialInHouseProcessTable} from './table/ProductionRawMaterialInHouseProcessTable'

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
