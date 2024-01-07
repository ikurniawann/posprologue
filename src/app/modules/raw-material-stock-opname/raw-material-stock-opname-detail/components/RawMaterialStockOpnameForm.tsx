import {isNotEmpty, KTSVG} from '@/_metronic/helpers'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {useEffect, useMemo, useState} from 'react'
import {useQuery} from 'react-query'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {DropdownAsyncSelect} from '@/_metronic/partials/content/dropdown-select/DropdownAsyncSelect'
import {useAuth} from '@/app/modules/auth'
import {InputTextAreaGroup} from '@/_metronic/partials/content/input-group/InputTextAreaGroup'
import {useFormik} from 'formik'
import { RawMaterialStockOpnameDetailList } from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/table/RawMaterialStockOpnameDetailList'
import { ModalRawMaterialStockOpnameConfirmation } from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/ModalRawMaterialStockOpnameConfirmation'
import moment from 'moment'
import { useQueryResponseData, useQueryResponseLoading, useQueryResponsePagination } from '@/app/modules/raw-material-stock/core/QueryResponseProvider'
import { rawMaterialStockOpnameDetailColumns } from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/table/columns/_columns'
import { usePagination, useTable } from 'react-table'
import { initialFilter } from '@/app/modules/raw-material-stock/core/_models'
import { useStockOpnameDetail } from '@/app/modules/raw-material-stock-opname/core/StockOpnameDetailProvider'
import { RawMaterialStockOpnameDetail } from '@/app/modules/raw-material-stock-opname/core/_models'
import { Toast, ToastContainer } from 'react-bootstrap'
import { createRawMaterialStockOpname, updateRawMaterialStockOpname, updateRawMaterialStockOpnameDetail } from '@/app/modules/raw-material-stock-opname/core/_requests'
import { useDetailResponse } from '@/app/modules/raw-material-stock-opname/core/DetailResponseProvider'
import { RawMaterialStockOpnameConfirmationList } from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/table/RawMaterialStockOpnameConfirmationList'
import { RawMaterialStockOpnameDetailEditList } from '@/app/modules/raw-material-stock-opname/raw-material-stock-opname-detail/table/RawMaterialStockOpnameDetailEditList'
import { createApprovalLogUser } from '@/app/modules/approval-user/core/_requests'
import { useStockOpnameDetailRequest } from '@/app/modules/raw-material-stock-opname/core/ListStockOpnameDetailRequestProvider'
import { toast } from 'react-toastify'

const rawMaterialCategoryScheme = Yup.object().shape({
  stock_opname_date: Yup.string().required('Date tidak boleh kosong'),
  remark: Yup.string(),
})

const rawMaterialCategoryInitialValue = {
  stock_opname_date: moment().format("YYYY-MM-DD"),
  remark: '',
}

const RawMaterialStockOpnameForm = () => {
  const {id} = useParams()
  const {pathname} = useLocation()
  const navigate = useNavigate()
  const {data} = useDetailResponse()
  const { auth } = useAuth()
  const outletId = auth?.employee_detail?.outlet?.outlet_id
  const details = useQueryResponseData()
  const { readOnly, confirm, updateConfirm, updateReadOnly, stockOpnameData, mapStockOpnameData, showAlert, updateShowAlert } = useStockOpnameDetail()
  const {state, updateState} = useStockOpnameDetailRequest()

  const {handleChange, handleBlur, values, errors, handleSubmit, setValues} = useFormik({
    validationSchema: rawMaterialCategoryScheme,
    initialValues: rawMaterialCategoryInitialValue,
    onSubmit: (values) => {
      let nullStockData = 0
      if (stockOpnameData && stockOpnameData?.length > 0) {
        stockOpnameData?.map((item: RawMaterialStockOpnameDetail) => {
          if (!item.qty_after) {
            nullStockData += 1
          }
        })
      }

      if (id) {
        if (nullStockData === 0) {
          updateConfirm(true)
        } else {
          updateShowAlert(true)
        }
      } else {
        if (nullStockData === 0 && stockOpnameData?.length === details.length) {
          updateConfirm(true)
        } else {
          updateShowAlert(true)
        }
      }
    },
  })

  const confirmStockOpname = async (status: string) => {
    const stockOpnameDetail = stockOpnameData?.map((item: RawMaterialStockOpnameDetail) => {
      return {
        guid: id ? item.stock_opname_detail_guid : undefined,
        raw_material_id: item.raw_material_id,
        unit_id: item.unit_id,
        unit_name: item.unit_name,
        unit_type: item.unit_type,
        conversion: item.conversion,
        qty_before_so: item.qty_before,
        qty_after_so: item.qty_after,
        qty_difference: parseFloat(item.qty_difference?.toString().replace("-", "") as string),
        reason: item.reason
      }
    })
    console.log(auth)
    const body = {
      ...values,
      guid: id ? id : undefined,
      outlet_id: outletId,
      stock_opname_status: status,
      stock_opname_detail: !id ? stockOpnameDetail : undefined
    }

    if (!id) {
      createRawMaterialStockOpname(body).then(({response}) => {
        createApprovalLogUser({
          outlet_id: outletId,
          workflow_id: "85f76356-4489-46ec-a616-f53e862e6349", // Workflow ID (hardcoded)
          request_value_id: response?.data?.guid, // RAW MATERIAL SO GUID
          request_value_data: response?.data,
          reference_document: response?.data?.stock_opname_number, // SO Number
          remarks: response?.data?.remark, // SO Remarks
          status: response?.data?.stock_opname_status // waiting for approval (status) [hardcoded]
        }).then(({response}) => {
          navigate("/raw-material/stock-raw-material/stock-opname")
        })
      })
    } else {
      const detailBody = {
        stock_opname_guid: id,
        stock_opname_detail: stockOpnameDetail
      }
      updateRawMaterialStockOpnameDetail(detailBody).then(({response}) => {
        if (outletId) {
          updateRawMaterialStockOpname(body).then(({response}) => {
            navigate("/raw-material/stock-raw-material/stock-opname")
          })
        } else {
          toast.error("User ini tidak memiliki data outlet")
        }
      })
    }
  }

  useEffect(() => {
    updateReadOnly(pathname.includes("/detail"))
  }, [])

  useEffect(() => {
    if (data) {
      setValues({
        stock_opname_date: moment(data?.stock_opname_date).format("YYYY-MM-DD"),
        remark: data?.remark as string
      })
      mapStockOpnameData(data?.detail)
    }
  }, [data])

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
                </div>
              </div>
              <div className='card-body pt-0'>
                <div className='row'>
                  <div className='col-md-6 mb-10'>
                    <label className='required form-label'>Date</label>
                    <InputGroup
                      type='date'
                      placeholder='Category Code'
                      isValid={!Boolean(errors?.stock_opname_date)}
                      errorMessage={errors?.stock_opname_date}
                      value={values.stock_opname_date}
                      onChange={handleChange('stock_opname_date')}
                      onBlur={handleBlur('stock_opname_date')}
                      readOnly={readOnly}
                    />
                  </div>
                  <div className='col-md-6 mb-10'>
                    <label className='form-label'>Remarks</label>
                    <InputTextAreaGroup
                      value={values.remark}
                      placeholder='Remarks'
                      isValid={!Boolean(errors?.remark)}
                      errorMessage={errors?.remark}
                      onChange={handleChange('remark')}
                      onBlur={handleBlur('remark')}
                      readOnly={readOnly}
                    />
                  </div>
                </div>
              </div>
            </div>
            {
              id ? readOnly ? <RawMaterialStockOpnameConfirmationList />
              : <RawMaterialStockOpnameDetailEditList />
              : <RawMaterialStockOpnameDetailList />
            }
            
            {!readOnly && (
              <>
              <div className='d-flex justify-content-end'>
                <Link to='/raw-material/stock-raw-material/stock-opname'>
                  <a href='#' className='btn btn-light me-5'>
                    Cancel
                  </a>
                </Link>
                <button className='btn btn-primary'>Submit</button>
              </div>
              <div className='d-flex justify-content-end'>
                {/* <ToastContainer position='bottom-center'> */}
                  <Toast animation={true} bg='danger' onClose={() => updateShowAlert(false)} show={showAlert} delay={3000} autohide>
                    <Toast.Body>
                      <span className='fs-4 text-white'>Semua stok aktual harus diisi</span>
                    </Toast.Body>
                  </Toast>
              </div>
              </>
            )}
          </div>
          
        </form>
      </div>

      <ModalRawMaterialStockOpnameConfirmation
        show={confirm}
        closeModal={() => updateConfirm(false)}
        onSuccess={confirmStockOpname}
      />
    </div>
  )
}

export default RawMaterialStockOpnameForm