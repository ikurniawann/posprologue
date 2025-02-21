import {isNotEmpty, QUERIES} from '@/_metronic/helpers'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {mediaUpload} from '@/app/core/media/_requests'
import {useFormik} from 'formik'
import {useEffect, useState} from 'react'
import {useQuery} from 'react-query'
import ReactQuill from 'react-quill'
import {Link, useLocation, useNavigate, useParams} from 'react-router-dom'
import {toast} from 'react-toastify'
import * as Yup from 'yup'
import {createPrinter, getPrinterById, updatePrinter} from '../../core/_requests'

const printerScheme = Yup.object().shape({
  name: Yup.string().required('Nama tidak boleh kosong'),
  ip_address: Yup.string().required('Kode tidak boleh kosong'),
  outlet_id: Yup.string().nullable().default(''),
  is_main: Yup.bool().nullable().default(false),
  status: Yup.bool().nullable().default(false),
  category_product_guid: Yup.array().nullable().default([]),
})

const printerInitialValue = {
  name: '',
  outlet_id: '',
  ip_address: '',
  is_main: false,
  status: false,
  category_product_guid: [],
}

const PrinterForm = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const {id} = useParams()
  const enabledQuery: boolean = isNotEmpty(id)

  const [isReadOnly, setIsReadOnly] = useState<boolean>(false)
  const [uploadLoading, setUploadLoading] = useState<boolean>(false)

  const {data: response} = useQuery(
    `${QUERIES.PRINTER_LIST}-category-${id}`,
    () => {
      return getPrinterById(id)
    },
    {
      cacheTime: 0,
      enabled: enabledQuery,
    }
  )

  const {
    handleChange,
    handleBlur,
    values,
    errors,
    handleSubmit,
    setValues,
    setFieldValue,
    touched,
  } = useFormik({
    validationSchema: printerScheme,
    initialValues: printerInitialValue,
    onSubmit: (values) => {
      if (!id) {
        createPrinter(values)
          .then((data) => {
            toast.success('Printer berhasil dibuat')
            // navigate(`/master-data/outlet/printer/${id}`)
            navigate(-1)
          })
          .catch((err) => console.error(err))
        return
      }

      updatePrinter(id, values)
        .then((data) => {
          toast.success('Printer berhasil diubah')
          // navigate(`/master-data/outlet/printer/${id}`)
          navigate(-1)
        })
        .catch((err) => console.error(err))
    },
  })

  useEffect(() => {
    if (response) {
      const data = response?.response?.data
      // setValues({
      //   name: data?.name || '',
      //   code_category: data?. || '',
      //   image_thumbnail_url: data?.image_thumbnail_url || '',
      //   description: data?.description || '',
      // })
    }
  }, [response])

  useEffect(() => {
    if (location?.pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [location])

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

  return (
    <form className='form d-flex flex-column flex-lg-row' onSubmit={handleSubmit}>
      <div className='d-flex flex-column flex-row-fluid gap-7 gap-lg-10'>
        <div className='card card-flush shadow-wit-2 py-4'>
          <div className='card-header'>
            <div className='card-title'>
              <h2>General</h2>
            </div>
          </div>
          <div className='card-body pt-0'>
            <div className='row'>
              <div className='col-12 col-lg-6 mb-10'>
                <InputGroup
                  label='Name'
                  isValid={!(Boolean(errors?.name) && Boolean(touched.name))}
                  errorMessage={errors?.name}
                  value={values.name}
                  onChange={handleChange('name')}
                  onBlur={handleBlur('name')}
                  disabled={isReadOnly}
                />
              </div>
              <div className='col-12 col-lg-6 mb-10'>
                <InputGroup
                  label='IP Address'
                  isValid={!(Boolean(errors?.ip_address) && Boolean(touched.ip_address))}
                  errorMessage={errors?.ip_address}
                  value={values.ip_address}
                  onChange={handleChange('ip_address')}
                  onBlur={handleBlur('ip_address')}
                  disabled={isReadOnly}
                />
              </div>
            </div>
          </div>
        </div>
        <div className='d-flex justify-content-end'>
          <button onClick={() => navigate(-1)} className='btn btn-light me-5'>
            {isReadOnly ? 'Back' : 'Cancel'}
          </button>
          {!isReadOnly && (
            <button className='btn btn-primary' disabled={uploadLoading}>
              Save Changes
            </button>
          )}
        </div>
      </div>
    </form>
  )
}

export {PrinterForm}
