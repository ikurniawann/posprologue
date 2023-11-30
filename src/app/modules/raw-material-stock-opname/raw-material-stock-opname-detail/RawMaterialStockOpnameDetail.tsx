import {AuthProvider} from '@/app/modules/auth/core/Auth'
import {DetailResponseProvider} from '../core/DetailResponseProvider'
import RawMaterialStockOpnameForm from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/components/RawMaterialStockOpnameForm'
import { RawMaterialStockOpnameDetailList } from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/table/RawMaterialStockOpnameDetailList'
import { ListRawMaterialStockProvider } from '@/app/modules/raw-material-stock-opname/core/ListRawMaterialStockProvider'
import { QueryRequestProvider } from '@/app/modules/raw-material-stock/core/QueryRequestProvider'
import { QueryResponseProvider } from '@/app/modules/raw-material-stock/core/QueryResponseProvider'
import { ListViewProvider } from '@/app/modules/raw-material-stock/core/ListViewProvider'
import { StockOpnameDetailProvider } from '@/app/modules/raw-material-stock-opname/core/StockOpnameDetailProvider'
import { ListStockOpnameDetailProvider } from '@/app/modules/raw-material-stock-opname/core/ListStockOpnameDetailProvider'
import { ListStockOpnameDetailRequestProvider } from '@/app/modules/raw-material-stock-opname/core/ListStockOpnameDetailRequestProvider'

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
            <StockOpnameDetailProvider>
              <ListStockOpnameDetailRequestProvider>
                <ListStockOpnameDetailProvider>
                  <DetailResponseProvider>
                    <RawMaterialStockOpnameDetail />
                  </DetailResponseProvider>
                </ListStockOpnameDetailProvider>
              </ListStockOpnameDetailRequestProvider>
            </StockOpnameDetailProvider>
          </ListViewProvider>
        </QueryResponseProvider>
      </QueryRequestProvider>
    </AuthProvider>
  )
}

export default RawMaterialStockOpnameDetailWrapper
