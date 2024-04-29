import { DropdownSelect } from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import { InputGroup } from '@/_metronic/partials/content/input-group/InputGroup'
import { formatRupiah } from '@/app/utils'
import { FieldArray, useFormikContext } from 'formik'
import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'

const ProductionRawMaterialInHouseFormTable = () => {
  const form = useFormikContext<any>()
  const { pathname } = useLocation()
  const isReadOnly = useMemo(() => {
    return pathname.startsWith('/raw-material/production-raw-material-in-house/detail')
  }, [pathname])

  if (isReadOnly) {
    return (
      <>
        <div className='table-responsive'>
          <table
            className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
            id='production-raw-material-in-house-table'
          >
            <thead>
              <tr>
                <th>No</th>
                <th className='whitespace-nowrap'>Raw Material</th>
                <th className='whitespace-nowrap'>Price</th>
                <th className='whitespace-nowrap'>Target Quantity</th>
                <th className='whitespace-nowrap'>Target Amount</th>
                <th className='whitespace-nowrap'>Outstanding Quantity</th>
                <th className='whitespace-nowrap'>Outstanding Amount</th>
                <th className='whitespace-nowrap'>Status Proses</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {form?.values?.raw_material?.map((raw, index) => (
                <tr>
                  <td>{index + 1}</td>
                  <td className='w-225px'>{raw.raw_material?.name}</td>
                  <td className='w-225px'>
                    {`${formatRupiah(raw.raw_material?.price)}/${raw.raw_material?.unit}`}
                  </td>
                  <td className='w-225px'>{`${raw.target}/${raw.raw_material?.unit}`}</td>
                  <td className='w-225px'>{formatRupiah(raw.amount)}</td>
                  <td className='w-225px'>{raw.outstanding_qty}</td>
                  <td className='w-225px'>{raw.outstanding_amount}</td>
                  <td className='w-225px'>{raw.status}</td>
                  <td style={{ maxWidth: 'max-content' }}>
                    <button type='button' className='btn btn-primary'>
                      Process
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    )
  }

  return (
    <>
      <FieldArray
        name='raw_material'
        render={({ push, remove }) => (
          <>
            <table
              className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
              id='production-raw-material-in-house-table'
            >
              <thead>
                <tr>
                  <th>No</th>
                  <th>Raw Material</th>
                  <th>Target Quantity</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {form?.values?.raw_material?.map((raw, index) => (
                  <tr>
                    <td>{index + 1}</td>
                    <td>
                      <DropdownSelect />
                    </td>
                    <td className='w-225px'>
                      <InputGroup className='target-qty' />
                    </td>
                    <td style={{ maxWidth: 'max-content' }}>
                      <button
                        type='button'
                        className='btn btn-danger'
                        onClick={() => remove(index)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button
              type='button'
              className='btn btn-primary'
              onClick={() =>
                push({
                  raw_material: null,
                  qty: 0,
                })
              }
            >
              Add Raw Material
            </button>
          </>
        )}
      />
    </>
  )
}

export { ProductionRawMaterialInHouseFormTable }
