// import { ListViewProvider } from './../core/ListViewProvider'
// import { QueryRequestProvider } from './../core/QueryRequestProvider'
// import { QueryResponseProvider } from './../core/QueryResponseProvider'
import {KTCard} from '@/_metronic/helpers'
// import {BmoRawMaterialListHeader} from './components/header/BmoRawMaterialListHeader'
import {BmoRawMaterialTable} from './table/BmoRawMaterialTable'
import {BmoRawMaterialListHeader} from './components/header/BmoRawMaterialListHeader'

const BmoRawMaterialList = () => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <BmoRawMaterialListHeader />
        <BmoRawMaterialTable />
      </KTCard>
    </>
  )
}

// const BmoRawMaterialListWrapper = () => (
//   <QueryRequestProvider>
//     <QueryResponseProvider>
//       <ListViewProvider>
//         <BmoRawMaterialList />
//       </ListViewProvider>
//     </QueryResponseProvider>
//   </QueryRequestProvider>
// )

export {BmoRawMaterialList}
