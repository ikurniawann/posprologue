/* eslint-disable jsx-a11y/anchor-is-valid */
import {FC} from 'react'
import parse from 'html-react-parser'
import {RawMaterial} from '../../../core/_models'

type Props = {
  raw_material: RawMaterial
}

const RawMaterialUnitSmallCell: FC<Props> = ({raw_material}) => {
  return (
    <div className='d-flex align-items-center'>{`${raw_material?.weight}${' '}${
      raw_material?.small_unit_name
    }${' '}(${raw_material?.conversion}${' '}${raw_material?.large_unit_name})`}</div>
  )
}

export {RawMaterialUnitSmallCell}
