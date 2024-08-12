// import { ListViewProvider } from './../core/ListViewProvider'
// import { QueryRequestProvider } from './../core/QueryRequestProvider'
// import { QueryResponseProvider } from './../core/QueryResponseProvider'
import {KTCard} from '@/_metronic/helpers'
import {InHouseRawMaterialListHeader} from './components/header/InHouseRawMaterialListHeader'
import {InHouseRawMaterialTable} from './table/InHouseRawMaterialTable'
import {InHouseRawMaterialGrid} from './components/grid/InHouseRawMaterialGrid'
// import { InHouseRawMaterialTable } from './table/InHouseRawMaterialListTable'
// import { InHouseRawMaterialListHeader } from './components/header/InHouseRawMaterialListHeader'

const InHouseRawMaterialList = () => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <InHouseRawMaterialListHeader />
        <InHouseRawMaterialGrid />
        <InHouseRawMaterialTable />
      </KTCard>
    </>
  )
}

// const InHouseRawMaterialListWrapper = () => (
//   <QueryRequestProvider>
//     <QueryResponseProvider>
//       <ListViewProvider>
//         <InHouseRawMaterialList />
//       </ListViewProvider>
//     </QueryResponseProvider>
//   </QueryRequestProvider>
// )

export {InHouseRawMaterialList}
