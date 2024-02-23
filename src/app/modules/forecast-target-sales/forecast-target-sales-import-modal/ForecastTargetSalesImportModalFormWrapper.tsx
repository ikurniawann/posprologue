import {useQuery} from 'react-query'
import {useListView} from '../core/ListViewProvider'
import { ForecastTargetSalesImportForm } from './ForecastTargetSalesImportForm'

const ForecastTargetSalesImportModalFormWrapper = () => {
  const {itemId, setItemId} = useListView()

  // if (!itemId) {
    return <ForecastTargetSalesImportForm data={undefined!} />
  // }

  // return null
}

export {ForecastTargetSalesImportModalFormWrapper}
