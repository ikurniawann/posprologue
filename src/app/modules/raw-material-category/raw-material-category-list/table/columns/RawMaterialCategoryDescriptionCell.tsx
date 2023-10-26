/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC} from 'react'
import parse from 'html-react-parser'
import {RawMaterialCategory} from '../../../core/_models'

type Props = {
  raw_material: RawMaterialCategory
}

const RawMaterialCategoryDescriptionCell: FC<Props> = ({raw_material}) => (
  <div className='d-flex align-items-center'>{parse(raw_material?.description || '')}</div>
)

export {RawMaterialCategoryDescriptionCell}
