/* eslint-disable jsx-a11y/anchor-is-valid */
import { KTIcon, validateImage1250_169 } from '@/_metronic/helpers'
import clsx from 'clsx'
import React, { useEffect, useState } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import { useDetailResponse } from '../../core/DetailResponseProvider'
import { useProductForm } from '../core/ProductFormProvider'
import { useProductTab } from '../core/TabProvider'

const ProductHeader: React.FC = () => {
  const {id} = useParams()
  const {pathname} = useLocation()
  const {selectedTab, onChangeTab} = useProductTab()
  const {data, fileUrl, uploadLoading, setFile, setIsReadOnly, isReadOnly} = useDetailResponse()
  const {generalFormValue} = useProductForm()

  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    if (pathname?.includes('/detail')) {
      setIsReadOnly(true)
    }
  }, [pathname])

  return (
    <div className='card shadow-wit-2 mb-5'>
      <div
        className={clsx('card-body pb-0', {
          'pt-9 pb-4': Boolean(id),
          'pt-0': !id,
        })}
      >
        {id && (
          <>
            <div className='d-flex flex-wrap flex-sm-nowrap'>
              <div className='me-7'>
                <div className='card-body text-center py-0 ps-0'>
                  <style
                    dangerouslySetInnerHTML={{
                      __html:
                        ".image-input-placeholder { background-image: url('assets/media/svg/files/blank-image.svg'); } [data-bs-theme=\"dark\"] .image-input-placeholder { background-image: url('assets/media/svg/files/blank-image-dark.svg'); }",
                    }}
                  />
                  <div
                    className='image-input image-input-empty image-input-outline image-input-placeholder mb-3'
                    data-kt-image-input='true'
                  >
                    <div
                      className='image-input-wrapper w-150px h-150px position-relative'
                      style={{
                        backgroundImage: uploadLoading
                          ? ''
                          : `url(${fileUrl || data?.image_thumbnail_url})`,
                      }}
                    >
                      {uploadLoading && (
                        <div className='position-absolute w-100 h-100 d-flex flex-row justify-content-center align-items-center'>
                          <div className='spinner-border'>
                            <span className='sr-only'>Loading...</span>
                          </div>
                        </div>
                      )}
                      {/* {selectedFile && (
                      <img src={selectedFile?.preview} alt='Preview' className='w-150px h-150px' />
                    )} */}
                    </div>
                    {!isReadOnly && (
                      <label
                        className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                        data-kt-image-input-action='change'
                        data-bs-toggle='tooltip'
                        title='Change avatar'
                      >
                        <i className='ki-duotone ki-pencil fs-7'>
                          <span className='path1' />
                          <span className='path2' />
                        </i>
                        <input
                          type='file'
                          name='avatar'
                          // accept='.png, .jpg, .jpeg'
                          accept='.jpg, .png, .jpeg'
                          onChange={async (e) => {
                            const file = e.target.files?.[0]
                            if (
                              file &&
                              (await validateImage1250_169({
                                file,
                                onError: (msg) => {
                                  setErrorMessage(msg)
                                },
                              }))
                            ) {
                              setFile(file)
                            }
                          }}
                        />
                        <input type='hidden' name='avatar_remove' />
                      </label>
                    )}
                    <span
                      className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                      data-kt-image-input-action='cancel'
                      data-bs-toggle='tooltip'
                      title='Cancel avatar'
                    >
                      <i className='ki-duotone ki-cross fs-2'>
                        <span className='path1' />
                        <span className='path2' />
                      </i>
                    </span>
                    <span
                      className='btn btn-icon btn-circle btn-active-color-primary w-25px h-25px bg-body shadow'
                      data-kt-image-input-action='remove'
                      data-bs-toggle='tooltip'
                      title='Remove avatar'
                    >
                      <i className='ki-duotone ki-cross fs-2'>
                        <span className='path1' />
                        <span className='path2' />
                      </i>
                    </span>
                  </div>
                </div>
              </div>

              <div className='flex-grow-1'>
                <div className='d-flex justify-content-between align-items-start flex-wrap mb-3'>
                  <div className='d-flex flex-column'>
                    <div className='d-flex align-items-center mb-2'>
                      <a href='#' className='text-gray-800 text-hover-primary fs-2 fw-bolder me-1'>
                        {generalFormValue?.name || data?.name || ''}
                      </a>
                    </div>
                    <span className='text-muted'>
                      {' '}
                      {generalFormValue?.code_product || data?.code_product}
                    </span>
                  </div>

                  {/* <div className='d-flex my-4'>
                <a
                  href='#'
                  className='btn btn-sm btn-primary me-3'
                  data-bs-toggle='modal'
                  data-bs-target='#kt_modal_offer_a_deal'
                >
                  Edit Product
                </a>
              </div> */}
                </div>

                <div className='d-flex flex-wrap flex-stack'>
                  <div className='d-flex flex-column flex-grow-1 pe-8'>
                    <div className='d-flex flex-wrap fw-bold fs-6 mb-4 pe-2 gap-3'>
                      <div className='d-flex align-items-center text-gray-400 text-hover-primary me-5 mb-2'>
                        <KTIcon iconName='abstract-46' className='me-3' />
                        {generalFormValue?.category?.label || data?.category?.name || ''}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className={clsx('fs-7', {
                'text-danger fw-bold': !!errorMessage,
                'text-muted': !errorMessage,
              })}
            >
              file type .jpg .png with min:250KB max:1MB and ration 16:9
            </div>
          </>
        )}

        {/* <div className='d-flex overflow-auto h-55px'>
          <ul className='nav nav-stretch nav-line-tabs nav-line-tabs-2x border-transparent fs-5 fw-bolder flex-nowrap'>
            <li className='nav-item'>
              <button
                className={`nav-link text-active-primary me-6 ` + (selectedTab === 0 && 'active')}
                onClick={() => onChangeTab(0)}
              >
                General
              </button>
            </li>
            <li className='nav-item'>
              <button
                className={`nav-link text-active-primary me-6 ` + (selectedTab === 1 && 'active')}
                onClick={() => onChangeTab(1)}
              >
                Variant
              </button>
            </li>
            <li className='nav-item'>
              <button
                className={`nav-link text-active-primary me-6 ` + (selectedTab === 2 && 'active')}
                onClick={() => onChangeTab(2)}
              >
                Collection
              </button>
            </li>
          </ul>
        </div> */}
      </div>
    </div>
  )
}

export { ProductHeader }

