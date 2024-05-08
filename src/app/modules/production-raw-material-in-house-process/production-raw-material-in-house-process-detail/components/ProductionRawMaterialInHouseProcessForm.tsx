import {isNotEmpty} from '@/_metronic/helpers'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {SingleDatePicker} from '@/_metronic/partials/content/single-datepicker/SingleDatePicker'
import {mediaUpload} from '@/app/core/media/_requests'
import {FormikProvider, useFormik} from 'formik'
import {useMemo, useState} from 'react'
import {useLocation, useNavigate, useParams} from 'react-router-dom'
import * as Yup from 'yup'
import {ProductionRawMaterialInHouseProcessFormTable} from './ProductionRawMaterialInHouseProcessFormTable'

const collectionScheme = Yup.object().shape({
  outlet: Yup.object().nullable(),
  pic: Yup.object().nullable(),
  priority: Yup.object().nullable(),
  date: Yup.string().nullable(),
  due_date: Yup.string().nullable(),
  delivery_date: Yup.string().nullable(),
  description: Yup.string().nullable(),
  raw_material: Yup.array().of(
    Yup.object().shape({
      raw_material: Yup.object().nullable(),
      qty: Yup.number().nullable(),
    })
  ),
})

const collectionInitialValue = {
  outlet: null,
  pic: null,
  priority: null,
  date: null,
  due_date: null,
  delivery_date: null,
  description: '',
  raw_material: [
    {
      raw_material: {
        name: 'Arabika 1',
        price: 5000,
        unit: 'Kg',
      },
      qty: 0,
      target: 1000,
      amount: 13250000,
      outstanding_qty: 0,
      outstanding_amount: 0,
      status: '',
    },
    {
      raw_material: {
        name: 'Arabika 2',
        price: 5000,
        unit: 'Kg',
      },
      qty: 0,
      target: 1000,
      amount: 13250000,
      outstanding_qty: 0,
      outstanding_amount: 0,
      status: '',
    },
  ],
}

const ProductionRawMaterialInHouseProcessForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)

  const {pathname} = useLocation()
  const isReadOnly = useMemo(() => {
    return pathname.startsWith('/raw-material/production-raw-material-in-house-process/detail')
  }, [pathname])

  const [uploadLoading, setUploadLoading] = useState<boolean>(false)

  const productionRawMaterialInHouseForm = useFormik({
    validationSchema: collectionScheme,
    initialValues: collectionInitialValue,
    onSubmit: (values) => {
      if (!id) {
      }
    },
  })

  const handleFileChange = async (event) => {
    const file = event.target.files[0]
    if (file) {
      try {
        setUploadLoading(true)
        const res = await mediaUpload(file)

        if (res?.message?.toLowerCase() === RESP.MSG_SUCCESS) {
          // setSelectedFile({...selectedFile, preview: res?.data?.url})
          setFieldValue('image_thumbnail_url', res?.data?.url)
        }
      } catch (error) {
        console.error(error)
      } finally {
        setUploadLoading(false)
      }
    } else {
      // setSelectedFile(null)
    }
  }

  const {
    handleChange,
    handleBlur,
    values,
    errors,
    handleSubmit,
    setValues,
    setFieldValue,
    touched,
  } = productionRawMaterialInHouseForm

  return (
    <FormikProvider value={productionRawMaterialInHouseForm}>
      <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
        <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
          <div className='card card-flush shadow-wit-2 py-4'>
            <div className='card-header'>
              <div className='card-title'>
                <h2>Product Information</h2>
              </div>
            </div>
            <div className='card-body pt-0'>
              <div className='row'>
                <div className='col-12 col-lg-6 mb-10'>
                  <label className='form-label'>Outlet</label>
                  <DropdownSelect placeholder='Select Outlet' isDisabled={isReadOnly} />
                </div>
                <div className='col-12 col-lg-6 mb-10'>
                  <label className='form-label'>PIC Process</label>
                  <DropdownSelect placeholder='Select PIC' isDisabled={isReadOnly} />
                </div>
                <div className='col-12 col-lg-6 mb-10'>
                  <label className='form-label'>Select Supplier</label>
                  <DropdownSelect placeholder='Select PIC' isDisabled={isReadOnly} />
                </div>
                <div className='col-12 col-lg-6 mb-10'>
                  <label className='form-label'>Select Production Number</label>
                  <DropdownSelect placeholder='Select PIC' isDisabled={isReadOnly} />
                </div>
              </div>
              <div className='row'>
                <div className='col-12 mb-10'>
                  <label className='form-label'>Priority</label>
                  <DropdownSelect placeholder='Select Priority' isDisabled={isReadOnly} />
                </div>
              </div>
              <div className='row'>
                <div className='col-12 col-md-4 mb-10'>
                  <label className='form-label'>Date</label>
                  <SingleDatePicker disabled={isReadOnly} />
                </div>
                <div className='col-12 col-md-4 mb-10'>
                  <label className='form-label'>Due Date</label>
                  <SingleDatePicker disabled={isReadOnly} />
                </div>
                <div className='col-12 col-md-4 mb-10'>
                  <label className='form-label'>Delivery Date</label>
                  <SingleDatePicker disabled={isReadOnly} />
                </div>
              </div>
              <div className='row'>
                <div className='col-lg-6 col-12 '>
                  <label className='form-label'>Production Process Number</label>
                  <DropdownSelect placeholder='ID Production Process' isDisabled={isReadOnly} />
                </div>
                <div className='col-lg-6 col-12'>
                  <label className='form-label'>Process</label>
                  <DropdownSelect placeholder='Select Process' isDisabled={isReadOnly} />
                </div>
              </div>
            </div>
            <div className='card-body'>
              <ProductionRawMaterialInHouseProcessFormTable />
            </div>
            <div className='card-body'>
              <div className='row mt-5 justify-content-end align-items-end'>
                {isReadOnly && (
                  <div className='col-12 col-lg-6 mb-10'>
                    <label className='form-label'>Total Bill of Material</label>
                    <InputGroup disabled={isReadOnly} value={'13.000.000'} />
                    <label className='form-label'>Total Overhead</label>
                    <InputGroup disabled={isReadOnly} value={'150.000'} />
                    <label className='form-label'>Total Biaya Lain-lain</label>
                    <InputGroup disabled={isReadOnly} value={'100.000'} />
                    <label className='form-label mt-3'>Grandtotal</label>
                    <InputGroup disabled={isReadOnly} value={'13.250.000'} />
                    <div className='d-flex justify-content-end'>
                      <button className='btn btn-primary' disabled={isReadOnly}>
                        Selesai
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </form>
    </FormikProvider>
  )
}

export default ProductionRawMaterialInHouseProcessForm
