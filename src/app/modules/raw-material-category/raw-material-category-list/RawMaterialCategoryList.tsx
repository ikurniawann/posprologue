import {KTCard} from '../../../../_metronic/helpers'
import {RawMaterialCategoryListHeader} from './components/header/RawMaterialCategoryListHeader'
import {ListViewProvider} from './../core/ListViewProvider'
import {QueryRequestProvider} from './../core/QueryRequestProvider'
import {QueryResponseProvider} from './../core/QueryResponseProvider'
import {RawMaterialCategoryTable} from './table/RawMaterialCategoryListTable'

const RawMaterialCategoryList = () => {
  return (
    <>
      <KTCard>
        <RawMaterialCategoryListHeader />
        <RawMaterialCategoryTable />
      </KTCard>
    </>
  )
}

const RawMaterialCategoryListWrapper = () => (
  <QueryRequestProvider>
    <QueryResponseProvider>
      <ListViewProvider>
        <RawMaterialCategoryList />
      </ListViewProvider>
    </QueryResponseProvider>
  </QueryRequestProvider>
)

export {RawMaterialCategoryListWrapper}
