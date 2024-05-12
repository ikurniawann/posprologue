// import { ListViewProvider } from './../core/ListViewProvider'
// import { QueryRequestProvider } from './../core/QueryRequestProvider'
// import { QueryResponseProvider } from './../core/QueryResponseProvider'
import {KTCard} from '@/_metronic/helpers'
// import {BmoProductListHeader} from './components/header/BmoProductListHeader'
import {BmoProductTable} from './table/BmoProductTable'
import {BmoProductListHeader} from './components/header/BmoProductListHeader'

const BmoProductList = () => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <BmoProductListHeader />
        <BmoProductTable />
      </KTCard>
    </>
  )
}

// const BmoProductListWrapper = () => (
//   <QueryRequestProvider>
//     <QueryResponseProvider>
//       <ListViewProvider>
//         <BmoProductList />
//       </ListViewProvider>
//     </QueryResponseProvider>
//   </QueryRequestProvider>
// )

export {BmoProductList}
