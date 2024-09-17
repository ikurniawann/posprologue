import {FC} from 'react'
import { InitialStockRawMaterial } from '../../../core/_models'

type Props = {
  raw_material: InitialStockRawMaterial
}

const InitialStockRawMaterialCategoryCell: FC<Props> = ({raw_material}) => {
  return <div className='d-flex align-items-center'>{raw_material?.category_data?.name || '-'}</div>
}

export {InitialStockRawMaterialCategoryCell}
