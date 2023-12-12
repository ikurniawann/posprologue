import {KTCard, KTCardBody} from '@/_metronic/helpers'
import {bootstrapIcons, metronicIcons} from '@/_metronic/helpers/crud-helper/metronic-icons'
import {RESP} from '@/_metronic/helpers/network/network-consts'
import {DropdownSelect} from '@/_metronic/partials/content/dropdown-select/DropdownSelect'
import {InputGroup} from '@/_metronic/partials/content/input-group/InputGroup'
import {isAxiosError} from 'axios'
import {useFormik} from 'formik'
import {ChangeEvent, useEffect, useMemo} from 'react'
import {Link, useNavigate, useParams} from 'react-router-dom'
import {toast} from 'react-toastify'
import * as Yup from 'yup'
import {DetailResponseProvider, useDetailResponse} from '../core/DetailResponseProvider'
import {
  QueryResponseProvider,
  useQueryResponseData,
  useQueryResponseLoading,
} from '../core/QueryResponseProvider'
import {Sidebar} from '../core/_models'
import {createSidebar, updateSidebar} from '../core/_requests'
import {IconDropdown} from './components/IconDropdown'

const sidebarScheme = Yup.object().shape({
  text: Yup.string().required('Nama tidak boleh kosong'),
  url_path: Yup.string().required('URL Path tidak boleh kosong'),
  code: Yup.string().required('Code tidak boleh kosong'),
  icon: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .nullable(),
  parent_menu_id: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .nullable(),
  order_number: Yup.number().required('Order number tidak boleh kosong'),
  level: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .required('Level tidak boleh kosong'),
  has_page: Yup.object()
    .shape({
      label: Yup.string(),
      value: Yup.string(),
    })
    .nullable(),
})

const SidebarAdd = () => {
  const {id} = useParams()
  const navigate = useNavigate()
  const isLoading = useQueryResponseLoading()
  const sidebars = useQueryResponseData()
  const data = useMemo(() => {
    const populatedSidebars: Array<Sidebar> = []

    const populate = (obj: Sidebar) => {
      if (!obj.sub_menu) {
        populatedSidebars.push(obj)
        return
      }

      populatedSidebars.push(obj)
      obj.sub_menu?.forEach((sub) => {
        populate(sub)
      })
    }

    sidebars.forEach((sidebar) => {
      populate(sidebar)
    })

    return populatedSidebars
  }, [sidebars])
  const {data: detail} = useDetailResponse()

  const {
    values,
    touched,
    errors,
    handleChange,
    handleBlur,
    setFieldValue,
    setValues,
    handleSubmit,
  } = useFormik({
    validationSchema: sidebarScheme,
    initialValues: {
      text: '',
      url_path: '',
      code: '',
      icon: null as any,
      parent_menu_id: null as any,
      order_number: 1,
      level: {label: '1', value: 1} as any,
      has_page: {label: 'Yes', value: true} as any,
    },
    onSubmit: (values) => {
      const body = {
        code: values.code,
        text: values.text,
        icon: (values.icon as any)?.value,
        has_page: values.has_page?.value,
        url_path: values.url_path,
        level: values.level?.value,
        status: 'active',
        order_number: values.order_number,
        parent_menu_id: (values.parent_menu_id as any)?.value,
      }

      if (id) {
        updateSidebar(id, body)
          .then((d) => {
            if (d.response?.code === RESP.SUCCESS) {
              toast.success('Menu berhasil diubah')
              navigate('/master-data/sidebar/list')
              return
            }

            toast.error(d.response?.message_id)
          })
          .catch((err) => {
            if (isAxiosError(err)) {
              const msg = err.response?.data?.response?.message_id
              toast.error(msg)
            }
          })
        return
      }

      createSidebar(body)
        .then((d) => {
          if (d.response?.code === RESP.SUCCESS) {
            toast.success('Menu berhasil dibuat')
            navigate('/master-data/sidebar/list')
            return
          }

          toast.error(d.response?.message_id)
        })
        .catch((err) => {
          if (isAxiosError(err)) {
            const msg = err.response?.data?.response?.message_id
            toast.error(msg)
          }
        })
    },
  })

  useEffect(() => {
    if (detail) {
      setValues({
        code: detail?.code || '',
        text: detail?.text || '',
        url_path: detail?.url_path || '',
        icon: detail?.icon ? {label: detail?.icon, value: detail?.icon} : null,
        parent_menu_id: detail?.parent_menu
          ? {label: detail?.parent_menu?.text, value: detail?.parent_menu?.id}
          : null,
        level: detail?.level ? {label: detail?.level?.toString(), value: detail?.level} : null,
        order_number: detail?.order_number || 1,
        has_page: detail?.has_page
          ? {label: detail?.has_page ? 'Yes' : 'No', value: detail?.has_page}
          : null,
      })
    }
  }, [detail])

  const isReadOnly =
    typeof window !== undefined ? window.location?.pathname?.includes('/detail') : false

  const levelOpts = useMemo(() => {
    if (!data) return []
    const levels = Array.from(new Set(data?.map((x) => x.level)))
    return [...levels].map((x) => ({label: x?.toString(), value: x}))
  }, [data])

  const parentByLevelOpts = useMemo(() => {
    return data
      ?.filter((menu) => {
        if (values?.level) {
          const level = values?.level?.value - 1
          return (menu?.level ?? 0) === level
        }

        return true
      })
      .map((x) => ({
        value: x.id,
        label: x.text,
      }))
  }, [data, values?.level])

  const iconsOpts = useMemo(() => {
    return [
      ...metronicIcons.map((x) => ({icon: x, type: 'metronic'})),
      ...bootstrapIcons.map((x) => ({icon: x, type: 'bootstrap'})),
    ].map((x) => ({
      label: x.icon,
      value: x.icon,
      type: x.type,
    }))
  }, [])

  const hasPageOpts = useMemo(() => {
    return [
      {label: 'Yes', value: true},
      {label: 'No', value: false},
    ]
  }, [])

  const formatCode = (e: ChangeEvent<HTMLInputElement>) => {
    const str = e.target.value
    if (str?.length) {
      setFieldValue(e.target.name, str?.toLowerCase().replaceAll(' ', '-'))
      return
    }

    return setFieldValue(e.target.name, str)
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <KTCard>
          <KTCardBody>
            <div className='row'>
              <div className='col-12 col-lg-6 mb-10'>
                <label className='form-label'>Level</label>
                <DropdownSelect
                  options={levelOpts}
                  value={values.level}
                  onChange={(newValue) => {
                    setFieldValue('level', newValue)
                  }}
                  isLoading={isLoading}
                  isDisabled={isReadOnly}
                />
              </div>
              {values?.level?.value > 1 ? (
                <div className='col-12 col-lg-6 mb-10'>
                  <label className='form-label'>Parent Menu</label>
                  <DropdownSelect
                    selectKey={JSON.stringify(values.level ?? '{}')}
                    value={values.parent_menu_id}
                    options={parentByLevelOpts}
                    onChange={(newValue) => {
                      setFieldValue('parent_menu_id', newValue)
                    }}
                    isDisabled={isReadOnly}
                  />
                </div>
              ) : (
                <div className='col-lg-6 d-none d-lg-block' />
              )}
              <div className='col-12 col-lg-6 mb-10'>
                <InputGroup
                  label='Name'
                  isValid={!(Boolean(errors?.text) && Boolean(touched.text))}
                  errorMessage={errors?.text}
                  value={values.text}
                  onChange={handleChange('text')}
                  onBlur={handleBlur('text')}
                  disabled={isReadOnly}
                />
              </div>
              <div className='col-12 col-lg-6 mb-10'>
                <InputGroup
                  label='Code'
                  name='code'
                  isValid={!(Boolean(errors?.code) && Boolean(touched.code))}
                  errorMessage={errors?.code}
                  value={values.code}
                  onChange={formatCode}
                  onBlur={handleBlur('code')}
                  disabled={isReadOnly}
                />
              </div>
              <div className='col-12 col-lg-6 mb-10'>
                <InputGroup
                  label='URL Path'
                  isValid={!(Boolean(errors?.url_path) && Boolean(touched.url_path))}
                  errorMessage={errors?.url_path}
                  value={values.url_path}
                  onChange={handleChange('url_path')}
                  onBlur={handleBlur('url_path')}
                  disabled={isReadOnly}
                />
              </div>
              <div className='col-12 col-lg-6 mb-10'>
                <InputGroup
                  label='Order Number'
                  isValid={!(Boolean(errors?.order_number) && Boolean(touched.order_number))}
                  errorMessage={errors?.order_number}
                  value={values.order_number}
                  onChange={handleChange('order_number')}
                  onBlur={handleBlur('order_number')}
                  disabled={isReadOnly}
                />
              </div>
              <div className='col-12 col-lg-6 mb-2'>
                <label className='form-label'>Icon</label>
                <IconDropdown
                  options={iconsOpts}
                  value={values.icon}
                  onChange={(newValue) => {
                    setFieldValue('icon', newValue)
                  }}
                  isDisabled={isReadOnly}
                />
              </div>
              <div className='col-12 col-lg-6 mb-2'>
                <label className='form-label'>Has Page</label>
                <DropdownSelect
                  options={hasPageOpts}
                  value={values.has_page}
                  onChange={(newValue) => {
                    setFieldValue('has_page', newValue)
                  }}
                  isDisabled={isReadOnly}
                />
              </div>
            </div>
          </KTCardBody>
        </KTCard>
        <div className='d-flex justify-content-end mt-5'>
          <Link to='/master-data/sidebar/list'>
            <a href='#' className='btn btn-light me-5'>
              {isReadOnly ? 'Back' : 'Cancel'}
            </a>
          </Link>
          {!isReadOnly && (
            <button
              className='btn btn-primary'
              // disabled={!isValid || !isGeneratedVariantsValid()}
              type='submit'
            >
              Save Changes
            </button>
          )}
        </div>
      </form>
    </>
  )
}

const SidebarAddWrapper = () => {
  return (
    <>
      <QueryResponseProvider>
        <DetailResponseProvider>
          <SidebarAdd />
        </DetailResponseProvider>
      </QueryResponseProvider>
    </>
  )
}

export {SidebarAddWrapper}
