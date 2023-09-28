import {FC, useEffect, useLayoutEffect} from 'react'
import {useParams} from 'react-router-dom'
import {KTCard, toAbsoluteUrl} from '../../../../../_metronic/helpers'
import {PageLink, PageTitle, useLayout} from '../../../../../_metronic/layout/core'
import {ModalProvider} from '../../../order/core/_ModalProvider'

const outletBreadcrumbs: Array<PageLink> = [
  {
    title: 'Outlet',
    path: '/outlet/outlet-list',
    isSeparator: false,
    isActive: false,
  },
  {
    title: '',
    path: '',
    isSeparator: true,
    isActive: false,
  },
]

const EditOutletPage: FC = () => {
  const {config, updateConfig} = useLayout()
  const {isView} = useParams() // Access the user ID from the URL
  const date = new Date()

  useEffect(() => {
    console.log(isView)
    console.log(date)
  }, [])

  useLayoutEffect(() => {
    updateConfig({
      ...config,
      app: {
        ...config.app,
        toolbar: {
          ...config.app?.toolbar,
          daterangepickerButton: false,
          filterButton: false,
          primaryButton: false,
        },
        sidebar: {
          ...config.app?.sidebar,
          default: {
            ...config.app?.sidebar?.default,
            minimize: {
              ...config.app?.sidebar?.default?.minimize,
              desktop: {
                ...config.app?.sidebar?.default?.minimize?.desktop,
                default: true,
              },
            },
          },
        },
      },
    })
  }, [])

  return (
    <>
      <ModalProvider>
        <KTCard className='py-0 pt-0 ps-9 pe-9'>
          <div className='d-flex overflow-auto h-55px'>
            <ul className='nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bolder flex-nowrap'>
              <li className='nav-item'>
                <a
                  className='nav-link text-active-primary me-6 active'
                  data-bs-toggle='tab'
                  href='#kt_tab_pane_4'
                >
                  General Information
                </a>
              </li>
              <li className='nav-item'>
                <a
                  className='nav-link text-active-primary me-6'
                  data-bs-toggle='tab'
                  href='#kt_tab_pane_5'
                >
                  Organization
                </a>
              </li>
              <li className='nav-item'>
                <a
                  className='nav-link text-active-primary me-6'
                  data-bs-toggle='tab'
                  href='#kt_tab_pane_6'
                >
                  Configuration
                </a>
              </li>
              <li className='nav-item'>
                <a
                  className='nav-link text-active-primary me-6'
                  data-bs-toggle='tab'
                  href='#kt_tab_pane_5'
                >
                  Partnership Contract
                </a>
              </li>
            </ul>
          </div>
        </KTCard>
        <KTCard className='py-4 mt-9'>
          <div className='tab-content' id='myTabContent'>
            <div className='tab-pane fade show active' id='kt_tab_pane_4' role='tabpanel'>
              <div
                className='card-header border-0 cursor-pointer'
                role='button'
                data-bs-toggle='collapse'
                data-bs-target='#kt_general_information'
                aria-expanded='true'
                aria-controls='kt_general_information'
              >
                <div className='card-title m-0'>
                  <h3 className='fw-bolder m-0'>General Information</h3>
                </div>
              </div>
              <div id='kt_general_information' className='collapse show'>
                <form noValidate className='form'>
                  <div className='card-body border-top p-9'>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        Profile Picture
                      </label>
                      <div className='col-lg-8'>
                        <div
                          className='image-input image-input-outline'
                          data-kt-image-input='true'
                          style={{
                            backgroundImage:
                              'url("/metronic8/demo1/assets/media/svg/avatars/blank.svg")',
                          }}
                        >
                          {/*begin::Preview existing avatar*/}
                          <img
                            src={toAbsoluteUrl(`/media/svg/avatars/blank.svg`)}
                            alt={'No Photo'}
                            className='image-input-wrapper w-125px h-125px'
                          />
                          {/*end::Preview existing avatar*/}
                          {/*begin::Label*/}
                          {isView === 'false' ? (
                            <label
                              className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                              data-kt-image-input-action='change'
                              data-bs-toggle='tooltip'
                              aria-label='Change avatar'
                              data-bs-original-title='Change avatar'
                              data-kt-initialized={1}
                            >
                              <i className='ki-duotone ki-pencil fs-7'>
                                <span className='path1' />
                                <span className='path2' />
                              </i>
                              {/*begin::Inputs*/}
                              <input type='file' name='avatar' accept='.png, .jpg, .jpeg' />
                              <input type='hidden' name='avatar_remove' />
                              {/*end::Inputs*/}
                            </label>
                          ) : (
                            <></>
                          )}
                          {/*end::Label*/}
                          {/*begin::Cancel*/}
                          <span
                            className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                            data-kt-image-input-action='cancel'
                            data-bs-toggle='tooltip'
                            aria-label='Cancel avatar'
                            data-bs-original-title='Cancel avatar'
                            data-kt-initialized={1}
                          >
                            <i className='ki-duotone ki-cross fs-2'>
                              <span className='path1' />
                              <span className='path2' />
                            </i>{' '}
                          </span>
                          {/*end::Cancel*/}
                          {/*begin::Remove*/}
                          {/* <span
                        className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                        data-kt-image-input-action='remove'
                        data-bs-toggle='tooltip'
                        aria-label='Remove avatar'
                        data-bs-original-title='Remove avatar'
                        data-kt-initialized={1}
                      >
                        <i className='ki-duotone ki-cross fs-2'>
                          <span className='path1' />
                          <span className='path2' />
                        </i>{' '}
                      </span> */}
                          {/*end::Remove*/}
                        </div>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        Brand/Sub Brand
                      </label>
                      <div className='col-lg-8'>
                        <div className='row'>
                          <div className='col-lg-6 fv-row'>
                            <select
                              className='form-select form-select-solid form-select-lg fw-bold'
                              name='brand'
                              disabled={isView === 'true' ? true : false}
                            >
                              <option value='brand-1'>Brand 1</option>
                              <option value='brand-2'>Brand 2</option>
                              <option value='brand-3'>Brand 3</option>
                            </select>
                          </div>
                          <div className='col-lg-6 fv-row'>
                            <select
                              className='form-select form-select-solid form-select-lg fw-bold'
                              name='sub-brand'
                              disabled={isView === 'true' ? true : false}
                            >
                              <option value='sub-brand-1'>Sub Brand 1</option>
                              <option value='sub-brand-2'>Sub Brand 2</option>
                              <option value='sub-brand-3'>Sub Brand 3</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>Outlet</label>
                      <div className='col-lg-8 fv-row'>
                        <select
                          className='form-select form-select-solid form-select-lg fw-bold'
                          name='outlet'
                          disabled={isView === 'true' ? true : false}
                        >
                          <option value='outlet-1'>Outlet 1</option>
                          <option value='outlet-2'>Outlet 2</option>
                          <option value='outlet-3'>Outlet 3</option>
                        </select>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label required fw-bold fs-6'>
                        Full Name/Nickname
                      </label>
                      <div className='col-lg-8'>
                        <div className='row'>
                          <div className='col-lg-6 fv-row'>
                            <input
                              type='text'
                              className='form-control form-control-lg form-control-solid mb-3 mb-lg-0'
                              placeholder='Fullname'
                              defaultValue={'Max Smith'}
                              name='fName'
                              readOnly={isView === 'true' ? true : false}
                            />
                          </div>
                          <div className='col-lg-6 fv-row'>
                            <input
                              type='text'
                              className='form-control form-control-lg form-control-solid'
                              placeholder='Nickname'
                              name='lName'
                              defaultValue={'John'}
                              readOnly={isView === 'true' ? true : false}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6 required'>
                        Job Title
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <select
                          className='form-select form-select-solid form-select-lg fw-bold'
                          name='job-title'
                          disabled={isView === 'true' ? true : false}
                        >
                          <option value='outlet-1'>Job Title 1</option>
                          <option value='outlet-2'>Job Title 2</option>
                          <option value='outlet-3'>Job Title 3</option>
                        </select>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label required fw-bold fs-6 required'>
                        Date of Birth
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='date'
                          className='form-control form-control-lg form-control-solid'
                          placeholder='Date of Birth'
                          name='dob'
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6 required'>
                        Gender
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <select
                          className='form-select form-select-solid form-select-lg fw-bold'
                          name='gender'
                          disabled={isView === 'true' ? true : false}
                        >
                          <option value='pria'>Pria</option>
                          <option value='wanita'>Wanita</option>
                        </select>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span className='required'>Phone Number</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg form-control-solid'
                          placeholder='Phone Number'
                          name='phone-number'
                          defaultValue={'081122334455'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6 required'>
                        Marital Status
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <select
                          className='form-select form-select-solid form-select-lg fw-bold'
                          name='marital-status'
                          disabled={isView === 'true' ? true : false}
                        >
                          <option value='marital-status-1'>Marital Status 1</option>
                          <option value='marital-status-2'>Marital Status 2</option>
                          <option value='marital-status-3'>Marital Status 3</option>
                          <option value='marital-status-4'>Marital Status 4</option>
                          <option value='marital-status-5'>Marital Status 5</option>
                        </select>
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span>Email</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg form-control-solid'
                          placeholder='Email'
                          name='email'
                          defaultValue={'max.smith@gmail.com'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span>Address (ID Card)</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg form-control-solid'
                          placeholder='Address (ID Card)'
                          name='address-id-card'
                          defaultValue={'Jl Sukakarya II no. 40'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                    <div className='row mb-6'>
                      <label className='col-lg-4 col-form-label fw-bold fs-6'>
                        <span>Address (Domicile)</span>
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='text'
                          className='form-control form-control-lg form-control-solid'
                          placeholder='Address (Domicile)'
                          name='address-domicile'
                          defaultValue={'Bandung'}
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                    <div className='row'>
                      <label className='col-lg-4 col-form-label required fw-bold fs-6 required'>
                        Join Date
                      </label>
                      <div className='col-lg-8 fv-row'>
                        <input
                          type='date'
                          className='form-control form-control-lg form-control-solid'
                          placeholder='Join Date'
                          name='join-date'
                          readOnly={isView === 'true' ? true : false}
                        />
                      </div>
                    </div>
                  </div>
                </form>
              </div>
            </div>
            <div className='tab-pane fade' id='kt_tab_pane_5' role='tabpanel'>
              Nulla est ullamco ut irure incididunt nulla Lorem Lorem minim irure officia enim
              reprehenderit. Magna duis labore cillum sint adipisicing exercitation ipsum. Nostrud
              ut anim non exercitation velit laboris fugiat cupidatat. Commodo esse dolore fugiat
              sint velit ullamco magna consequat voluptate minim amet aliquip ipsum aute laboris
              nisi. Labore labore veniam irure irure ipsum pariatur mollit magna in cupidatat dolore
              magna irure esse tempor ad mollit. Dolore commodo nulla minim amet ipsum officia
              consectetur amet ullamco voluptate nisi commodo ea sit eu.
            </div>
            <div className='tab-pane fade' id='kt_tab_pane_6' role='tabpanel'>
              Sint sit mollit irure quis est nostrud cillum consequat Lorem esse do quis dolor esse
              fugiat sunt do. Eu ex commodo veniam Lorem aliquip laborum occaecat qui Lorem esse
              mollit dolore anim cupidatat. eserunt officia id Lorem nostrud aute id commodo elit
              eiusmod enim irure amet eiusmod qui reprehenderit nostrud tempor. Fugiat ipsum
              excepteur in aliqua non et quis aliquip ad irure in labore cillum elit enim. Consequat
              aliquip incididunt ipsum et minim laborum laborum laborum et cillum labore. Deserunt
              adipisicing cillum id nulla minim nostrud labore eiusmod et amet.
            </div>
          </div>
        </KTCard>
      </ModalProvider>
    </>
  )
}

const EditOutletWrapper: FC = () => {
  const {isView} = useParams() // Access the user ID from the URL
  return (
    <>
      <PageTitle breadcrumbs={outletBreadcrumbs}>
        {isView === 'false' ? 'Edit Outlet' : 'Outlet'}
      </PageTitle>
      <EditOutletPage />
    </>
  )
}

export default EditOutletWrapper
