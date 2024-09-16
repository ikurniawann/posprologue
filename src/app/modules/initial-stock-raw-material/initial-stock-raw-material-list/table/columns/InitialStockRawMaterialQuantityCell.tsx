import { InitialStockRawMaterial } from "../../../core/_models"
import { ProductPriceMinQtyCellItem } from "../../components/price/ProductPriceMinQtyCellItem"

type Props = {
  index?: number,
  raw_material?: InitialStockRawMaterial,
}

const InitialStockRawMaterialQuantityCell = ({ index, raw_material }) => {
  return (
    <div className='h-100 min-w-200px'>
      <div className='d-flex align-items-center h-100 gap-2'>
        <ProductPriceMinQtyCellItem
          index={index}
          raw_material={raw_material} />
      </div>
    </div>
  )
}

export { InitialStockRawMaterialQuantityCell }
