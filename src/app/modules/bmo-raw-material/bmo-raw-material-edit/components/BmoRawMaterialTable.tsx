import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {formatRupiah} from '@/app/utils'
import {FieldArray, useFormikContext} from 'formik'
import {useMemo} from 'react'
import {useLocation} from 'react-router-dom'

const BmoRawMaterialTable = () => {
  const form = useFormikContext<any>()
  const {pathname} = useLocation()
  const isReadOnly = useMemo(() => {
    return pathname.startsWith('/raw-material/production-raw-material-in-house/detail')
  }, [pathname])

  return (
    <>
      <FieldArray
        name='raw_material'
        render={({push, remove}) => (
          <>
            <table
              className='table align-middle table-row-dashed fs-6 gy-5 dataTable no-footer'
              id='production-raw-material-in-house-table'
            >
              <thead>
                <tr>
                  <th>No</th>
                  <th>Raw Material</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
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
                      <div className='row p-0'>
                        <InputGroup className='target-qty col' />
                        <div className='col' style={{marginTop: 2}}>
                          <DropdownSelect />
                        </div>
                      </div>
                    </td>
                    <td className='w-225px text-right'>1.700</td>
                    <td style={{maxWidth: 'max-content', whiteSpace: 'nowrap'}}>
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

export {BmoRawMaterialTable}
