// import { ListViewProvider } from './../core/ListViewProvider'
// import { QueryRequestProvider } from './../core/QueryRequestProvider'
// import { QueryResponseProvider } from './../core/QueryResponseProvider'
import {KTCard} from '@/_metronic/helpers'
// import {ModifierBomListHeader} from './components/header/ModifierBomListHeader'
import {ModifierBomTable} from './table/ModifierBomTable'
import {ModifierBomListHeader} from './components/header/ModifierBomListHeader'

const ModifierBomList = () => {
  return (
    <>
      <KTCard className='shadow-wit-2'>
        <ModifierBomListHeader />
        <ModifierBomTable />
      </KTCard>
    </>
  )
}

// const ModifierBomListWrapper = () => (
//   <QueryRequestProvider>
//     <QueryResponseProvider>
//       <ListViewProvider>
//         <ModifierBomList />
//       </ListViewProvider>
//     </QueryResponseProvider>
//   </QueryRequestProvider>
// )

export {ModifierBomList}
