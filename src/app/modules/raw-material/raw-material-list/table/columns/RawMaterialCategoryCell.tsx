import {FC} from 'react'
import {RawMaterial} from '../../../core/_models'

type Props = {
  raw_material: RawMaterial
}

const RawMaterialCategoryCell: FC<Props> = ({raw_material}) => {
  return <div className='d-flex align-items-center'>{raw_material?.category_data?.name || '-'}</div>
}

export {RawMaterialCategoryCell}
