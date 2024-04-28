// import { ListViewProvider } from './../core/ListViewProvider'
// import { QueryRequestProvider } from './../core/QueryRequestProvider'
// import { QueryResponseProvider } from './../core/QueryResponseProvider'
import {KTCard} from '@/_metronic/helpers'
import {ProductionRawMaterialInHouseListHeader} from './components/header/ProductionRawMaterialInHouseListHeader'
import {ProductionRawMaterialInHouseTable} from './table/ProductionRawMaterialInHouseTable'
// import { ProductionRawMaterialInHouseTable } from './table/ProductionRawMaterialInHouseListTable'
// import { ProductionRawMaterialInHouseListHeader } from './components/header/ProductionRawMaterialInHouseListHeader'

const ProductionRawMaterialInHouseList = () => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <ProductionRawMaterialInHouseListHeader />
        <ProductionRawMaterialInHouseTable />
      </KTCard>
    </>
  )
}

// const ProductionRawMaterialInHouseListWrapper = () => (
//   <QueryRequestProvider>
//     <QueryResponseProvider>
//       <ListViewProvider>
//         <ProductionRawMaterialInHouseList />
//       </ListViewProvider>
//     </QueryResponseProvider>
//   </QueryRequestProvider>
// )

export {ProductionRawMaterialInHouseList}
