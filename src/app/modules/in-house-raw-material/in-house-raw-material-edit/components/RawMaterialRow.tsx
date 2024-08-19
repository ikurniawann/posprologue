import clsx from 'clsx'
import DropdownRawMaterial from './DropdownRawMaterial'
import {useFormikContext} from 'formik'
import {useMemo} from 'react'
import {formatIntl, formatRupiah} from '@/app/utils'
import {hppStatuses} from './CogManufactured'

const RawMaterialRow = ({raw, remove, index}) => {
  const form = useFormikContext<any>()
  const {handleBlur, errors, values} = form

  const overheadValue = useMemo(() => {
    if (values?.overhead?.length) {
      const totalOverhead = values?.overhead?.reduce((sum, item) => {
        sum += Number(item?.cost || '0')

        return sum
      }, 0)

      const totalQtyRawMaterial = values?.raw_material?.reduce((sum, item) => {
        sum += Number(item?.qty || '0')

        return sum
      }, 0)

      const calculatedOverhead = totalOverhead / totalQtyRawMaterial

      return Math.round(calculatedOverhead)
    }

    return 0
  }, [values])

  const averageBomValue = useMemo(() => {
    if (values?.hpp_status === hppStatuses.composition) {
      return raw?.raw_material?.raw?.bom
    }

    const totalAverages = values?.averages?.reduce((sum, x) => {
      sum += x?.raw_material?.raw?.price * parseInt(x?.quantity)
      return sum
    }, 0)

    const totalRawMaterial = values?.raw_material?.reduce((sum, x) => {
      sum += parseInt(x.qty)
      return sum
    }, 0)

    return totalAverages / totalRawMaterial
  }, [values])

  return (
    <tr>
      <td className='w-35px'>{index + 1}</td>
      <td className='w-50'>
        <span>{raw?.raw_material?.label}</span>
      </td>
      <td className='w-150px'>
        <span>{formatRupiah(raw?.raw_material?.raw?.price || 0)}</span>
      </td>
      <td className='w-150px'>{formatIntl({num: averageBomValue || 0, fraction: 2})}</td>
      <td className='w-150px'>{formatIntl({num: overheadValue || 0, fraction: 2})}</td>
      <td className='w-200px'>
        <span>
          {values?.raw_material?.[index]?.qty || 0}{' '}
          {raw?.raw_material?.raw?.large_unit_name || 'unit'}
        </span>
      </td>
      <td style={{maxWidth: 'max-content'}}>
        <button
          type='button'
          className='btn btn-danger'
          onClick={() => {
            const copyDeleted = values.deleted?.slice(0) || []

            copyDeleted.push(raw)
            form.setFieldValue('deleted', copyDeleted)
            remove(index)
          }}
        >
          Delete
        </button>
      </td>
    </tr>
  )
}

export default RawMaterialRow
