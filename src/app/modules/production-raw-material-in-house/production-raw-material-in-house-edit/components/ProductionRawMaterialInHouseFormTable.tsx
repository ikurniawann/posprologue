import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {FieldArray, useFormikContext} from 'formik'

const ProductionRawMaterialInHouseFormTable = () => {
  const form = useFormikContext<any>()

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
                    <td style={{maxWidth: 'max-content'}}>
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

export {ProductionRawMaterialInHouseFormTable}
