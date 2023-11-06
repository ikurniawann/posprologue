import {AuthProvider} from '@/app/modules/auth/core/Auth'
import {DetailResponseProvider} from '../core/DetailResponseProvider'
import RawMaterialStockOpnameForm from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/components/RawMaterialStockOpnameForm'
import { RawMaterialStockOpnameDetailList } from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/table/RawMaterialStockOpnameDetailList'
import { QueryRequestProvider } from '@/app/modules/raw-material-stock-opname/core/QueryRequestProvider'
import { QueryResponseProvider } from '@/app/modules/raw-material-stock-opname/core/QueryResponseProvider'
import { ListViewProvider } from '@/app/modules/raw-material-stock-opname/core/ListViewProvider'

const RawMaterialStockOpnameDetail = () => {
  return (
    <>
      <RawMaterialStockOpnameForm />
    </>
  )
}

const RawMaterialStockOpnameDetailWrapper = () => {
  return (
    <AuthProvider>
      <QueryRequestProvider>
        <QueryResponseProvider>
          <ListViewProvider>
            <DetailResponseProvider>
              <RawMaterialStockOpnameDetail />
            </DetailResponseProvider>
          </ListViewProvider>
        </QueryResponseProvider>
      </QueryRequestProvider>
    </AuthProvider>
  )
}

export default RawMaterialStockOpnameDetailWrapper
