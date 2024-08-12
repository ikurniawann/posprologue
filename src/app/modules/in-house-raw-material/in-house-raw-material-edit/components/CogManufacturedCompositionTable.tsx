import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {formatRupiah} from '@/app/utils'
import {FieldArray, useFormikContext} from 'formik'
import {lazy, useEffect, useMemo, useState} from 'react'
import {Link, useLocation} from 'react-router-dom'
import DropdownRawMaterial from './DropdownRawMaterial'
import clsx from 'clsx'
import {KTIcon} from '@/_metronic/helpers'
import RawMaterialRowForm from './RawMaterialRowForm'
import {getRawMaterialBomByRawMaterialId} from '../../core/_request'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {useAuth} from '@/app/modules/auth'

const RawMaterialRow = lazy(() => import('./RawMaterialRow'))

const CogManufacturedCompositionTable = () => {
  const auth = useAuth()

  const form = useFormikContext<any>()
  const {values, errors, handleBlur, handleChange, setFieldValue} = form
  const {pathname} = useLocation()
  const isReadOnly = useMemo(() => {
    return pathname.startsWith('/raw-material/production-raw-material-in-house/detail')
  }, [pathname])

  const [isLoading, setIsLoading] = useState(false)
  const [boms, setBoms] = useState<any[]>([])

  const getRawMaterialBoms = async () => {
    if (values?.raw_material?.length) {
      const getBoms = async (ids: string[]) => {
        setIsLoading(true)
        try {
          const resArr = await Promise.all(
            ids.map(async (x) => {
              const res = await getRawMaterialBomByRawMaterialId(
                x,
                auth?.currentUser?.detail_data?.outlet?.guid || ''
              )
              if (res?.response?.code === RESP.SUCCESS) {
                return res?.response?.data?.raw_material_bom_details
              }

              return []
            })
          )

          console.log({resArr})
          return resArr || []
        } catch (error) {
          return []
        } finally {
          setIsLoading(false)
        }
      }
      const ids = values?.raw_material?.map((raw) => raw?.raw_material?.value)
      const datas: any[] = (await getBoms(ids)) || []
      console.log({datas})
      const copyRawMaterial: any[] = values.raw_material
      const copyBoms: any[] = []
      let i = 0
      for (let details of datas) {
        if (details && details?.length) {
          for (const detail of details) {
            copyBoms.push(detail)
            copyRawMaterial[i].raw_material.raw.bom = detail?.raw_material_price * detail?.quantity
          }
        }
        i++
      }
      setBoms(copyBoms)
      setFieldValue('raw_material', copyRawMaterial)
      setFieldValue(
        'averages',
        copyBoms.map((x) => ({
          raw_material: {
            raw: {
              ...x,
              price: x.raw_material_price,
              large_unit_id: x.unit_large_id,
              large_unit_name: x.unit_large_name,
            },
            value: x.raw_material_id,
            label: x.raw_material_name,
          },
          qty: x.quantity,
        }))
      )
    }
  }

  useEffect(() => {
    getRawMaterialBoms()
  }, [values?.raw_material])

  return (
    <>
      <table
        className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
        id='production-raw-material-in-house-table'
      >
        <thead>
          <tr>
            <th className='w-40px'>No</th>
            <th>Raw Material</th>
            <th>Quantity</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {/* {!hideForm && <RawMaterialRowForm push={push} />} */}
          {isLoading && (
            <tr>
              <td className='w-40px'>
                <div
                  className='h-15px w-100'
                  style={{
                    backgroundColor: 'rgb(229 231 235)',
                  }}
                />
              </td>
              <td>
                <div
                  className='h-15px w-100'
                  style={{
                    backgroundColor: 'rgb(229 231 235)',
                  }}
                />
              </td>
              <td className='w-150px'>
                <div
                  className='h-15px w-100'
                  style={{
                    backgroundColor: 'rgb(229 231 235)',
                  }}
                />
              </td>
              <td className='w-150px'>
                <div
                  className='h-15px w-100'
                  style={{
                    backgroundColor: 'rgb(229 231 235)',
                  }}
                />
              </td>
            </tr>
          )}
          {boms.length === 0 && !isLoading && (
            <tr>
              <td colSpan={4} align='center'>
                No Data
              </td>
            </tr>
          )}
          {boms?.map((raw, index) => {
            const subtotal = (raw?.quantity || 0) * (raw?.raw_material_price || 0)
            return (
              <tr>
                <td className='w-40px'>{index + 1}</td>
                <td>{raw?.raw_material_name || ''}</td>
                <td className='w-150px'>
                  {raw?.quantity || ''} {raw?.unit_large_name || ''}
                </td>
                <td className='w-150px'>{formatRupiah(subtotal || 0)}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </>
  )
}

export {CogManufacturedCompositionTable}
