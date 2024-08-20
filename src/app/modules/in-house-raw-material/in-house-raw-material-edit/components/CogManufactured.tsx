import {useFormikContext} from 'formik'
import {Suspense, lazy, useMemo, useState} from 'react'
import {CogManufacturedCompositionTable} from './CogManufacturedCompositionTable'
import CogManufacturedOverhead from './CogManufacturedOverhead'
import {useLocation} from 'react-router-dom'
import {formatIntl, formatRupiah} from '@/app/utils'
import CogManufacturedAverageTable from './CogManufacturedAverageTable'

export const hppStatuses = {
  composition: 'composition',
  average: 'base on supplier',
}

function CogManufactured() {
  const form = useFormikContext<any>()
  const {values, setFieldValue} = form
  const {pathname} = useLocation()

  const {hpp_status} = values

  const isReadOnly = useMemo(() => {
    return pathname.startsWith('/raw-material/in-house-raw-material/detail')
  }, [pathname])

  const overhead = useMemo(() => {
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

      // overhead = Math.round(calculatedOverhead)
      return calculatedOverhead
    }

    return 0
  }, [values])

  return (
    <div>
      {!isReadOnly && (
        <>
          <p>HPP Status</p>
          <div>
            <div className='d-flex gap-3'>
              <input
                id={hppStatuses.composition}
                type='radio'
                value={hppStatuses.composition}
                checked={hpp_status === hppStatuses.composition}
                onChange={() => {
                  const copyRawMaterial = values.raw_material
                  setFieldValue(
                    'raw_material',
                    copyRawMaterial.map((x) => ({
                      ...x,
                      raw_material: {
                        ...x.raw_material,
                        raw: {
                          ...x.raw_material?.raw,
                          bom: 0,
                        },
                      },
                    }))
                  )
                  setFieldValue('hpp_status', hppStatuses.composition)
                  setFieldValue('averages', [])
                }}
              />
              <label htmlFor={hppStatuses.composition}>Composition each raw material</label>
            </div>
            <div className='d-flex gap-3'>
              <input
                id={hppStatuses.average}
                type='radio'
                value={hppStatuses.average}
                checked={hpp_status === hppStatuses.average}
                onChange={() => {
                  const copyRawMaterial = values.raw_material
                  setFieldValue(
                    'raw_material',
                    copyRawMaterial.map((x) => ({
                      ...x,
                      raw_material: {
                        ...x.raw_material,
                        raw: {
                          ...x.raw_material?.raw,
                          bom: 0,
                        },
                      },
                    }))
                  )
                  setFieldValue('hpp_status', hppStatuses.average)
                  setFieldValue('averages', [])
                }}
              />
              <label htmlFor={hppStatuses.average}>Base on supplier price</label>
            </div>
          </div>
        </>
      )}
      <div className='row'>
        <div className='col-12 col-lg-6'>
          <p className='mt-5'>Composition</p>
          {!isReadOnly && (
            <>
              {hpp_status === hppStatuses.composition && <CogManufacturedCompositionTable />}
              {hpp_status === hppStatuses.average && (
                <Suspense>
                  <CogManufacturedAverageTable />
                </Suspense>
              )}
            </>
          )}
          {isReadOnly && (
            <>
              <table
                className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
                id='production-raw-material-in-house-table'
              >
                <thead>
                  <tr>
                    <th className='w-40px'>No</th>
                    <th>Raw Material</th>
                    <th>Price</th>
                    <th>Quantity Requirement</th>
                    <th>Subtotal Requirement</th>
                    <th>Sent</th>
                    <th>Outstanding Quantity</th>
                    <th>Outstanding Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {(values.averages || []).length === 0 && (
                    <tr>
                      <td colSpan={8}>No Data</td>
                    </tr>
                  )}
                  {values?.averages?.map((raw, index) => {
                    console.log({raw: raw?.raw_material?.raw})
                    return (
                      <tr>
                        <td className='w-40px'>{index + 1}</td>
                        <td>{raw?.raw_material?.label || ''}</td>
                        <td className='w-150px'>
                          {formatRupiah(raw?.raw_material?.raw?.price || 0)}
                        </td>
                        <td className='w-150px'>{raw?.raw_material?.raw?.qty_requirement || 0}</td>
                        <td className='w-150px'>
                          {formatRupiah(raw?.raw_material?.raw?.subtotal_requirement || 0)}
                        </td>
                        <td className='w-150px'>
                          {formatRupiah(raw?.raw_material?.raw?.qty_sent || 0)}
                        </td>
                        <td className='w-150px'>{raw?.raw_material?.raw?.qty_outstanding || 0}</td>
                        <td className='w-150px'>
                          {formatRupiah(raw?.raw_material?.raw?.subtotal_outstanding || 0)}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </>
          )}
        </div>
        <div className='col-12 col-lg-6'>
          <p className='mt-5'>Overhead</p>
          {isReadOnly ? (
            <>
              <table
                className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
                id='production-raw-material-in-house-table'
              >
                <thead>
                  <tr>
                    <th className='w-40px'>No</th>
                    <th>Name</th>
                    <th className='w-150px'>Cost Per Quantity</th>
                    <th className='w-150px'>Cost</th>
                  </tr>
                </thead>
                <tbody>
                  {(values.overhead || []).length === 0 && (
                    <tr>
                      <td colSpan={4}>No Data</td>
                    </tr>
                  )}
                  {values.overhead?.map((x, index) => (
                    <tr>
                      <td>{index + 1}</td>
                      <td>{x?.overhead?.label || ''}</td>
                      <td>{formatIntl({num: overhead})}</td>
                      <td>{formatRupiah(x?.from_details?.total_overhead_cost || 0)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          ) : (
            <CogManufacturedOverhead />
          )}
        </div>
      </div>
    </div>
  )
}

export default CogManufactured
