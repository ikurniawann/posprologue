import {isNotEmpty, KTSVG} from '@/_metronic/helpers'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {useEffect, useState} from 'react'
import {useQuery} from 'react-query'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {DropdownAsyncSelect} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import {useAuth} from '@/app/modules/auth'
import {InputTextAreaGroup} from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import {useFormik} from 'formik'
import { RawMaterialStockOpnameDetailList } from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/table/RawMaterialStockOpnameDetailList'
import { ModalRawMaterialStockOpnameConfirmation } from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/ModalRawMaterialStockOpnameConfirmation'

const rawMaterialCategoryScheme = Yup.object().shape({
  date: Yup.string().required('Date tidak boleh kosong'),
  remarks: Yup.string().required('Remarks tidak boleh kosong'),
})

const rawMaterialCategoryInitialValue = {
  date: '',
  remarks: '',
}

const RawMaterialStockOpnameForm = () => {
  const {id} = useParams()
  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [modalConfirm, setModalConfirm] = useState<boolean>(false)

  const {handleChange, handleBlur, values, errors, handleSubmit, setValues} = useFormik({
    validationSchema: rawMaterialCategoryScheme,
    initialValues: rawMaterialCategoryInitialValue,
    onSubmit: async (values) => {
      setModalConfirm(true)
    },
  })

  return (
    <div className='row'>
      <div className='col-12'>
        <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
          <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
            <div className='card card-flush py-4'>
              <div className='card-header'>
                <div className='d-flex w-100 justify-content-between align-items-center'>
                  <div className='card-title'>
                    <h2>General Information</h2>
                  </div>
                  <div className='d-flex my-0'>
                    <a
                      href='/raw-material/stock-raw-material/stock-opname'
                      className='btn btn-active-icon-primary btn-active-text-primary'
                    >
                      <span className='svg-icon svg-icon-1'>
                        <KTSVG
                          path='/media/icons/duotune/arrows/arr002.svg'
                          className='svg-icon-muted svg-icon-1hx me-3'
                        />
                      </span>
                      Back
                    </a>
                  </div>
                </div>
              </div>
              <div className='card-body pt-0'>
                <div className='row'>
                  <div className='col-md-6 mb-10'>
                    <label className='required form-label'>Date</label>
                    <InputGroup
                      type='date'
                      placeholder='Category Code'
                      isValid={!Boolean(errors?.date)}
                      errorMessage={errors?.date}
                      value={values.date}
                      onChange={handleChange('date')}
                      onBlur={handleBlur('date')}
                      readOnly={isReadOnly}
                    />
                  </div>
                  <div className='col-md-6 mb-10'>
                    <label className='required form-label'>Remarks</label>
                    <InputTextAreaGroup
                      value={values.remarks}
                      placeholder='Remarks'
                      isValid={!Boolean(errors?.remarks)}
                      errorMessage={errors?.remarks}
                      onChange={handleChange('remarks')}
                      onBlur={handleBlur('remarks')}
                      readOnly={isReadOnly}
                    />
                  </div>
                </div>
              </div>
            </div>
            <RawMaterialStockOpnameDetailList />
            {!isReadOnly && (
              <div className='d-flex justify-content-end'>
                <Link to='/master-data/raw-material/category/list'>
                  <a href='#' className='btn btn-light me-5'>
                    Cancel
                  </a>
                </Link>
                <button className='btn btn-primary'>Save</button>
              </div>
            )}
          </div>
        </form>
      </div>
      
      <ModalRawMaterialStockOpnameConfirmation
        show={modalConfirm}
        closeModal={() => setModalConfirm(false)}
        rawMaterials={[]}
      />
    </div>
  )
}

export default RawMaterialStockOpnameForm